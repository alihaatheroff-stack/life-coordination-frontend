import { hasChecklistLines } from "@/lib/plannerChecklist";
import { applyTextSegmentEdit } from "@/lib/plannerSlotTasks";
import { ChecklistSlotEditor } from "@/components/future-planner/ChecklistSlotEditor";
import { InlineFlowEditor } from "@/components/future-planner/InlineAlarmFlowEditor";
import { SlotTextExpandWrapper, slotTextMetrics } from "@/components/future-planner/SlotTextExpandWrapper";
import { SegmentChip } from "@/components/future-planner/SegmentChip";
import { usePlannerSlotTaskList } from "@/components/future-planner/hooks/usePlannerSlotTaskList";
import type { PlannerSlotTaskListProps } from "@/components/future-planner/plannerSlotTaskListTypes";
import { TEXT_AREA_CLASS, slotTextAreaStyle, countInlineTools } from "@/components/future-planner/plannerSlotTaskListUtils";

export type { SegmentFocus } from "@/components/future-planner/plannerSlotTaskListTypes";
export { countInlineTools };

export function PlannerSlotTaskList({
  tasks,
  focusedTaskId,
  focusedSegmentId,
  focusedCursorPos = 0,
  isSlotFocused,
  segmentRuntime,
  recordingSegmentId,
  recordingKind,
  onTasksChange,
  onFocusSegment,
  onFocusToolSegment,
  onRemoveTool,
  onStopwatchToggle,
  onStopwatchReset,
  onCountdownToggle,
  onCountdownReset,
  onStartVoiceNote,
  onStopVoiceNote,
  onPickVideo,
  onStopVideoNote,
  onPickFiles,
  onPreviewAttachedFile,
  fontSizePx,
  onActiveEditorChange,
}: PlannerSlotTaskListProps) {
  const {
    task,
    hasInlineTools,
    useFlowEditor,
    fieldRefs,
    alarmFlowEditorRef,
    setAlarmFlowEditorRef,
    plainTextMeasureRef,
    flexContainerRef,
    bindFlexContainerDrag,
    dropCaretRect,
    isTaskFocused,
    firstTextSegmentId,
    onlyTextSegment,
    dragProps,
    clearDropTarget,
    handleContainerPointerDown,
    reportFocus,
    handleTextChange,
    handleTextKeyDown,
    updateSegmentField,
  } = usePlannerSlotTaskList({
    tasks,
    focusedSegmentId,
    isSlotFocused,
    focusedTaskId,
    fontSizePx,
    onTasksChange,
    onFocusSegment,
    onFocusToolSegment,
    onActiveEditorChange,
  });

  const { lineHeight } = slotTextMetrics(fontSizePx);

  if (onlyTextSegment && !hasInlineTools) {
    const segment = onlyTextSegment;
    const useChecklistEditor =
      hasChecklistLines(segment.content) || Boolean(task.checklistStyle);

    return (
      <div className="w-full min-w-0 cursor-text" onPointerDown={handleContainerPointerDown}>
        {useChecklistEditor ? (
          <ChecklistSlotEditor
            value={segment.content}
            checklistStyle={task.checklistStyle ?? "strike"}
            fontSizePx={fontSizePx}
            lineHeight={lineHeight}
            placeholder="Write here..."
            isFocused={isTaskFocused}
            onChange={(value, cursorPos, selectionEnd) => {
              onTasksChange(applyTextSegmentEdit(tasks, task.id, segment.id, value));
              onFocusSegment({
                taskId: task.id,
                segmentId: segment.id,
                cursorPos,
                selectionEnd,
              });
            }}
            onFocusLine={(_lineIndex, cursorPos, selectionEnd) => {
              onFocusSegment({
                taskId: task.id,
                segmentId: segment.id,
                cursorPos,
                selectionEnd,
              });
            }}
            inputRef={(el) => {
              if (el) fieldRefs.current[segment.id] = el;
            }}
          />
        ) : (
          <SlotTextExpandWrapper fontSizePx={fontSizePx} measureRef={plainTextMeasureRef}>
            <textarea
              ref={(el) => {
                fieldRefs.current[segment.id] = el;
                plainTextMeasureRef.current = el;
              }}
              value={segment.content}
              rows={1}
              spellCheck
              placeholder="Write here..."
              onChange={(e) => handleTextChange(task.id, segment.id, e)}
              onFocus={(e) => reportFocus(task.id, segment.id, e.currentTarget)}
              onClick={(e) => reportFocus(task.id, segment.id, e.currentTarget)}
              onKeyUp={(e) => reportFocus(task.id, segment.id, e.currentTarget)}
              onMouseUp={(e) => reportFocus(task.id, segment.id, e.currentTarget)}
              onSelect={(e) => reportFocus(task.id, segment.id, e.currentTarget)}
              onKeyDown={(e) => handleTextKeyDown(task.id, segment.id, e)}
              className={TEXT_AREA_CLASS}
              style={slotTextAreaStyle(fontSizePx)}
            />
          </SlotTextExpandWrapper>
        )}
      </div>
    );
  }

  if (useFlowEditor) {
    return (
      <div className="w-full min-w-0 cursor-text" onPointerDown={handleContainerPointerDown}>
        <InlineFlowEditor
          task={task}
          tasks={tasks}
          fontSizePx={fontSizePx}
          segmentRuntime={segmentRuntime}
          recordingSegmentId={recordingSegmentId}
          recordingKind={recordingKind}
          editorRef={setAlarmFlowEditorRef}
          focusedSegmentId={focusedSegmentId}
          focusCursorPos={focusedCursorPos}
          onTasksChange={onTasksChange}
          onFocusSegment={(focus) => {
            onFocusSegment(focus);
            const el = alarmFlowEditorRef.current;
            if (el) onActiveEditorChange?.({ kind: "rich", element: el });
          }}
          onFocusToolSegment={onFocusToolSegment}
          onRemoveTool={(segmentId) => onRemoveTool(task.id, segmentId)}
          onStopwatchToggle={(segmentId) => onStopwatchToggle(task.id, segmentId)}
          onStopwatchReset={(segmentId) => onStopwatchReset(task.id, segmentId)}
          onCountdownToggle={(segmentId) => onCountdownToggle(task.id, segmentId)}
          onCountdownReset={(segmentId) => onCountdownReset(task.id, segmentId)}
          onStartVoice={(segmentId) => onStartVoiceNote(task.id, segmentId)}
          onStopVoice={onStopVoiceNote}
          onPickVideo={(segmentId) => onPickVideo(task.id, segmentId)}
          onStopVideo={onStopVideoNote}
          onPickFiles={(segmentId) => onPickFiles(task.id, segmentId)}
          onPreviewAttachedFile={onPreviewAttachedFile}
        />
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 cursor-text" onPointerDown={handleContainerPointerDown}>
      {dropCaretRect ? (
        <span
          aria-hidden
          className="pointer-events-none fixed z-[80] w-0.5 rounded-full bg-green-500"
          style={{
            left: dropCaretRect.left,
            top: dropCaretRect.top,
            height: Math.max(dropCaretRect.height, lineHeight),
          }}
        />
      ) : null}
      <SlotTextExpandWrapper fontSizePx={fontSizePx}>
        <div
          ref={bindFlexContainerDrag}
          className="flex w-full max-w-full min-w-0 flex-wrap items-baseline break-words [overflow-wrap:anywhere] [line-height:normal]"
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              clearDropTarget();
            }
          }}
        >
          {task.segments.map((segment, segmentIndex) => (
            <SegmentChip
              key={segment.id}
              segmentIndex={segmentIndex}
              allSegments={task.segments}
              segment={segment}
              runtime={segmentRuntime[segment.id]}
              recordingSegmentId={recordingSegmentId}
              recordingKind={recordingKind}
              isFocused={isTaskFocused && focusedSegmentId === segment.id}
              showPlaceholder={
                segment.type === "text" &&
                segment.id === firstTextSegmentId &&
                segment.content.length === 0
              }
              fontSizePx={fontSizePx}
              checklistStyle={task.checklistStyle ?? "strike"}
              textInputRef={(el) => {
                fieldRefs.current[segment.id] = el;
              }}
              onTextChange={(e) => handleTextChange(task.id, segment.id, e)}
              onTextValueChange={(value) =>
                onTasksChange(applyTextSegmentEdit(tasks, task.id, segment.id, value))
              }
              onTextSelect={(cursorPos, selectionEnd) =>
                onFocusSegment({ taskId: task.id, segmentId: segment.id, cursorPos, selectionEnd })
              }
              onTextFocus={(e) => reportFocus(task.id, segment.id, e.currentTarget)}
              onTextClick={(e) => reportFocus(task.id, segment.id, e.currentTarget)}
              onTextKeyUp={(e) => reportFocus(task.id, segment.id, e.currentTarget)}
              onTextKeyDown={(e) => handleTextKeyDown(task.id, segment.id, e)}
              onToolFocus={() => onFocusToolSegment(task.id, segment.id)}
              onRemove={() => onRemoveTool(task.id, segment.id)}
              onAlarmTimeChange={(time) =>
                updateSegmentField(task.id, segment.id, (s) =>
                  s.type === "alarm" ? { ...s, time } : s
                )
              }
              onAlarmEnabledChange={(enabled) =>
                updateSegmentField(task.id, segment.id, (s) =>
                  s.type === "alarm" ? { ...s, enabled } : s
                )
              }
              onCountdownTotalChange={(totalSecs) =>
                updateSegmentField(task.id, segment.id, (s) =>
                  s.type === "countdown"
                    ? {
                        ...s,
                        totalSecs,
                        leftSecs:
                          segmentRuntime[segment.id]?.countdownRunning === true
                            ? s.leftSecs
                            : totalSecs,
                      }
                    : s
                )
              }
              onStopwatchToggle={() => onStopwatchToggle(task.id, segment.id)}
              onStopwatchReset={() => onStopwatchReset(task.id, segment.id)}
              onCountdownToggle={() => onCountdownToggle(task.id, segment.id)}
              onCountdownReset={() => onCountdownReset(task.id, segment.id)}
              onStartVoice={() => onStartVoiceNote(task.id, segment.id)}
              onStopVoice={onStopVoiceNote}
              onPickVideo={() => onPickVideo(task.id, segment.id)}
              onStopVideo={onStopVideoNote}
              onPickFiles={() => onPickFiles(task.id, segment.id)}
              onPreviewAttachedFile={onPreviewAttachedFile}
              {...dragProps}
            />
          ))}
        </div>
      </SlotTextExpandWrapper>
    </div>
  );
}
