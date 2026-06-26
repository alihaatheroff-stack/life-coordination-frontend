import { cn } from "@/lib/utils";
import { getSlotTasks, findSegment, type SlotTasksMap } from "@/lib/plannerSlotTasks";
import {
  QUICK_TOOLS,
  PLANNER_ACCENT,
  type QuickToolId,
} from "@/components/future-planner/plannerConstants";

type PlannerQuickToolsBarProps = {
  focusedSlotId: string | null;
  focusedSegmentId: string | null;
  activeQuickTool: QuickToolId | null;
  slotTasks: SlotTasksMap;
  onApplyQuickTool: (id: QuickToolId) => void;
};

export function PlannerQuickToolsBar({
  focusedSlotId,
  focusedSegmentId,
  activeQuickTool,
  slotTasks,
  onApplyQuickTool,
}: PlannerQuickToolsBarProps) {
  const isMediaTool = (id: QuickToolId) => id === "voice-note" || id === "video-note";

  const handleToolMouseDown = (id: QuickToolId, e: React.MouseEvent) => {
    if (isMediaTool(id)) return;
    e.preventDefault();
    onApplyQuickTool(id);
  };

  const handleToolClick = (id: QuickToolId) => {
    if (!isMediaTool(id)) return;
    onApplyQuickTool(id);
  };

  return (
    <div className="border-t border-border/40 px-3 py-3 sm:px-6">
      <div className="flex w-full items-stretch gap-0.5">
        {QUICK_TOOLS.map(({ id, icon: Icon, label, iconColor }) => {
          const focusedTasks = focusedSlotId ? getSlotTasks(slotTasks, focusedSlotId) : [];
          const focusedSeg = findSegment(focusedTasks, focusedSegmentId);
          const attached = focusedSeg?.segment.type === id;
          const selected = activeQuickTool === id;
          return (
            <button
              key={id}
              type="button"
              onMouseDown={(e) => handleToolMouseDown(id, e)}
              onClick={() => handleToolClick(id)}
              className={cn(
                "flex min-w-0 flex-1 items-center justify-center gap-1 rounded-full border px-1.5 py-1.5 text-[11px] font-medium transition-colors sm:px-2 sm:py-2 sm:text-xs",
                attached || selected
                  ? "border-transparent text-white shadow-sm"
                  : "border-border/80 bg-white text-foreground hover:bg-muted/40"
              )}
              style={attached || selected ? { backgroundColor: PLANNER_ACCENT } : undefined}
            >
              <Icon
                className="h-4 w-4 shrink-0"
                style={attached || selected ? { color: "#fff" } : { color: iconColor }}
              />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
