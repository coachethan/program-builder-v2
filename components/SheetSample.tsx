// A picture-in-code of the Google Sheet people receive: the overview on the left and the first
// week's tables on the right. It uses placeholder text (Exercise A, B, C and "xx") because the
// real exercises are only filled in when the sheet is created. Used for the blurred teaser on
// the export page and the zoomed-in pop-up. It is drawn at a fixed 760px width.

import { ProgramExercise } from "@/lib/programGenerator";
import { alfaSlab, nunito } from "@/lib/fonts";

interface SheetSampleProps {
  split: string; // "Full Body" or "Upper / Lower"
  trainingDays: number;
  priority: string; // "Chest / Arms" or "Balanced"
  dayNames: [string, string]; // e.g. ["Full Body A", "Full Body B"]
  // "placeholder": Exercise A, B, C with "xx". "real": the person's own first exercises, with
  // their real sets and reps, so it looks exactly like the sheet they will get.
  variant?: "placeholder" | "real";
  days?: [ProgramExercise[], ProgramExercise[]];
}

const GREEN = "#34D399";
const DARK = "#0B0E14";
const BORDER = "#9CA3AF";
export const SHEET_WIDTH = 1000;
const COLS = "2.2fr 0.6fr 0.6fr 0.9fr 1.1fr 0.6fr 1.2fr 1.3fr";

function HeaderRow() {
  return (
    <div className="grid text-white" style={{ gridTemplateColumns: COLS, background: "#111827" }}>
      {["Exercise", "Sets", "Reps", "Intensity (RIR)", "Weight x Reps", "RIR", "Progressed Load/Reps?", "Notes"].map((h) => (
        <div key={h} className="px-1 py-2 text-center text-[11px] font-bold" style={{ border: `1px solid ${BORDER}` }}>
          {h}
        </div>
      ))}
    </div>
  );
}

function ExerciseRow({ name, sets = "xx", reps = "xx", rir = "xx" }: { name: string; sets?: string; reps?: string; rir?: string }) {
  const cell = "px-1 py-2.5 text-center text-[11px] font-bold leading-tight flex items-center justify-center";
  return (
    <div className="grid" style={{ gridTemplateColumns: COLS, background: "#fff", color: "#111" }}>
      <div className={cell} style={{ border: `1px solid ${BORDER}` }}>{name}</div>
      <div className={cell} style={{ border: `1px solid ${BORDER}` }}>{sets}</div>
      <div className={cell} style={{ border: `1px solid ${BORDER}` }}>{reps}</div>
      <div className={cell} style={{ border: `1px solid ${BORDER}` }}>{rir}</div>
      <div className={cell} style={{ border: `1px solid ${BORDER}`, background: "#E9FBF3" }} />
      <div className={cell} style={{ border: `1px solid ${BORDER}`, background: "#E9FBF3" }} />
      <div className={cell} style={{ border: `1px solid ${BORDER}`, background: "#E9FBF3" }} />
      <div className={cell} style={{ border: `1px solid ${BORDER}`, background: "#E9FBF3" }} />
    </div>
  );
}

function DayBar({ name }: { name: string }) {
  return (
    <div className="py-1.5 text-center text-[11px] font-bold text-white" style={{ background: "#4B5563", border: `1px solid ${BORDER}` }}>
      {name}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[1fr_1.4fr] text-[11px] font-bold">
      <div className="px-1 py-2 text-center text-white" style={{ background: "#4B5563", border: `1px solid ${BORDER}` }}>{label}</div>
      <div className="px-1 py-2 text-center" style={{ background: "#fff", color: "#111", border: `1px solid ${BORDER}` }}>{value}</div>
    </div>
  );
}

function GreenBar({ text }: { text: string }) {
  return (
    <div className="py-1.5 text-center text-[11px] font-bold" style={{ background: GREEN, color: DARK, border: `1px solid ${BORDER}` }}>
      {text}
    </div>
  );
}

export default function SheetSample({ split, trainingDays, priority, dayNames, variant = "placeholder", days }: SheetSampleProps) {
  const rows = (day: 0 | 1) => {
    if (variant === "real" && days && days[day]) {
      return days[day].slice(0, 3).map((e) => (
        <ExerciseRow key={e.exerciseId} name={e.exerciseName} sets={String(e.sets)} reps={`${e.repMin}-${e.repMax}`} rir="1-2" />
      ));
    }
    return ["A", "B", "C"].map((l) => <ExerciseRow key={l} name={`Exercise ${l}`} />);
  };
  return (
    <div className={`flex bg-white font-bold ${nunito.className}`} style={{ width: SHEET_WIDTH }} aria-hidden="true">
      {/* Overview, on black, with the logo on top */}
      <div className="w-[230px] shrink-0 px-3.5 pb-4" style={{ background: "#000" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/egohlift-logo.svg" alt="" className="mx-auto mt-5 mb-4 h-14 w-auto" />
        <p className={`mb-3 text-center text-[19px] font-normal ${alfaSlab.className}`} style={{ color: GREEN }}>Sample Program</p>
        <Detail label="Split" value={split} />
        <Detail label="Training days" value={`${trainingDays}x/week`} />
        <Detail label="Priority" value={priority} />
        <GreenBar text="How to use" />
        <p className="px-2 py-3 text-center text-[10px] font-bold leading-snug" style={{ background: "#fff", color: "#111", border: `1px solid ${BORDER}` }}>
          1. Perform the exercises to the prescribed RIR for the week - Intensity (RIR)
        </p>
        <p className="px-2 py-3 text-center text-[10px] font-bold leading-snug" style={{ background: "#fff", color: "#111", border: `1px solid ${BORDER}` }}>
          2. Log your training - Weight x Reps, RIR (achieved), Notes (if any)
        </p>
        <GreenBar text="RIR by week" />
        <Detail label="Weeks" value="RIR" />
        <Detail label="Week 1" value="1-2" />
        <Detail label="Weeks 2-5" value="1" />
        <Detail label="Weeks 6-8" value="0" />
      </div>

      {/* Week 1 */}
      <div className="flex-1">
        <div className={`py-3.5 text-center text-[26px] font-normal ${alfaSlab.className}`} style={{ background: GREEN, color: DARK }}>Week 1</div>
        <DayBar name={dayNames[0]} />
        <HeaderRow />
        {rows(0)}
        <DayBar name={dayNames[1]} />
        <HeaderRow />
        {rows(1)}
      </div>
    </div>
  );
}
