"use client";

import { useEffect, useRef, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { Program, ProgramExercise } from "@/lib/programGenerator";
import SheetSample, { SHEET_WIDTH } from "@/components/SheetSample";
import FitSheet from "@/components/FitSheet";

interface ReviewExportProps {
  program: Program;
  workouts: Record<string, ProgramExercise[]>;
  onBack: () => void;
  // True when this component is being shown right after returning from the Google sign-in
  // redirect (restored by app/build/page.tsx). Triggers the export automatically instead of
  // making the user click a second time.
  autoExport?: boolean;
}

// Must match the identical constant in app/build/page.tsx - that's what reads and restores this
// on the way back from the redirect. Saves the FULL program+workouts (not just a flag) because the
// entire page reloads on the way back from Google, wiping all React state - this is the only
// thing that survives, so it has to carry everything needed to resume exactly where we left off.
const PENDING_EXPORT_KEY = "programBuilderPendingExport";

// Google sign-ins hand the site a short-lived pass (about an hour). The site's own login cookie
// lasts much longer, so someone can look signed in while the Google pass inside it is dead.
// When that happens we send them through Google sign-in again, automatically, once. This stamp
// (a timestamp, so an abandoned attempt goes stale) stops that from looping forever if Google
// still rejects the new sign-in.
const REAUTH_KEY = "programBuilderReauthTried";
const REAUTH_WINDOW_MS = 2 * 60 * 1000;

function reauthRecentlyTried(): boolean {
  const raw = sessionStorage.getItem(REAUTH_KEY);
  if (!raw) return false;
  return Date.now() - Number(raw) < REAUTH_WINDOW_MS;
}

// True when the failure means "Google no longer accepts this sign-in" (expired pass, or the Drive
// permission checkbox was not ticked). Signing in with Google again fixes both. The message
// strings are the ones lib/googleSheetsExport.ts and the export route produce.
function needsFreshSignIn(httpStatus: number, message: string): boolean {
  return (
    httpStatus === 401 ||
    message.includes("Failed to create spreadsheet (401)") ||
    message.includes("ACCESS_TOKEN_SCOPE_INSUFFICIENT")
  );
}

function priorityLabel(priorities: string[]): string {
  if (priorities.length === 0) return "Balanced";
  return priorities.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" / ");
}

// What the sample sheet shows. "placeholder" = Exercise A, B, C with "xx" for sets, reps and RIR.
// "real" = the person's own first exercises with their real sets and reps.
const SAMPLE_VARIANT: "placeholder" | "real" = "placeholder";

// The small note above the export button. It is worded to be clear and calm, because people have
// to click through Google's permission screen. Change these two lines to change the note.
const EXPORT_NOTE_LINES = [
  "*Tracker saves to Google Drive, opens in Google Sheets.",
  "Tap Continue, and tick the box if prompted.",
  "If Sheets shows a yellow bar, tap Allow access to show the logo."
];

export default function ReviewExport({ program, workouts, onBack, autoExport }: ReviewExportProps) {
  const { status } = useSession();
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportedUrl, setExportedUrl] = useState<string | null>(null);
  // The pop-up with a zoomed-in, unblurred sample of the sheet.
  const [showSample, setShowSample] = useState(false);
  // Zoom for the pop-up sample: 1 = fits the whole sheet, up to MAX = close up. Works by pinching
  // (phones), the zoom slider, Ctrl + scroll (trackpads), and click-and-drag to move around.
  const [zoom, setZoom] = useState(1);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const zoomRef = useRef(1);
  zoomRef.current = zoom;
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 4;

  // Zoom around a point (x, y inside the box) so the spot under the fingers or mouse stays put.
  const zoomAt = (next: number, x: number, y: number) => {
    const el = boxRef.current;
    if (!el) return;
    const z0 = zoomRef.current;
    const z1 = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next));
    if (z1 === z0) return;
    const px = (el.scrollLeft + x) / z0;
    const py = (el.scrollTop + y) / z0;
    setZoom(z1);
    requestAnimationFrame(() => {
      el.scrollLeft = px * z1 - x;
      el.scrollTop = py * z1 - y;
    });
  };

  useEffect(() => {
    const box = boxRef.current;
    if (!showSample || !box) return;
    let startDist = 0;
    let startZoom = 1;
    const dist = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const mid = (t: TouchList) => {
      const r = box.getBoundingClientRect();
      return { x: (t[0].clientX + t[1].clientX) / 2 - r.left, y: (t[0].clientY + t[1].clientY) / 2 - r.top };
    };
    const onStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        startDist = dist(e.touches);
        startZoom = zoomRef.current;
      }
    };
    const onMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && startDist > 0) {
        e.preventDefault(); // stop the whole page zooming; we zoom the sheet instead
        const m = mid(e.touches);
        zoomAt(startZoom * (dist(e.touches) / startDist), m.x, m.y);
      }
    };
    const onEnd = () => {
      startDist = 0;
    };
    // A laptop trackpad pinch (or Ctrl + scroll wheel) arrives as a wheel event with Ctrl held.
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      const r = box.getBoundingClientRect();
      zoomAt(zoomRef.current * Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
    };
    // Click and drag to move around once zoomed in.
    let dragging = false;
    let sx = 0;
    let sy = 0;
    let sl = 0;
    let st = 0;
    const onDown = (e: MouseEvent) => {
      if (zoomRef.current <= 1 || e.button !== 0) return;
      dragging = true;
      sx = e.clientX;
      sy = e.clientY;
      sl = box.scrollLeft;
      st = box.scrollTop;
      e.preventDefault();
    };
    const onDrag = (e: MouseEvent) => {
      if (!dragging) return;
      box.scrollLeft = sl - (e.clientX - sx);
      box.scrollTop = st - (e.clientY - sy);
    };
    const onUp = () => {
      dragging = false;
    };
    box.addEventListener("touchstart", onStart, { passive: true });
    box.addEventListener("touchmove", onMove, { passive: false });
    box.addEventListener("touchend", onEnd);
    box.addEventListener("wheel", onWheel, { passive: false });
    box.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onDrag);
    window.addEventListener("mouseup", onUp);
    return () => {
      box.removeEventListener("touchstart", onStart);
      box.removeEventListener("touchmove", onMove);
      box.removeEventListener("touchend", onEnd);
      box.removeEventListener("wheel", onWheel);
      box.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onDrag);
      window.removeEventListener("mouseup", onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showSample]);

  const closeSample = () => {
    setShowSample(false);
    setZoom(1);
  };

  useEffect(() => {
    if (!showSample) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSample();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showSample]);

  async function runExport() {
    setExporting(true);
    setExportError(null);
    try {
      const res = await fetch("/api/export-to-sheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ program, workouts })
      });
      const data = await res.json();
      if (!res.ok) {
        const message: string = data.error || "Export failed.";
        if (needsFreshSignIn(res.status, message)) {
          if (reauthRecentlyTried()) {
            sessionStorage.removeItem(REAUTH_KEY);
            throw new Error(
              "Google did not accept the sign-in. Click the button to try again, and tick the permission checkbox if Google shows one."
            );
          }
          // Save the program (the page reloads on the way to Google) and go sign in again.
          sessionStorage.setItem(REAUTH_KEY, String(Date.now()));
          sessionStorage.setItem(PENDING_EXPORT_KEY, JSON.stringify(program));
          signIn("google");
          return;
        }
        throw new Error(message);
      }
      sessionStorage.removeItem(REAUTH_KEY);
      setExportedUrl(data.spreadsheetUrl);
      window.open(data.spreadsheetUrl, "_blank");
    } catch (err) {
      setExportError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setExporting(false);
    }
  }

  // Coming back from the Google sign-in redirect with autoExport set (restored by the page-level
  // component)? Finish the export automatically once the session is confirmed - the user already
  // clicked "export" once, they shouldn't have to click again.
  useEffect(() => {
    if (status === "authenticated" && autoExport) {
      runExport();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, autoExport]);

  function handleExportClick() {
    if (status === "authenticated") {
      runExport();
    } else {
      // Save everything needed to resume - a full-page redirect to Google is about to wipe all
      // in-memory React state, including which stage of the wizard we were on.
      sessionStorage.setItem(PENDING_EXPORT_KEY, JSON.stringify(program));
      signIn("google");
    }
  }

  const isUL = program.split === "upper_lower_4";
  const dayKeys = Object.keys(program.workouts);
  const sampleProps = {
    split: isUL ? "Upper / Lower" : "Full Body",
    trainingDays: program.trainingDays,
    priority: priorityLabel(program.priorities),
    dayNames: [dayKeys[0], dayKeys[1] ?? dayKeys[0]] as [string, string],
    variant: SAMPLE_VARIANT,
    days: [program.workouts[dayKeys[0]], program.workouts[dayKeys[1] ?? dayKeys[0]]] as [ProgramExercise[], ProgramExercise[]]
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs text-muted uppercase tracking-wider mb-1">Review &amp; Export</p>
          <h1 className="text-2xl font-bold text-ink">Your program summary</h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="text-xs text-muted uppercase tracking-wider underline underline-offset-4 hover:text-ink"
        >
          Back
        </button>
      </div>

      <dl className="grid grid-cols-2 gap-4 mb-6 border border-border-soft rounded-card bg-panel p-4">
        <div>
          <dt className="text-xs text-muted uppercase tracking-wider mb-1">Split</dt>
          <dd className="text-ink font-semibold">
            {program.split === "upper_lower_4" ? "Upper / Lower" : "Full Body"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted uppercase tracking-wider mb-1">Training days</dt>
          <dd className="text-ink font-semibold">{program.trainingDays}x/week</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs text-muted uppercase tracking-wider mb-1">Priority</dt>
          <dd className="text-ink font-semibold">{priorityLabel(program.priorities)}</dd>
        </div>
      </dl>

      <div className="space-y-6 mb-8">
        {Object.entries(workouts).map(([key, exercises]) => (
          <div key={key} className="border border-border-soft rounded-card bg-panel overflow-hidden">
            <div className="px-4 py-3 border-b border-border-soft">
              <h2 className="text-ink font-semibold">{key}</h2>
            </div>
            <div className="px-4">
              {exercises.map((ex, i) => (
                <div
                  key={ex.exerciseId + i}
                  className="flex items-center justify-between py-3 border-b border-border-soft last:border-b-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs text-muted tabular-nums w-5 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-ink-2 text-sm truncate">{ex.exerciseName}</span>
                  </div>
                  <span className="text-xs text-muted tabular-nums shrink-0 ml-3">
                    {ex.sets} &times; {ex.repMin}&ndash;{ex.repMax}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {exportError && <p className="text-amber text-sm mb-3">{exportError}</p>}

      {exportedUrl ? (
        <a
          href={exportedUrl}
          target="_blank"
          rel="noreferrer"
          className="w-full block text-center rounded-control bg-emerald-fill text-white font-semibold px-6 py-3.5 hover:brightness-110 transition"
        >
          Open your spreadsheet
        </a>
      ) : (
        <>
          <div className="grid grid-cols-[56%_1fr] sm:grid-cols-[62%_1fr] gap-x-4 sm:gap-x-6 mb-5">
            {/* A blurred teaser of the sheet. Click it for a zoomed-in sample. */}
            <button
              type="button"
              onClick={() => setShowSample(true)}
              aria-label="Preview a sample of your tracker"
              className="relative block w-full overflow-hidden rounded-control border border-border-soft cursor-zoom-in"
            >
              <div style={{ filter: "blur(3px)" }}>
                <FitSheet width={SHEET_WIDTH}>
                  <SheetSample {...sampleProps} />
                </FitSheet>
              </div>
              <span
                className="absolute inset-0 flex items-center justify-center text-lg sm:text-3xl font-extrabold tracking-[0.25em] text-white/90"
                style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}
              >
                PREVIEW
              </span>
            </button>
            <p className="self-end text-xs sm:text-sm text-muted text-left">
              {EXPORT_NOTE_LINES[0]} <br className="hidden sm:inline" />
              {EXPORT_NOTE_LINES[1]}
            </p>
            <p className="mt-2 text-center text-sm text-emerald-bright font-semibold">Tap to view</p>
          </div>
          <button
            type="button"
            onClick={handleExportClick}
            disabled={exporting || status === "loading"}
            className="w-full rounded-control bg-emerald-fill text-white font-semibold px-6 py-3.5 hover:brightness-110 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {exporting ? "Creating your sheet..." : "Give me my program"}
          </button>
        </>
      )}

      {showSample && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-6"
          onClick={closeSample}
          role="dialog"
          aria-modal="true"
          aria-label="Sample of your tracker"
        >
          <div
            className="relative w-full max-w-[1100px] max-h-[94vh] flex flex-col rounded-card border border-border-soft bg-panel p-2 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted hidden sm:inline">Drag to move around when zoomed in</span>
              <span className="text-xs text-muted sm:hidden">Pinch to zoom</span>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-xs text-muted">
                  Zoom
                  <input
                    type="range"
                    min={MIN_ZOOM}
                    max={MAX_ZOOM}
                    step={0.05}
                    value={zoom}
                    aria-label="Zoom the sample"
                    onChange={(e) => {
                      const el = boxRef.current;
                      if (el) zoomAt(parseFloat(e.target.value), el.clientWidth / 2, el.clientHeight / 2);
                    }}
                    className="w-24 sm:w-40 accent-emerald-bright"
                  />
                </label>
              <button
                type="button"
                onClick={closeSample}
                aria-label="Close the preview"
                className="h-8 w-8 rounded-full border border-border-soft text-ink-2 hover:text-ink flex items-center justify-center"
              >
                &times;
              </button>
              </div>
            </div>
            <FitSheet
              width={SHEET_WIDTH}
              zoom={zoom}
              boxRef={boxRef}
              className={"overflow-auto rounded-control min-h-0 select-none " + (zoom > 1 ? "cursor-grab active:cursor-grabbing" : "")}
            >
              <SheetSample {...sampleProps} />
            </FitSheet>
            <p className="text-xs text-muted mt-3">*Sample sheet only. Your program will export with your selections.</p>
          </div>
        </div>
      )}
    </div>
  );
}
