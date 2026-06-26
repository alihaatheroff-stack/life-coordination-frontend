import { cn } from "@/lib/utils";
import { ArrowUpDown } from "lucide-react";
import { getScaleSectionTitle } from "@/lib/futurePlannerSlots";
import type { PlannerConfig } from "@/components/planner/plannerConfig";
import type { TimeScale } from "@/constants/futurePlanner";
import { PlannerSlotTaskList } from "@/components/future-planner/PlannerSlotTaskList";
import { getSlotTasks, type SlotTasksMap } from "@/lib/plannerSlotTasks";
import type { SegmentRuntime, RecordingKind } from "@/lib/plannerSegmentRuntime";
import type { SegmentFocus } from "@/components/future-planner/PlannerSlotTaskList";
import type { PlannerActiveEditor } from "@/lib/plannerEditorCommands";

type PlannerSlot = {
  id: string;
  label: string;
  sublabel?: string;
};

type PlannerSlotListSectionProps = {
  slotConfig: PlannerConfig["slots"];
  timeScale: TimeScale;
  slots: PlannerSlot[];
  displaySlots: PlannerSlot[];
  reverseOrder: boolean;
  onToggleReverseOrder: () => void;
  slotFontSize: number;
  slotTasks: SlotTasksMap;
  focusedSlotId: string | null;
  focusedTaskId: string | null;
  focusedSegmentId: string | null;
  segmentFocusRef: React.MutableRefObject<SegmentFocus | null>;
  segmentRuntime: Record<string, SegmentRuntime>;
  recordingSegmentId: string | null;
  recordingKind: RecordingKind | null;
  onSetFocusedSlotId: (id: string) => void;
  onSetFocusedTaskId: (id: string | null) => void;
  onSetFocusedSegmentId: (id: string | null) => void;
  onUpdateSlotTasks: (slotId: string, tasks: ReturnType<typeof getSlotTasks>) => void;
  onFocusSegment: (focus: SegmentFocus) => void;
  onRemoveTool: (slotId: string, taskId: string, segmentId: string) => void;
  onStopwatchToggle: (slotId: string, taskId: string, segmentId: string) => void;
  onStopwatchReset: (slotId: string, taskId: string, segmentId: string) => void;
  onCountdownToggle: (slotId: string, taskId: string, segmentId: string) => void;
  onCountdownReset: (slotId: string, taskId: string, segmentId: string) => void;
  onStartVoiceNote: (slotId: string, taskId: string, segmentId: string) => void;
  onStopVoiceNote: () => void;
  onStartVideoNote: (slotId: string, taskId: string, segmentId: string) => void;
  onStopVideoNote: () => void;
  onPickFiles: (slotId: string, taskId: string, segmentId: string) => void;
  onPreviewAttachedFile: (fileId: string) => void;
  onActiveEditorChange: (slotId: string, editor: PlannerActiveEditor | null) => void;
};

export function PlannerSlotListSection({
  slotConfig,
  timeScale,
  slots,
  displaySlots,
  reverseOrder,
  onToggleReverseOrder,
  slotFontSize,
  slotTasks,
  focusedSlotId,
  focusedTaskId,
  focusedSegmentId,
  segmentFocusRef,
  segmentRuntime,
  recordingSegmentId,
  recordingKind,
  onSetFocusedSlotId,
  onSetFocusedTaskId,
  onSetFocusedSegmentId,
  onUpdateSlotTasks,
  onFocusSegment,
  onRemoveTool,
  onStopwatchToggle,
  onStopwatchReset,
  onCountdownToggle,
  onCountdownReset,
  onStartVoiceNote,
  onStopVoiceNote,
  onStartVideoNote,
  onStopVideoNote,
  onPickFiles,
  onPreviewAttachedFile,
  onActiveEditorChange,
}: PlannerSlotListSectionProps) {
  return (
    <>
      <div className="mb-3 flex w-full flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">
          {getScaleSectionTitle(timeScale, slotConfig.dayScaleSectionTitle)}
        </h2>
        <button
          type="button"
          onClick={onToggleReverseOrder}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          {slots.length} slots · top→bottom {reverseOrder ? "high→low" : "low→high"}
          <ArrowUpDown className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="w-full bg-white">
        {displaySlots.map((slot) => (
          <div
            key={slot.id}
            className={cn(
              "flex w-full items-start gap-3 py-3 sm:gap-4 sm:py-4",
              focusedSlotId === slot.id && "bg-muted/5"
            )}
          >
            <div className="w-[5.5rem] shrink-0 pt-px sm:w-24">
              <p className="font-mono text-sm font-bold tabular-nums leading-tight text-foreground">
                {slot.label}
              </p>
              {slot.sublabel && (
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {slot.sublabel}
                </p>
              )}
            </div>
            <div className="min-w-0 flex-1" onPointerDown={() => onSetFocusedSlotId(slot.id)}>
              <PlannerSlotTaskList
                fontSizePx={slotFontSize}
                tasks={getSlotTasks(slotTasks, slot.id)}
                focusedTaskId={focusedSlotId === slot.id ? focusedTaskId : null}
                focusedSegmentId={focusedSlotId === slot.id ? focusedSegmentId : null}
                focusedCursorPos={
                  focusedSlotId === slot.id ? segmentFocusRef.current?.cursorPos ?? 0 : 0
                }
                isSlotFocused={focusedSlotId === slot.id}
                segmentRuntime={segmentRuntime}
                recordingSegmentId={recordingSegmentId}
                recordingKind={recordingKind}
                onTasksChange={(tasks) => onUpdateSlotTasks(slot.id, tasks)}
                onFocusSegment={(focus) => {
                  onSetFocusedSlotId(slot.id);
                  onFocusSegment(focus);
                }}
                onFocusToolSegment={(taskId, segmentId) => {
                  onSetFocusedSlotId(slot.id);
                  onSetFocusedTaskId(taskId);
                  onSetFocusedSegmentId(segmentId);
                }}
                onRemoveTool={(taskId, segmentId) => onRemoveTool(slot.id, taskId, segmentId)}
                onStopwatchToggle={(taskId, segmentId) =>
                  onStopwatchToggle(slot.id, taskId, segmentId)
                }
                onStopwatchReset={(taskId, segmentId) =>
                  onStopwatchReset(slot.id, taskId, segmentId)
                }
                onCountdownToggle={(taskId, segmentId) =>
                  onCountdownToggle(slot.id, taskId, segmentId)
                }
                onCountdownReset={(taskId, segmentId) =>
                  onCountdownReset(slot.id, taskId, segmentId)
                }
                onStartVoiceNote={(taskId, segmentId) =>
                  onStartVoiceNote(slot.id, taskId, segmentId)
                }
                onStopVoiceNote={onStopVoiceNote}
                onPickVideo={(taskId, segmentId) => onStartVideoNote(slot.id, taskId, segmentId)}
                onStopVideoNote={onStopVideoNote}
                onPickFiles={(taskId, segmentId) => onPickFiles(slot.id, taskId, segmentId)}
                onPreviewAttachedFile={onPreviewAttachedFile}
                onActiveEditorChange={(editor) => onActiveEditorChange(slot.id, editor)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
