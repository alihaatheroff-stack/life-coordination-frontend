import type { ChangeEvent, DragEvent, FocusEvent, MouseEvent, ReactNode } from "react";
import {
  AlarmClock,
  Hourglass,
  Mic,
  Paperclip,
  Timer,
  Video,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type { TaskSegment } from "@/lib/plannerSlotTasks";
import {
  PLANNER_TOOL_DRAG_MIME,
  getInputCaretOffset,
  getTextareaCaretOffset,
} from "@/lib/plannerTextCaret";
import {
  parseChecklistLine,
  toggleChecklistLine,
  updateChecklistLineText,
  type ChecklistStyle,
} from "@/lib/plannerChecklist";
import { AlarmTimePicker } from "@/components/future-planner/AlarmTimePicker";
import { AttachedFileLinks } from "@/components/future-planner/AttachedFileLinks";
import { ensurePlannerNotificationPermission } from "@/lib/plannerAlarmSound";
import type { SegmentRuntime, RecordingKind } from "@/lib/plannerSegmentRuntime";
import { slotTextMetrics } from "@/components/future-planner/SlotTextExpandWrapper";
import type { SegmentChipDragProps, SegmentChipTextHandlers } from "@/components/future-planner/plannerSlotTaskListTypes";
import {
  TEXT_AREA_CLASS,
  INLINE_TEXT_AREA_CLASS,
  SEGMENT_CHIP_CLASS,
  fmtTimer,
  autoResizeTextarea,
  shouldWrapTextFullWidth,
} from "@/components/future-planner/plannerSlotTaskListUtils";

function ToolDragHandle({ children }: { children: ReactNode }) {
  return (
    <span
      data-drag-handle
      title="Drag to move in sentence"
      className="inline-flex cursor-grab touch-none items-center active:cursor-grabbing"
      data-no-slot-activate
    >
      {children}
    </span>
  );
}

function toolChipAttrs(segment: Exclude<TaskSegment, { type: "text" }>) {
  return {
    "data-segment-id": segment.id,
    "data-segment-type": segment.type,
  } as const;
}

export type SegmentChipProps = SegmentChipTextHandlers &
  SegmentChipDragProps & {
    segment: TaskSegment;
    segmentIndex: number;
    allSegments: TaskSegment[];
    runtime?: SegmentRuntime;
    recordingSegmentId: string | null;
    recordingKind: RecordingKind | null;
    isFocused: boolean;
    showPlaceholder: boolean;
    textInputRef: (el: HTMLInputElement | HTMLTextAreaElement | null) => void;
    onToolFocus: () => void;
    onRemove: () => void;
    onAlarmTimeChange: (time: string) => void;
    onAlarmEnabledChange: (enabled: boolean) => void;
    onCountdownTotalChange: (total: number) => void;
    checklistStyle: ChecklistStyle;
    onStopwatchToggle: () => void;
    onStopwatchReset: () => void;
    onCountdownToggle: () => void;
    onCountdownReset: () => void;
    onStartVoice: () => void;
    onStopVoice: () => void;
    onPickVideo: () => void;
    onStopVideo: () => void;
    onPickFiles: () => void;
    onPreviewAttachedFile: (fileId: string) => void;
    fontSizePx: number;
  };

export function SegmentChip({
  segment,
  segmentIndex,
  allSegments,
  runtime,
  recordingSegmentId,
  recordingKind,
  isFocused,
  showPlaceholder,
  textInputRef,
  onTextChange,
  onTextValueChange,
  onTextFocus,
  onTextSelect,
  onTextClick,
  onTextKeyUp,
  onTextKeyDown,
  onToolFocus,
  onRemove,
  onAlarmTimeChange,
  onAlarmEnabledChange,
  onCountdownTotalChange,
  checklistStyle,
  onStopwatchToggle,
  onStopwatchReset,
  onCountdownToggle,
  onCountdownReset,
  onStartVoice,
  onStopVoice,
  onPickVideo,
  onStopVideo,
  onPickFiles,
  onPreviewAttachedFile,
  fontSizePx,
  draggingToolId,
  dropTarget,
  onToolPointerDragStart,
  onToolPointerDragMove,
  onToolPointerDragEnd,
  onToolPointerDragCancel,
  onTextDragOver,
  onToolDropOnText,
  isToolDragActive,
}: SegmentChipProps) {
  const isDropTarget = dropTarget?.segmentId === segment.id;
  const isDragging = draggingToolId === segment.id;

  const handleTextAreaDragOver = (e: DragEvent<HTMLTextAreaElement>) => {
    if (!isToolDragActive(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const pos = getTextareaCaretOffset(e.currentTarget, e.clientX, e.clientY);
    onTextDragOver(segment.id, pos);
  };

  const handleTextAreaDrop = (e: DragEvent<HTMLTextAreaElement>) => {
    if (!isToolDragActive(e)) return;
    e.preventDefault();
    const toolId = e.dataTransfer.getData(PLANNER_TOOL_DRAG_MIME);
    if (!toolId) return;
    const pos = getTextareaCaretOffset(e.currentTarget, e.clientX, e.clientY);
    onToolDropOnText(toolId, segment.id, pos);
  };

  const handleInputDragOver = (e: DragEvent<HTMLInputElement>, contentOffset = 0) => {
    if (!isToolDragActive(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const pos = getInputCaretOffset(e.currentTarget, e.clientX, e.clientY) + contentOffset;
    onTextDragOver(segment.id, pos);
  };

  const handleInputDrop = (e: DragEvent<HTMLInputElement>, contentOffset = 0) => {
    if (!isToolDragActive(e)) return;
    e.preventDefault();
    const toolId = e.dataTransfer.getData(PLANNER_TOOL_DRAG_MIME);
    if (!toolId) return;
    const pos = getInputCaretOffset(e.currentTarget, e.clientX, e.clientY) + contentOffset;
    onToolDropOnText(toolId, segment.id, pos);
  };

  if (segment.type === "text") {
    const parsed = parseChecklistLine(segment.content);
    const { lineHeight } = slotTextMetrics(fontSizePx);

    if (parsed) {
      const markerLen = 4;
      const reportChecklistSelection = (el: HTMLInputElement) => {
        const start = (el.selectionStart ?? 0) + markerLen;
        const end = (el.selectionEnd ?? start) + markerLen;
        onTextSelect?.(start, end !== start ? end : undefined);
      };

      return (
        <span
          className="inline-flex max-w-full min-w-0 items-center gap-1"
          data-no-slot-activate
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="checkbox"
            checked={parsed.checked}
            onChange={() => onTextValueChange(toggleChecklistLine(segment.content, 0))}
            onFocus={onTextFocus}
            data-no-slot-activate
            className="h-3.5 w-3.5 shrink-0 cursor-pointer rounded accent-[#3F3697]"
          />
          <input
            ref={textInputRef}
            type="text"
            value={parsed.text}
            spellCheck
            data-content-offset="4"
            onChange={(e) =>
              onTextValueChange(updateChecklistLineText(segment.content, 0, e.target.value))
            }
            onFocus={(e) => reportChecklistSelection(e.currentTarget)}
            onClick={(e) => reportChecklistSelection(e.currentTarget)}
            onKeyUp={(e) => reportChecklistSelection(e.currentTarget)}
            onMouseUp={(e) => reportChecklistSelection(e.currentTarget)}
            onSelect={(e) => reportChecklistSelection(e.currentTarget)}
            onKeyDown={onTextKeyDown}
            onDragOver={(e) => handleInputDragOver(e, 4)}
            onDrop={(e) => handleInputDrop(e, 4)}
            placeholder={showPlaceholder ? "Write here..." : undefined}
            className={cn(
              "inline-block min-w-[4rem] max-w-full border-none bg-transparent p-0 outline-none placeholder:text-muted-foreground/40 focus:ring-0 [field-sizing:content]",
              parsed.checked && checklistStyle === "strike" && "text-muted-foreground line-through",
              isFocused && "rounded-sm bg-muted/10",
              isDropTarget && draggingToolId && "rounded-sm bg-green-50/80 ring-1 ring-green-400/50"
            )}
            style={{ fontSize: fontSizePx, lineHeight: `${lineHeight}px` }}
          />
        </span>
      );
    }

    const wrapFullWidth = shouldWrapTextFullWidth(segmentIndex, allSegments, segment.content);
    const followsInlineTool =
      segmentIndex > 0 && allSegments[segmentIndex - 1]?.type !== "text";
    const nextIsTool =
      segmentIndex < allSegments.length - 1 &&
      allSegments[segmentIndex + 1]?.type !== "text";
    const fluidAfterTool = followsInlineTool && !nextIsTool;

    return (
      <span
        className={cn(
          "align-top",
          wrapFullWidth
            ? "w-full basis-full"
            : fluidAfterTool
              ? "min-w-[2ch] flex-1 basis-0"
              : "inline-block max-w-full shrink-0"
        )}
      >
        <textarea
          ref={(el) => {
            textInputRef(el);
            autoResizeTextarea(el);
          }}
          value={segment.content}
          rows={1}
          spellCheck
          onChange={(e) => {
            onTextChange(e);
            autoResizeTextarea(e.currentTarget);
          }}
          onFocus={onTextFocus}
          onClick={onTextClick}
          onKeyUp={onTextKeyUp}
          onSelect={onTextClick}
          onKeyDown={onTextKeyDown}
          onDragOver={handleTextAreaDragOver}
          onDrop={handleTextAreaDrop}
          placeholder={showPlaceholder ? "Write here..." : undefined}
          className={cn(
            wrapFullWidth ? TEXT_AREA_CLASS : INLINE_TEXT_AREA_CLASS,
            wrapFullWidth || fluidAfterTool ? "w-full min-w-[2ch]" : "w-auto min-w-[1ch] max-w-full",
            isFocused && "rounded-sm bg-muted/10",
            isDropTarget && draggingToolId && "rounded-sm bg-green-50/80 ring-1 ring-green-400/50"
          )}
          style={{
            fontSize: fontSizePx,
            lineHeight: `${lineHeight}px`,
            minHeight: lineHeight,
            width: wrapFullWidth || fluidAfterTool
              ? "100%"
              : `${Math.max(
                  Math.min(segment.content.length, nextIsTool ? 28 : segment.content.length),
                  showPlaceholder ? 12 : followsInlineTool ? 4 : 1
                )}ch`,
            ...(followsInlineTool && nextIsTool ? { maxWidth: "28ch" as const } : {}),
          }}
        />
      </span>
    );
  }

  const removeBtn = (
    <button
      type="button"
      title="Remove"
      onClick={onRemove}
      data-no-slot-activate
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded hover:bg-black/5"
    >
      <X className="h-3 w-3" />
    </button>
  );

  if (segment.type === "alarm") {
    const enabled = segment.enabled !== false;
    return (
      <span
        {...toolChipAttrs(segment)}
        className={cn(
          "inline-flex h-7 shrink-0 items-center gap-1 align-middle rounded-full border px-1.5 py-0.5 transition-opacity",
          enabled ? "border-green-300/70 bg-green-50" : "border-border/60 bg-muted/30 opacity-70",
          isDragging && "opacity-40"
        )}
        data-no-slot-activate
        onClick={(e) => e.stopPropagation()}
      >
        <ToolDragHandle>
          <AlarmClock
            className={cn(
              "h-3.5 w-3.5 shrink-0",
              enabled ? "text-green-700" : "text-muted-foreground"
            )}
            strokeWidth={2.25}
          />
        </ToolDragHandle>
        <AlarmTimePicker
          value={segment.time}
          disabled={!enabled}
          onChange={onAlarmTimeChange}
          onFocus={onToolFocus}
          triggerClassName={cn(
            "h-5 min-w-0 px-0 text-[11px] font-semibold leading-none tabular-nums hover:bg-transparent",
            enabled ? "text-green-900" : "text-muted-foreground"
          )}
        />
        <Switch
          checked={enabled}
          onCheckedChange={(checked) => {
            if (checked) void ensurePlannerNotificationPermission();
            onAlarmEnabledChange(checked);
          }}
          onFocus={onToolFocus}
          data-no-slot-activate
          aria-label={enabled ? "Alarm on" : "Alarm off"}
          className="h-[18px] w-[30px] shrink-0 data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-green-200/80 [&>span]:h-3.5 [&>span]:w-3.5 [&>span]:data-[state=checked]:translate-x-3"
        />
        <button
          type="button"
          title="Remove alarm"
          onClick={onRemove}
          data-no-slot-activate
          className={cn(
            "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors",
            enabled
              ? "text-green-700/70 hover:bg-green-200/60 hover:text-green-900"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <X className="h-3 w-3" strokeWidth={2.25} />
        </button>
      </span>
    );
  }

  if (segment.type === "stopwatch") {
    const elapsed = runtime?.stopwatchElapsed ?? segment.elapsedSecs;
    const running = runtime?.stopwatchRunning ?? false;
    return (
      <span
        {...toolChipAttrs(segment)}
        className={cn(SEGMENT_CHIP_CLASS, "border-violet-200 bg-violet-50", isDragging && "opacity-40")}
        data-no-slot-activate
        onClick={(e) => e.stopPropagation()}
      >
        <ToolDragHandle>
          <Timer className="h-3 w-3 text-violet-600" />
        </ToolDragHandle>
        {removeBtn}
        <span className="font-mono text-[11px] font-semibold tabular-nums">{fmtTimer(elapsed)}</span>
        <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onStopwatchToggle}>
          {running ? "Pause" : "Go"}
        </Button>
        <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onStopwatchReset}>
          Reset
        </Button>
      </span>
    );
  }

  if (segment.type === "countdown") {
    const left = runtime?.countdownLeft ?? segment.leftSecs;
    const running = runtime?.countdownRunning ?? false;
    return (
      <span
        {...toolChipAttrs(segment)}
        className={cn(SEGMENT_CHIP_CLASS, "border-orange-200 bg-orange-50", isDragging && "opacity-40")}
        data-no-slot-activate
        onClick={(e) => e.stopPropagation()}
      >
        <ToolDragHandle>
          <Hourglass className="h-3 w-3 text-orange-600" />
        </ToolDragHandle>
        {removeBtn}
        <span className="font-mono text-[11px] font-semibold tabular-nums">{fmtTimer(left)}</span>
        <Input
          type="number"
          min={1}
          max={3600}
          value={segment.totalSecs}
          onChange={(e) => onCountdownTotalChange(Number(e.target.value) || 300)}
          onFocus={onToolFocus}
          className="h-6 w-12 border-none bg-transparent px-0.5 text-[11px] shadow-none focus-visible:ring-0"
        />
        <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onCountdownToggle}>
          {running ? "Pause" : "Go"}
        </Button>
        <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onCountdownReset}>
          Reset
        </Button>
      </span>
    );
  }

  if (segment.type === "voice-note") {
    const secs = runtime?.voiceSecs ?? 0;
    const isRecording = recordingSegmentId === segment.id && recordingKind === "voice";
    return (
      <span
        {...toolChipAttrs(segment)}
        className={cn(SEGMENT_CHIP_CLASS, "border-border/70 bg-muted/30", isDragging && "opacity-40")}
        data-no-slot-activate
        onClick={(e) => e.stopPropagation()}
      >
        <ToolDragHandle>
          <Mic className="h-3 w-3" />
        </ToolDragHandle>
        {removeBtn}
        {isRecording ? (
          <>
            <span className="font-mono text-[11px] text-red-600">{fmtTimer(secs)}</span>
            <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onStopVoice}>
              Stop
            </Button>
          </>
        ) : (
          <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onStartVoice}>
            Record
          </Button>
        )}
        {segment.label ? (
          <span className="max-w-[6rem] truncate text-[10px] text-muted-foreground">{segment.label}</span>
        ) : null}
      </span>
    );
  }

  if (segment.type === "video-note") {
    const secs = runtime?.videoSecs ?? 0;
    const isRecording = recordingSegmentId === segment.id && recordingKind === "video";
    return (
      <span
        {...toolChipAttrs(segment)}
        className={cn(SEGMENT_CHIP_CLASS, "border-border/70 bg-muted/30", isDragging && "opacity-40")}
        data-no-slot-activate
        onClick={(e) => e.stopPropagation()}
      >
        <ToolDragHandle>
          <Video className="h-3 w-3" />
        </ToolDragHandle>
        {removeBtn}
        {isRecording ? (
          <>
            <span className="font-mono text-[11px] text-red-600">{fmtTimer(secs)}</span>
            <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onStopVideo}>
              Stop
            </Button>
          </>
        ) : (
          <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onPickVideo}>
            Record
          </Button>
        )}
        <span className="max-w-[6rem] truncate text-[10px] text-muted-foreground">
          {segment.fileName || "No video"}
        </span>
      </span>
    );
  }

  if (segment.type === "attach-file") {
    return (
      <span
        {...toolChipAttrs(segment)}
        className={cn(SEGMENT_CHIP_CLASS, "border-border/70 bg-muted/30", isDragging && "opacity-40")}
        data-no-slot-activate
        onClick={(e) => e.stopPropagation()}
      >
        <ToolDragHandle>
          <Paperclip className="h-3 w-3" />
        </ToolDragHandle>
        {removeBtn}
        <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={onPickFiles}>
          Files
        </Button>
        <AttachedFileLinks files={segment.files} onPreview={onPreviewAttachedFile} />
      </span>
    );
  }

  return null;
}
