import { format } from "date-fns";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PLANNER_ACCENT } from "@/components/future-planner/plannerConstants";
import type { PlannerConfig } from "@/components/planner/plannerConfig";

type PlannerHeaderBarProps = {
  header: PlannerConfig["header"];
  currentTime: Date;
  selectedDate: Date;
  title: string;
  onTitleChange: (value: string) => void;
  onPrevDay: () => void;
  onToday: () => void;
  onNextDay: () => void;
};

export function PlannerHeaderBar({
  header,
  currentTime,
  selectedDate,
  title,
  onTitleChange,
  onPrevDay,
  onToday,
  onNextDay,
}: PlannerHeaderBarProps) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
        <Calendar className="h-5 w-5 shrink-0" style={{ color: PLANNER_ACCENT }} />
        {header.plannerLabel ? (
          <span className="shrink-0 whitespace-nowrap text-sm font-medium text-muted-foreground">
            {header.plannerLabel}
          </span>
        ) : null}
        <span className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums uppercase">
          {format(currentTime, "h:mm:ss a")}
        </span>
        <span className="shrink-0 whitespace-nowrap text-sm font-medium tabular-nums uppercase">
          {format(selectedDate, header.selectedDateFormat)}
        </span>
        {header.showGoalTitle ? (
          <>
            <span className="shrink-0 text-muted-foreground">—</span>
            <Input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="name of goal"
              className="h-8 min-w-[8rem] flex-1 border-none bg-transparent px-1 text-sm font-semibold shadow-none focus-visible:ring-0"
            />
          </>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onPrevDay}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" className="h-8 text-xs" onClick={onToday}>
          Today
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onNextDay}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
