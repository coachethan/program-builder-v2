import { ProgramExercise } from "@/lib/programGenerator";

interface ExerciseRowProps {
  index: number;
  exercise: ProgramExercise;
  rir: string;
  onSwapClick: () => void;
  onRemoveClick: () => void;
}

export default function ExerciseRow({ index, exercise, rir, onSwapClick, onRemoveClick }: ExerciseRowProps) {
  return (
    <div className="flex items-center gap-2 sm:gap-3 py-4 border-b border-border-soft last:border-b-0">
      <span className="text-xs text-muted tabular-nums w-5 shrink-0">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-ink font-semibold leading-snug sm:truncate">{exercise.exerciseName}</p>
        <p className="text-[11px] sm:text-xs text-muted mt-1 tabular-nums whitespace-nowrap">
          {exercise.sets} sets &middot; {exercise.repMin}&ndash;{exercise.repMax} reps &middot; RIR {rir}
        </p>
      </div>
      <button
        type="button"
        onClick={onSwapClick}
        aria-label={`Swap ${exercise.exerciseName}`}
        className="shrink-0 text-xs font-semibold uppercase tracking-wider text-emerald-bright border border-emerald-bright/30 rounded-control h-8 w-8 sm:h-auto sm:w-auto sm:px-3 sm:py-2 flex items-center justify-center hover:bg-emerald-bright hover:text-bg hover:border-emerald-bright transition-colors"
      >
        {/* A small swap icon on phones, the word on bigger screens */}
        <svg className="h-4 w-4 sm:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 3 4 7l4 4" />
          <path d="M4 7h16" />
          <path d="m16 21 4-4-4-4" />
          <path d="M20 17H4" />
        </svg>
        <span className="hidden sm:inline">Swap</span>
      </button>
      <button
        type="button"
        onClick={onRemoveClick}
        aria-label={`Remove ${exercise.exerciseName}`}
        title="Remove"
        className="shrink-0 h-7 w-7 sm:h-8 sm:w-8 flex items-center justify-center text-muted hover:text-ink hover:bg-panel-2 rounded-control transition-colors text-lg leading-none"
      >
        &times;
      </button>
    </div>
  );
}
