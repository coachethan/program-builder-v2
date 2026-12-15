interface StepProgressProps {
  steps: string[];
  currentIndex: number;
  // Called with the step number (0, 1, 2) when someone clicks a bubble.
  onStepClick?: (index: number) => void;
  // One true/false per step: can this step be opened right now? A step that is not ready yet is
  // greyed out and cannot be clicked (for example, "Your program" before any days are chosen).
  enabled?: boolean[];
}

export default function StepProgress({ steps, currentIndex, onStepClick, enabled }: StepProgressProps) {
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${currentIndex + 1} of ${steps.length}`}>
      {steps.map((label, i) => {
        const isComplete = i < currentIndex;
        const isActive = i === currentIndex;
        const canClick = !!onStepClick && !isActive && (enabled ? enabled[i] : true);
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <button
              type="button"
              disabled={!canClick}
              onClick={() => onStepClick && onStepClick(i)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`Go to step ${i + 1}: ${label}`}
              className={
                "flex items-center gap-2 rounded-full pr-1 " +
                (canClick ? "cursor-pointer group" : "cursor-default")
              }
            >
              <span
                className={
                  "h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 transition-colors " +
                  (isComplete
                    ? "bg-panel-2 text-emerald-bright border border-emerald-bright/40 group-hover:border-emerald-bright"
                    : isActive
                    ? "bg-emerald text-bg"
                    : "bg-panel text-muted border border-border-soft " +
                      (canClick ? "group-hover:border-emerald-bright/60 group-hover:text-ink" : ""))
                }
              >
                {isComplete ? "\u2713" : i + 1}
              </span>
              <span
                className={
                  "text-sm font-medium hidden sm:inline " +
                  (isActive ? "text-ink" : canClick ? "text-muted group-hover:text-ink" : "text-muted")
                }
              >
                {label}
              </span>
            </button>
            {i < steps.length - 1 && (
              <div className={"h-px flex-1 mx-3 " + (isComplete ? "bg-emerald-bright/40" : "bg-border-soft")} />
            )}
          </div>
        );
      })}
    </div>
  );
}
