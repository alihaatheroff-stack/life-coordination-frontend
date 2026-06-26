import { useRef, useEffect, useCallback, useState, type ChangeEvent, type DragEvent } from "react";
import {
  type SlotTask,
  type TaskSegment,
  ensureSingleTask,
  applyTextSegmentEdit,
  mergeTextSegmentBackward,
  moveToolToTextPosition,
} from "@/lib/plannerSlotTasks";
import { PLANNER_TOOL_DRAG_MIME, getTextareaCaretRect } from "@/lib/plannerTextCaret";
import { resolveFlexTextDropTarget } from "@/lib/plannerFlexDropTarget";
import { bindPlannerEditorToolPointerDrag } from "@/lib/plannerToolPointerDrag";
import { hasChecklistLines } from "@/lib/plannerChecklist";
import { plainTextFromHtml, plainTextLength } from "@/lib/plannerRichText";
import type { PlannerActiveEditor } from "@/lib/plannerEditorCommands";
import type { SegmentFocus } from "@/components/future-planner/plannerSlotTaskListTypes";
import { captureSelection, autoResizeTextarea } from "@/components/future-planner/plannerSlotTaskListUtils";

type UsePlannerSlotTaskListOptions = {
  tasks: SlotTask[];
  focusedSegmentId: string | null;
  isSlotFocused: boolean;
  focusedTaskId: string | null;
  fontSizePx: number;
  onTasksChange: (tasks: SlotTask[]) => void;
  onFocusSegment: (focus: SegmentFocus) => void;
  onFocusToolSegment: (taskId: string, segmentId: string) => void;
  onActiveEditorChange?: (editor: PlannerActiveEditor | null) => void;
};

export function usePlannerSlotTaskList({
  tasks,
  focusedSegmentId,
  isSlotFocused,
  focusedTaskId,
  fontSizePx,
  onTasksChange,
  onFocusSegment,
  onFocusToolSegment,
  onActiveEditorChange,
}: UsePlannerSlotTaskListOptions) {
  const fieldRefs = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({});
  const alarmFlowEditorRef = useRef<HTMLDivElement | null>(null);
  const setAlarmFlowEditorRef = useCallback((el: HTMLDivElement | null) => {
    alarmFlowEditorRef.current = el;
  }, []);
  const plainTextMeasureRef = useRef<HTMLTextAreaElement | null>(null);
  const pendingCursorRef = useRef<{ segmentId: string; pos: number } | null>(null);
  const flexDropTargetRef = useRef<{ segmentId: string; pos: number } | null>(null);
  const flexContainerRef = useRef<HTMLDivElement | null>(null);
  const flexDragAbortRef = useRef<AbortController | null>(null);
  const draggingToolIdRef = useRef<string | null>(null);
  const flexPointerDragRef = useRef({
    onStart: (_toolId: string) => {},
    onMove: (_x: number, _y: number) => {},
    onEnd: (_toolId: string, _x: number, _y: number) => {},
    onCancel: () => {},
  });
  const [draggingToolId, setDraggingToolId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{ segmentId: string; pos: number } | null>(null);
  const [dropCaretRect, setDropCaretRect] = useState<DOMRect | null>(null);

  const task = ensureSingleTask(tasks)[0];
  const hasInlineTools = task.segments.some((s) => s.type !== "text");
  const useFlowEditor =
    !task.checklistStyle &&
    !task.segments.some(
      (s) => s.type === "text" && hasChecklistLines(plainTextFromHtml(s.content))
    );

  const handleToolPointerDragStart = useCallback((toolId: string) => {
    draggingToolIdRef.current = toolId;
    flexDropTargetRef.current = null;
    setDropCaretRect(null);
    const chip = document.querySelector<HTMLElement>(`[data-segment-id="${toolId}"]`);
    if (chip) chip.style.pointerEvents = "none";
    requestAnimationFrame(() => setDraggingToolId(toolId));
  }, []);

  const handleToolPointerDragMove = useCallback((clientX: number, clientY: number) => {
    const target = resolveFlexTextDropTarget(
      fieldRefs.current,
      clientX,
      clientY,
      draggingToolIdRef.current
    );
    if (target) {
      flexDropTargetRef.current = target;
      setDropTarget(target);
      const el = fieldRefs.current[target.segmentId];
      if (el instanceof HTMLTextAreaElement) {
        setDropCaretRect(getTextareaCaretRect(el, target.pos));
      } else {
        setDropCaretRect(null);
      }
    }
  }, []);

  const handleToolPointerDragEnd = useCallback(
    (toolId: string, clientX: number, clientY: number) => {
      const target =
        resolveFlexTextDropTarget(
          fieldRefs.current,
          clientX,
          clientY,
          draggingToolIdRef.current
        ) ?? flexDropTargetRef.current;
      if (target) {
        onTasksChange(
          moveToolToTextPosition(tasks, task.id, toolId, target.segmentId, target.pos)
        );
        onFocusToolSegment(task.id, toolId);
      }
      const chip = document.querySelector<HTMLElement>(`[data-segment-id="${toolId}"]`);
      if (chip) chip.style.removeProperty("pointer-events");
      draggingToolIdRef.current = null;
      flexDropTargetRef.current = null;
      setDraggingToolId(null);
      setDropTarget(null);
      setDropCaretRect(null);
    },
    [tasks, task.id, task.segments, onTasksChange, onFocusToolSegment]
  );

  const handleToolPointerDragCancel = useCallback(() => {
    const toolId = draggingToolIdRef.current;
    if (toolId) {
      const chip = document.querySelector<HTMLElement>(`[data-segment-id="${toolId}"]`);
      if (chip) chip.style.removeProperty("pointer-events");
    }
    draggingToolIdRef.current = null;
    flexDropTargetRef.current = null;
    setDraggingToolId(null);
    setDropTarget(null);
    setDropCaretRect(null);
  }, []);

  flexPointerDragRef.current = {
    onStart: handleToolPointerDragStart,
    onMove: handleToolPointerDragMove,
    onEnd: handleToolPointerDragEnd,
    onCancel: handleToolPointerDragCancel,
  };

  const boundFlexDragContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (useFlowEditor) {
      flexDragAbortRef.current?.abort();
      flexDragAbortRef.current = null;
      boundFlexDragContainerRef.current = null;
    }
  }, [useFlowEditor]);

  const bindFlexContainerDrag = useCallback((container: HTMLDivElement | null) => {
    if (container === boundFlexDragContainerRef.current) return;
    boundFlexDragContainerRef.current = container;
    flexContainerRef.current = container;
    flexDragAbortRef.current?.abort();
    if (!container) return;

    const ac = new AbortController();
    flexDragAbortRef.current = ac;

    bindPlannerEditorToolPointerDrag(
      container,
      (toolId) => ({
        onDragStart: () => flexPointerDragRef.current.onStart(toolId),
        onDragMove: (x, y) => flexPointerDragRef.current.onMove(x, y),
        onDragEnd: (id, x, y) => flexPointerDragRef.current.onEnd(id, x, y),
        onDragCancel: () => flexPointerDragRef.current.onCancel(),
      }),
      ac.signal
    );
  }, []);

  const handleTextDragOver = useCallback((segmentId: string, pos: number) => {
    setDropTarget({ segmentId, pos });
  }, []);

  const handleToolDropOnText = useCallback(
    (toolId: string, textSegmentId: string, cursorPos: number) => {
      setDraggingToolId(null);
      setDropTarget(null);
      onTasksChange(moveToolToTextPosition(tasks, task.id, toolId, textSegmentId, cursorPos));
      onFocusToolSegment(task.id, toolId);
    },
    [tasks, task.id, onTasksChange, onFocusToolSegment]
  );

  const isToolDragActive = useCallback(
    (e: DragEvent) => e.dataTransfer.types.includes(PLANNER_TOOL_DRAG_MIME),
    []
  );

  const activateWriting = useCallback(() => {
    if (useFlowEditor) {
      const textSegments = task.segments.filter(
        (s): s is Extract<TaskSegment, { type: "text" }> => s.type === "text"
      );
      const target =
        [...textSegments].reverse().find((s) => s.content.length === 0) ??
        textSegments[textSegments.length - 1];
      onFocusSegment({
        taskId: task.id,
        segmentId: target?.id ?? task.segments[0]?.id ?? "",
        cursorPos: target ? plainTextLength(target.content) : 0,
      });
      requestAnimationFrame(() => {
        const el = alarmFlowEditorRef.current;
        if (!el) return;
        el.focus();
        const range = document.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      });
      return;
    }

    const textSegments = task.segments.filter(
      (s): s is Extract<TaskSegment, { type: "text" }> => s.type === "text"
    );
    if (!textSegments.length) return;

    const target =
      [...textSegments].reverse().find((s) => s.content.length === 0) ??
      textSegments[textSegments.length - 1];
    const pos = plainTextLength(target.content);

    pendingCursorRef.current = { segmentId: target.id, pos };
    onFocusSegment({ taskId: task.id, segmentId: target.id, cursorPos: pos });

    requestAnimationFrame(() => {
      const el = fieldRefs.current[target.id];
      if (!el) return;
      el.focus();
      el.setSelectionRange(pos, pos);
    });
  }, [task, onFocusSegment, useFlowEditor]);

  const handleContainerPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          "input, button, select, textarea, a, [data-no-slot-activate], [data-segment-type], [data-drag-handle], [contenteditable='true']"
        )
      ) {
        return;
      }
      e.preventDefault();
      activateWriting();
    },
    [activateWriting]
  );

  useEffect(() => {
    if (!focusedSegmentId) return;
    const el = fieldRefs.current[focusedSegmentId];
    if (!el) return;

    const pending = pendingCursorRef.current;
    if (pending?.segmentId === focusedSegmentId) {
      el.focus();
      el.setSelectionRange(pending.pos, pending.pos);
      pendingCursorRef.current = null;
    }
  }, [focusedSegmentId]);

  useEffect(() => {
    for (const segment of task.segments) {
      if (segment.type !== "text") continue;
      const el = fieldRefs.current[segment.id];
      if (el instanceof HTMLTextAreaElement) {
        autoResizeTextarea(el);
      }
    }
  }, [task.segments, fontSizePx]);

  const reportFocus = useCallback(
    (taskId: string, segmentId: string, el: HTMLInputElement | HTMLTextAreaElement | null) => {
      const { start, end } = captureSelection(el);
      if (el) {
        onActiveEditorChange?.({ kind: "plain", element: el });
      }
      onFocusSegment({
        taskId,
        segmentId,
        cursorPos: start,
        selectionEnd: end !== start ? end : undefined,
      });
    },
    [onActiveEditorChange, onFocusSegment]
  );

  const handleTextChange = useCallback(
    (taskId: string, segmentId: string, e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      const { start, end } = captureSelection(e.target);
      onTasksChange(applyTextSegmentEdit(tasks, taskId, segmentId, value));
      onFocusSegment({
        taskId,
        segmentId,
        cursorPos: start,
        selectionEnd: end !== start ? end : undefined,
      });
    },
    [onFocusSegment, onTasksChange, tasks]
  );

  const handleTextKeyDown = useCallback(
    (taskId: string, segmentId: string, e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (e.key !== "Backspace") return;
      const el = e.currentTarget;
      if (el.selectionStart !== 0 || el.selectionEnd !== 0) return;
      const merged = mergeTextSegmentBackward(tasks, taskId, segmentId);
      if (!merged) return;
      e.preventDefault();
      onTasksChange(merged.tasks);
      pendingCursorRef.current = { segmentId: merged.focusSegmentId, pos: merged.cursorPos };
      onFocusSegment({
        taskId,
        segmentId: merged.focusSegmentId,
        cursorPos: merged.cursorPos,
      });
    },
    [onFocusSegment, onTasksChange, tasks]
  );

  const updateSegmentField = useCallback(
    (taskId: string, segmentId: string, updater: (s: TaskSegment) => TaskSegment) => {
      onTasksChange(
        ensureSingleTask(
          tasks.map((t) => {
            if (t.id !== taskId) return t;
            return {
              ...t,
              segments: t.segments.map((s) => (s.id === segmentId ? updater(s) : s)),
            };
          })
        )
      );
    },
    [onTasksChange, tasks]
  );

  const isTaskFocused = isSlotFocused && focusedTaskId === task.id;
  const firstTextSegmentId = task.segments.find((s) => s.type === "text")?.id;
  const onlyTextSegment =
    task.segments.length === 1 && task.segments[0]?.type === "text" ? task.segments[0] : null;

  const clearDropTarget = useCallback(() => {
    setDropTarget(null);
  }, []);

  const dragProps = {
    draggingToolId,
    dropTarget,
    onToolPointerDragStart: handleToolPointerDragStart,
    onToolPointerDragMove: handleToolPointerDragMove,
    onToolPointerDragEnd: handleToolPointerDragEnd,
    onToolPointerDragCancel: handleToolPointerDragCancel,
    onTextDragOver: handleTextDragOver,
    onToolDropOnText: handleToolDropOnText,
    isToolDragActive,
  };

  return {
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
  };
}
