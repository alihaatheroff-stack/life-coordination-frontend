import { cn } from "@/lib/utils";
import { TIME_SCALE_OPTIONS, type TimeScale } from "@/constants/futurePlanner";
import { PLANNER_ACCENT } from "@/components/future-planner/plannerConstants";

type PlannerTimeScaleSelectorProps = {
  timeScale: TimeScale;
  onSelect: (scale: TimeScale) => void;
};

export function PlannerTimeScaleSelector({ timeScale, onSelect }: PlannerTimeScaleSelectorProps) {
  return (
    <div className="border-t border-border/40 px-3 py-3 sm:px-6">
      <div className="flex w-full items-end justify-between gap-0.5">
        {TIME_SCALE_OPTIONS.map((scale) => {
          const selected = timeScale === scale.id;
          return (
            <button
              key={scale.id}
              type="button"
              onClick={() => onSelect(scale.id)}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center gap-1.5 rounded-lg px-1 py-1.5 text-[11px] font-medium transition-all sm:px-1.5",
                selected ? "text-white shadow-sm" : "text-muted-foreground hover:bg-muted/60"
              )}
              style={selected ? { backgroundColor: PLANNER_ACCENT } : undefined}
            >
              <span
                className={cn(
                  "h-2.5 w-2.5 rounded-full border-2",
                  selected ? "border-white bg-white" : "border-muted-foreground/40 bg-transparent"
                )}
              />
              {scale.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
