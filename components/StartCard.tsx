// The first screen of the builder. A short, friendly start for beginners: what you get and how
// long it takes, then one button. The logo sits in the middle, so the usual top-left logo is hidden
// on this screen (see app/build/page.tsx).
//
// Two looks, switch with START_VARIANT:
//   "whole" - one glowing card around everything (logo, title, the three rows and the button)
//   "inner" - logo and title on the page, a glowing card around only the three rows, button below

import Link from "next/link";

export const START_VARIANT: "whole" | "inner" = "inner";

const ICON = "h-5 w-5";

function Row({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3.5 rounded-control border border-border-soft bg-bg/50 px-3.5 py-3">
      <span className="h-10 w-10 shrink-0 rounded-[11px] bg-emerald-bright/15 text-emerald-bright flex items-center justify-center">
        {children}
      </span>
      <span className="text-left">
        <span className="block font-semibold text-ink">{title}</span>
        <span className="block text-sm text-muted">{sub}</span>
      </span>
    </div>
  );
}

function Glow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -z-10"
      style={{
        left: -24,
        right: -24,
        top: -50,
        bottom: -50,
        background: "radial-gradient(closest-side, rgba(52,211,153,0.38), rgba(52,211,153,0.14) 60%, rgba(52,211,153,0) 100%)"
      }}
    />
  );
}

const CARD = "rounded-[22px] border border-border-soft bg-panel";
const CARD_GLOW = { boxShadow: "0 0 90px 10px rgba(52,211,153,0.22)" };

function Logo() {
  // The logo is a link back to the landing page.
  return (
    <Link href="/landing" className="inline-block" aria-label="EGOHLIFT COACHING - back to the home page">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/egohlift-logo.svg" alt="EGOHLIFT COACHING" className="mx-auto h-14 sm:h-16 w-auto" />
    </Link>
  );
}

function Headline() {
  return (
    <>
      <p className="text-emerald-bright font-bold tracking-[0.14em] text-xs sm:text-sm">FAIL TO PLAN, PLAN TO FAIL.</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-ink leading-[1.1]">
        DIY
        <br className="sm:hidden" /> Program Builder
      </h1>
      <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l2 2M10 2h4" />
        </svg>
        30sec for your own program
      </p>
    </>
  );
}

function Rows() {
  return (
    <div className="grid gap-3 text-left">
      <Row title="Design your program" sub="Pick your days and priorities">
        <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      </Row>
      <Row title="Receive a free tracker" sub="Opens in your Google Sheets">
        <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8M8 17h8" />
        </svg>
      </Row>
      <Row title="Log your sessions with ease" sub="Track lifts and progress weekly">
        <svg className={ICON} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 7l-8.5 8.5-5-5L2 17" />
          <path d="M16 7h6v6" />
        </svg>
      </Row>
    </div>
  );
}

function StartButton({ onStart }: { onStart: () => void }) {
  return (
    <button
      type="button"
      onClick={onStart}
      className="rounded-full bg-emerald-fill text-white font-bold px-8 py-3.5 hover:brightness-110 transition"
    >
      Build my program &rarr;
    </button>
  );
}


function LegalLinks() {
  return (
    <p className="mt-8 text-xs text-muted">
      <a href="/privacy" className="underline underline-offset-4 hover:text-emerald-bright">Privacy Policy</a>
      <span aria-hidden="true">{" \u00b7 "}</span>
      <a href="/terms" className="underline underline-offset-4 hover:text-emerald-bright">Terms of Service</a>
    </p>
  );
}

export default function StartCard({ onStart, variant = START_VARIANT }: { onStart: () => void; variant?: "whole" | "inner" }) {
  if (variant === "inner") {
    return (
      <div className="text-center">
        <Logo />
        <div className="mt-8">
          <Headline />
        </div>
        <div className="relative isolate mt-8">
          <Glow />
          <div className={`${CARD} p-4 sm:p-5`} style={CARD_GLOW}>
            <Rows />
          </div>
        </div>
        <div className="mt-8">
          <StartButton onStart={onStart} />
        </div>
        <LegalLinks />
      </div>
    );
  }
  return (
    <div className="relative isolate">
      <Glow />
      <div className={`${CARD} px-6 py-10 sm:px-10 text-center`} style={CARD_GLOW}>
        <Logo />
        <div className="mt-8">
          <Headline />
        </div>
        <div className="mt-7">
          <Rows />
        </div>
        <div className="mt-8">
          <StartButton onStart={onStart} />
        </div>
        <LegalLinks />
      </div>
    </div>
  );
}
