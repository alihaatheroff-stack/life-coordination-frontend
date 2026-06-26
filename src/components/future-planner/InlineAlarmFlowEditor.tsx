import { useCallback, useEffect, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  AlarmClock,
  Hourglass,
  Mic,
  Paperclip,
  Timer,
  Video,
  X,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { PlannerAttachedFileMeta } from "@/lib/plannerAttachedFiles";
import {
  type SlotTask,
  type TaskSegment,
  createTextSegment,
  ensureSingleTask,
  isToolSegment,
  moveToolToTextPosition,
  normalizeTaskSegments,
} from "@/lib/plannerSlotTasks";
import { AlarmTimePicker } from "@/components/future-planner/AlarmTimePicker";
import { AttachedFileLinks } from "@/components/future-planner/AttachedFileLinks";
import { ensurePlannerNotificationPermission } from "@/lib/plannerAlarmSound";
import type { SegmentRuntime, RecordingKind } from "@/lib/plannerSegmentRuntime";
import {
  captureFlowEditorSelection,
  getFlowEditorDropCaretRect,
  getFlowEditorDropTarget,
} from "@/lib/plannerTextCaret";
import { bindPlannerEditorToolPointerDrag } from "@/lib/plannerToolPointerDrag";
import {
  SlotTextExpandWrapper,
  slotTextMetrics,
} from "@/components/future-planner/SlotTextExpandWrapper";
import {
  PLANNER_TEXT_SEGMENT_ATTR,
  plainTextLength,
  setCaretAtPlainOffset,
} from "@/lib/plannerRichText";

const CHIP =
  "inline-flex shrink-0 items-center gap-0.5 align-middle rounded-full border px-1 py-0.5";

function fmtTimer(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

function segmentsStructureKey(segments: TaskSegment[]): string {
  return segments.map((s) => `${s.type}:${s.id}`).join(",");
}

function segmentsContentKey(segments: TaskSegment[]): string {
  return segments
    .map((s) => {
      if (s.type === "text") return `t:${s.id}:${plainTextLength(s.content)}`;
      if (s.type === "attach-file") {
        return `attach:${s.id}:${s.files.map((f) => ("id" in f ? f.id : f.name)).join(",")}`;
      }
      return `${s.type}:${s.id}`;
    })
    .join("|");
}

function readAttachFilesFromHolder(node: HTMLElement): PlannerAttachedFileMeta[] {
  const raw = node.dataset.attachFiles;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as PlannerAttachedFileMeta[];
    return Array.isArray(parsed) ? parsed.filter((f) => f?.id && f?.name) : [];
  } catch {
    return [];
  }
}

function resolveAttachFileSegment(
  id: string,
  prev: TaskSegment | undefined,
  domFiles: PlannerAttachedFileMeta[]
): Extract<TaskSegment, { type: "attach-file" }> {
  const prevFiles = prev?.type === "attach-file" ? prev.files : [];
  const files = domFiles.length >= prevFiles.length ? domFiles : prevFiles;
  return { type: "attach-file", id, files };
}

function mergeAttachFilesFromTask(
  parsed: TaskSegment[],
  current: TaskSegment[]
): TaskSegment[] {
  return parsed.map((seg) => {
    if (seg.type !== "attach-file") return seg;
    const live = current.find((s) => s.id === seg.id);
    if (live?.type === "attach-file" && live.files.length > seg.files.length) {
      return { ...seg, files: live.files };
    }
    return seg;
  });
}

function mergeAttachFilesFromDom(root: HTMLElement, segments: TaskSegment[]): TaskSegment[] {
  return segments.map((seg) => {
    if (seg.type !== "attach-file") return seg;
    const holder = root.querySelector<HTMLElement>(`[data-segment-id="${seg.id}"]`);
    const domFiles = holder ? readAttachFilesFromHolder(holder) : [];
    if (domFiles.length > seg.files.length) {
      return { ...seg, files: domFiles };
    }
    return seg;
  });
}

function wouldLoseAttachFiles(before: TaskSegment[], after: TaskSegment[]): boolean {
  for (const seg of before) {
    if (seg.type !== "attach-file") continue;
    const next = after.find((s) => s.id === seg.id);
    if (next?.type === "attach-file" && next.files.length < seg.files.length) return true;
  }
  return false;
}

function parseToolFromHolder(
  node: HTMLElement,
  prevSegments: TaskSegment[]
): TaskSegment | null {
  const id = node.dataset.segmentId ?? "";
  const prev = prevSegments.find((s) => s.id === id);
  const type = node.dataset.segmentType;

  switch (type) {
    case "alarm":
      return {
        type: "alarm",
        id,
        time: node.dataset.alarmTime ?? "08:00",
        enabled: node.dataset.alarmEnabled !== "false",
      };
    case "stopwatch":
      return prev?.type === "stopwatch"
        ? prev
        : { type: "stopwatch", id, elapsedSecs: Number(node.dataset.elapsedSecs ?? 0) };
    case "countdown":
      return prev?.type === "countdown"
        ? prev
        : {
          type: "countdown",
          id,
          totalSecs: Number(node.dataset.totalSecs ?? 300),
          leftSecs: Number(node.dataset.leftSecs ?? 300),
        };
    case "voice-note":
      return prev?.type === "voice-note"
        ? prev
        : { type: "voice-note", id, label: node.dataset.voiceLabel ?? "" };
    case "video-note":
      return prev?.type === "video-note"
        ? prev
        : { type: "video-note", id, fileName: node.dataset.fileName ?? "" };
    case "attach-file":
      return resolveAttachFileSegment(id, prev, readAttachFilesFromHolder(node));
    default:
      return null;
  }
}

function parseEditorContent(root: HTMLElement, prevSegments: TaskSegment[]): TaskSegment[] {
  const segments: TaskSegment[] = [];
  const prevTextIds = prevSegments
    .filter((s): s is Extract<TaskSegment, { type: "text" }> => s.type === "text")
    .map((s) => s.id);
  let textIdx = 0;

  const pushText = (content: string, idHint?: string) => {
    const last = segments[segments.length - 1];
    if (last?.type === "text") {
      segments[segments.length - 1] = { ...last, content: last.content + content };
      return;
    }
    const id = idHint ?? prevTextIds[textIdx] ?? createTextSegment("").id;
    textIdx += 1;
    segments.push({ type: "text", id, content });
  };

  root.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      pushText(node.textContent ?? "");
      return;
    }
    if (!(node instanceof HTMLElement)) return;

    const textSegmentId = node.getAttribute(PLANNER_TEXT_SEGMENT_ATTR);
    if (textSegmentId) {
      pushText(node.innerHTML, textSegmentId);
      return;
    }

    const tool = parseToolFromHolder(node, prevSegments);
    if (tool) segments.push(tool);
  });

  return normalizeTaskSegments(segments.length ? segments : [createTextSegment()]);
}

function DragHandle({
  isDragging,
  children,
}: {
  isDragging: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      data-drag-handle
      title="Drag to move in sentence"
      className={cn(
        "inline-flex cursor-grab touch-none items-center active:cursor-grabbing",
        isDragging && "opacity-40"
      )}
      contentEditable={false}
    >
      {children}
    </span>
  );
}

type DragVisualState = {
  isDragging: boolean;
};

type InlineFlowEditorProps = {
  task: SlotTask;
  tasks: SlotTask[];
  fontSizePx: number;
  placeholder?: string;
  editorRef?: (el: HTMLDivElement | null) => void;
  focusedSegmentId?: string | null;
  focusCursorPos?: number;
  segmentRuntime: Record<string, SegmentRuntime>;
  recordingSegmentId: string | null;
  recordingKind: RecordingKind | null;
  onTasksChange: (tasks: SlotTask[]) => void;
  onFocusSegment: (focus: {
    taskId: string;
    segmentId: string;
    cursorPos: number;
    selectionEnd?: number;
  }) => void;
  onFocusToolSegment: (taskId: string, segmentId: string) => void;
  onRemoveTool: (segmentId: string) => void;
  onStopwatchToggle: (segmentId: string) => void;
  onStopwatchReset: (segmentId: string) => void;
  onCountdownToggle: (segmentId: string) => void;
  onCountdownReset: (segmentId: string) => void;
  onStartVoice: (segmentId: string) => void;
  onStopVoice: () => void;
  onPickVideo: (segmentId: string) => void;
  onStopVideo: () => void;
  onPickFiles: (segmentId: string) => void;
  onPreviewAttachedFile: (fileId: string) => void;
};

function InlineAlarmChip({
  segment,
  drag,
  onTimeChange,
  onEnabledChange,
  onRemove,
}: {
  segment: Extract<TaskSegment, { type: "alarm" }>;
  drag: DragVisualState;
  onTimeChange: (time: string) => void;
  onEnabledChange: (enabled: boolean) => void;
  onRemove: () => void;
}) {
  const enabled = segment.enabled !== false;

  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center gap-1 align-middle rounded-full border px-1.5 py-0.5",
        enabled ? "border-green-300/70 bg-green-50" : "border-border/60 bg-muted/30 opacity-70"
      )}
      contentEditable={false}
    >
      <DragHandle isDragging={drag.isDragging}>
        <AlarmClock
          className={cn("h-3.5 w-3.5 shrink-0", enabled ? "text-green-700" : "text-muted-foreground")}
          strokeWidth={2.25}
        />
      </DragHandle>
      <AlarmTimePicker
        value={segment.time}
        disabled={!enabled}
        onChange={onTimeChange}
        triggerClassName={cn(
          "h-5 min-w-0 px-0 text-[11px] font-semibold leading-none tabular-nums hover:bg-transparent",
          enabled ? "text-green-900" : "text-muted-foreground"
        )}
      />
      <Switch
        checked={enabled}
        onCheckedChange={(checked) => {
          if (checked) void ensurePlannerNotificationPermission();
          onEnabledChange(checked);
        }}
        aria-label={enabled ? "Alarm on" : "Alarm off"}
        className="h-[18px] w-[30px] shrink-0 data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-green-200/80 [&>span]:h-3.5 [&>span]:w-3.5 [&>span]:data-[state=checked]:translate-x-3"
      />
      <button
        type="button"
        title="Remove alarm"
        onClick={onRemove}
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

function renderToolChip(
  segment: Exclude<TaskSegment, { type: "text" }>,
  drag: DragVisualState,
  runtime: SegmentRuntime | undefined,
  recordingSegmentId: string | null,
  recordingKind: RecordingKind | null,
  callbacks: {
    onRemove: () => void;
    onAlarmTimeChange: (time: string) => void;
    onAlarmEnabledChange: (enabled: boolean) => void;
    onCountdownTotalChange: (total: number) => void;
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
  }
) {
  const removeBtn = (
    <button
      type="button"
      title="Remove"
      onClick={callbacks.onRemove}
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded hover:bg-black/5"
    >
      <X className="h-3 w-3" />
    </button>
  );

  switch (segment.type) {
    case "alarm":
      return (
        <InlineAlarmChip
          segment={segment}
          drag={drag}
          onTimeChange={callbacks.onAlarmTimeChange}
          onEnabledChange={callbacks.onAlarmEnabledChange}
          onRemove={callbacks.onRemove}
        />
      );
    case "stopwatch": {
      const elapsed = runtime?.stopwatchElapsed ?? segment.elapsedSecs;
      const running = runtime?.stopwatchRunning ?? false;
      return (
        <span className={cn(CHIP, "border-violet-200 bg-violet-50")} contentEditable={false}>
          <DragHandle isDragging={drag.isDragging}>
            <Timer className="h-3 w-3 text-violet-600" />
          </DragHandle>
          {removeBtn}
          <span className="font-mono text-[11px] font-semibold tabular-nums">{fmtTimer(elapsed)}</span>
          <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onStopwatchToggle}>
            {running ? "Pause" : "Go"}
          </Button>
          <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onStopwatchReset}>
            Reset
          </Button>
        </span>
      );
    }
    case "countdown": {
      const left = runtime?.countdownLeft ?? segment.leftSecs;
      const running = runtime?.countdownRunning ?? false;
      return (
        <span className={cn(CHIP, "border-orange-200 bg-orange-50")} contentEditable={false}>
          <DragHandle isDragging={drag.isDragging}>
            <Hourglass className="h-3 w-3 text-orange-600" />
          </DragHandle>
          {removeBtn}
          <span className="font-mono text-[11px] font-semibold tabular-nums">{fmtTimer(left)}</span>
          <Input
            type="number"
            min={1}
            max={3600}
            value={segment.totalSecs}
            onChange={(e) => callbacks.onCountdownTotalChange(Number(e.target.value) || 300)}
            className="h-6 w-12 border-none bg-transparent px-0.5 text-[11px] shadow-none focus-visible:ring-0"
          />
          <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onCountdownToggle}>
            {running ? "Pause" : "Go"}
          </Button>
          <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onCountdownReset}>
            Reset
          </Button>
        </span>
      );
    }
    case "voice-note": {
      const secs = runtime?.voiceSecs ?? 0;
      const isRecording =
        recordingSegmentId === segment.id && recordingKind === "voice";
      return (
        <span className={cn(CHIP, "border-border/70 bg-muted/30")} contentEditable={false}>
          <DragHandle isDragging={drag.isDragging}>
            <Mic className="h-3 w-3" />
          </DragHandle>
          {removeBtn}
          {isRecording ? (
            <>
              <span className="font-mono text-[11px] text-red-600">{fmtTimer(secs)}</span>
              <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onStopVoice}>
                Stop
              </Button>
            </>
          ) : (
            <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onStartVoice}>
              Record
            </Button>
          )}
          {segment.label ? (
            <span className="max-w-[6rem] truncate text-[10px] text-muted-foreground">{segment.label}</span>
          ) : null}
        </span>
      );
    }
    case "video-note": {
      const secs = runtime?.videoSecs ?? 0;
      const isRecording =
        recordingSegmentId === segment.id && recordingKind === "video";
      return (
        <span className={cn(CHIP, "border-border/70 bg-muted/30")} contentEditable={false}>
          <DragHandle isDragging={drag.isDragging}>
            <Video className="h-3 w-3" />
          </DragHandle>
          {removeBtn}
          {isRecording ? (
            <>
              <span className="font-mono text-[11px] text-red-600">{fmtTimer(secs)}</span>
              <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onStopVideo}>
                Stop
              </Button>
            </>
          ) : (
            <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onPickVideo}>
              Record
            </Button>
          )}
          <span className="max-w-[6rem] truncate text-[10px] text-muted-foreground">
            {segment.fileName || "No video"}
          </span>
        </span>
      );
    }
    case "attach-file":
      return (
        <span className={cn(CHIP, "border-border/70 bg-muted/30")} contentEditable={false}>
          <DragHandle isDragging={drag.isDragging}>
            <Paperclip className="h-3 w-3" />
          </DragHandle>
          {removeBtn}
          <Button size="sm" variant="ghost" className="h-5 px-1 text-[10px]" onClick={callbacks.onPickFiles}>
            Files
          </Button>
          <AttachedFileLinks files={segment.files} onPreview={callbacks.onPreviewAttachedFile} />
        </span>
      );
    default:
      return null;
  }
}

function restoreFlowEditorCaret(
  root: HTMLElement,
  segments: TaskSegment[],
  segmentId: string | null | undefined,
  cursorPos: number
) {
  root.focus();
  const textSegments = segments.filter(
    (s): s is Extract<TaskSegment, { type: "text" }> => s.type === "text"
  );
  const targetIdx = segmentId
    ? textSegments.findIndex((s) => s.id === segmentId)
    : textSegments.length - 1;
  if (targetIdx < 0) return;

  const target = textSegments[targetIdx];
  const wrapper = root.querySelector<HTMLElement>(
    `[${PLANNER_TEXT_SEGMENT_ATTR}="${target.id}"]`
  );
  if (wrapper) {
    setCaretAtPlainOffset(wrapper, cursorPos);
    return;
  }

  let textNodeIndex = 0;
  for (const child of Array.from(root.childNodes)) {
    if (child.nodeType !== Node.TEXT_NODE) continue;
    if (textNodeIndex === targetIdx) {
      const textNode = child as Text;
      const offset = Math.min(cursorPos, textNode.textContent?.length ?? 0);
      const range = document.createRange();
      range.setStart(textNode, offset);
      range.collapse(true);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      return;
    }
    textNodeIndex += 1;
  }

  const range = document.createRange();
  range.selectNodeContents(root);
  range.collapse(false);
  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
}

function syncToolHolderDataset(
  holder: HTMLElement,
  segment: Exclude<TaskSegment, { type: "text" }>
) {
  holder.dataset.segmentType = segment.type;
  holder.dataset.segmentId = segment.id;
  if (segment.type === "alarm") {
    holder.dataset.alarmTime = segment.time;
    holder.dataset.alarmEnabled = segment.enabled === false ? "false" : "true";
  } else if (segment.type === "stopwatch") {
    holder.dataset.elapsedSecs = String(segment.elapsedSecs);
  } else if (segment.type === "countdown") {
    holder.dataset.totalSecs = String(segment.totalSecs);
    holder.dataset.leftSecs = String(segment.leftSecs);
  } else if (segment.type === "voice-note") {
    holder.dataset.voiceLabel = segment.label;
  } else if (segment.type === "video-note") {
    holder.dataset.fileName = segment.fileName;
  } else if (segment.type === "attach-file") {
    holder.dataset.attachFiles = JSON.stringify(
      segment.files.filter(
        (f): f is PlannerAttachedFileMeta =>
          typeof (f as PlannerAttachedFileMeta).id === "string" &&
          Boolean((f as PlannerAttachedFileMeta).id)
      )
    );
  }
}

export function InlineFlowEditor({
  task,
  tasks,
  fontSizePx,
  placeholder = "Write here...",
  editorRef: editorRefCallback,
  focusedSegmentId,
  focusCursorPos = 0,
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
  onStartVoice,
  onStopVoice,
  onPickVideo,
  onStopVideo,
  onPickFiles,
  onPreviewAttachedFile,
}: InlineFlowEditorProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const toolRootsRef = useRef<Map<string, Root>>(new Map());
  const toolHoldersRef = useRef<Map<string, HTMLElement>>(new Map());
  const toolDragAbortRef = useRef<AbortController | null>(null);
  const draggingToolIdRef = useRef<string | null>(null);
  const dropCtxRef = useRef({
    tasks,
    task,
    onTasksChange,
    onFocusToolSegment,
  });
  const structureRef = useRef("");
  const taskSegmentsRef = useRef(task.segments);
  taskSegmentsRef.current = task.segments;
  const skipSyncRef = useRef(false);
  const suppressInputRef = useRef(false);
  const dropHandledRef = useRef(false);
  const dropTargetRef = useRef<{ segmentId: string; pos: number } | null>(null);
  const dropCaretRef = useRef<HTMLSpanElement | null>(null);
  const rebuildEditorRef = useRef<(segments: TaskSegment[]) => void>(() => {});
  const pointerDragCallbacksRef = useRef({
    onDragStart: (_toolId: string) => {},
    onDragMove: (_clientX: number, _clientY: number) => {},
    onDragEnd: (_toolId: string, _clientX: number, _clientY: number) => {},
    onDragCancel: () => {},
  });
  const { lineHeight } = slotTextMetrics(fontSizePx);

  const DROP_RING_CLASS = "ring-1";
  const DROP_RING_COLOR_CLASS = "ring-green-400/40";

  const hideDropCaret = useCallback(() => {
    const caret = dropCaretRef.current;
    if (!caret) return;
    caret.style.display = "none";
  }, []);

  const showDropCaret = useCallback(
    (textSegmentId: string, pos: number) => {
      const el = elRef.current;
      const caret = dropCaretRef.current;
      if (!el || !caret) return;
      const rect = getFlowEditorDropCaretRect(el, textSegmentId, pos);
      if (!rect) {
        hideDropCaret();
        return;
      }
      caret.style.display = "block";
      caret.style.left = `${rect.left}px`;
      caret.style.top = `${rect.top}px`;
      caret.style.height = `${Math.max(rect.height, lineHeight)}px`;
    },
    [hideDropCaret, lineHeight]
  );

  dropCtxRef.current = { tasks, task, onTasksChange, onFocusToolSegment };

  const clearDragVisuals = useCallback((draggingId?: string | null) => {
    const id = draggingId ?? draggingToolIdRef.current;
    if (id) {
      const holder = toolHoldersRef.current.get(id);
      holder?.classList.remove("opacity-40");
      holder?.style.removeProperty("pointer-events");
    }
    elRef.current?.classList.remove(DROP_RING_CLASS, DROP_RING_COLOR_CLASS);
    dropTargetRef.current = null;
    hideDropCaret();
  }, [hideDropCaret]);

  const updatePointerDragTarget = useCallback((clientX: number, clientY: number) => {
    const el = elRef.current;
    if (!el) return;
    const { task: currentTask } = dropCtxRef.current;
    const target = getFlowEditorDropTarget(el, clientX, clientY, currentTask.segments, {
      excludeToolId: draggingToolIdRef.current,
    });
    if (target) {
      dropTargetRef.current = { segmentId: target.textSegmentId, pos: target.pos };
      el.classList.add(DROP_RING_CLASS, DROP_RING_COLOR_CLASS);
      showDropCaret(target.textSegmentId, target.pos);
    }
  }, [showDropCaret]);

  const applyToolDrop = useCallback(
    (toolId: string, clientX: number, clientY: number): boolean => {
      const { tasks: currentTasks, task: currentTask, onTasksChange, onFocusToolSegment } =
        dropCtxRef.current;

      let target: { textSegmentId: string; pos: number } | null = null;

      const el = elRef.current;
      if (el) {
        target = getFlowEditorDropTarget(el, clientX, clientY, currentTask.segments, {
          excludeToolId: toolId,
        });
      }
      if (!target && dropTargetRef.current) {
        target = {
          textSegmentId: dropTargetRef.current.segmentId,
          pos: dropTargetRef.current.pos,
        };
      }
      if (!target) return false;

      const nextTasks = moveToolToTextPosition(
        currentTasks,
        currentTask.id,
        toolId,
        target.textSegmentId,
        target.pos
      );
      const nextSegments = ensureSingleTask(nextTasks)[0].segments;

      dropHandledRef.current = true;
      suppressInputRef.current = true;
      skipSyncRef.current = true;
      structureRef.current = `${segmentsStructureKey(nextSegments)}::${segmentsContentKey(nextSegments)}`;

      const draggingId = draggingToolIdRef.current;
      draggingToolIdRef.current = null;
      clearDragVisuals(draggingId);

      onTasksChange(nextTasks);
      onFocusToolSegment(currentTask.id, toolId);

      requestAnimationFrame(() => {
        rebuildEditorRef.current(nextSegments);
      });

      return true;
    },
    [clearDragVisuals]
  );

  const beginToolDrag = useCallback((segmentId: string) => {
    draggingToolIdRef.current = segmentId;
    dropHandledRef.current = false;
    dropTargetRef.current = null;
    suppressInputRef.current = true;
    const holder = toolHoldersRef.current.get(segmentId);
    holder?.classList.add("opacity-40");
    if (holder) holder.style.pointerEvents = "none";
    hideDropCaret();
  }, [hideDropCaret]);

  const endToolDrag = useCallback(() => {
    if (!dropHandledRef.current) {
      clearDragVisuals();
      draggingToolIdRef.current = null;
      suppressInputRef.current = false;
    } else {
      dropHandledRef.current = false;
      suppressInputRef.current = false;
    }
  }, [clearDragVisuals]);

  pointerDragCallbacksRef.current = {
    onDragStart: beginToolDrag,
    onDragMove: updatePointerDragTarget,
    onDragEnd: (toolId, clientX, clientY) => {
      const dropped = applyToolDrop(toolId, clientX, clientY);
      if (dropped) {
        requestAnimationFrame(() => endToolDrag());
      } else {
        endToolDrag();
      }
    },
    onDragCancel: endToolDrag,
  };

  const boundDragEditorRef = useRef<HTMLDivElement | null>(null);

  const bindEditorDrag = useCallback((editor: HTMLDivElement | null) => {
    if (editor === boundDragEditorRef.current) return;
    boundDragEditorRef.current = editor;
    toolDragAbortRef.current?.abort();
    if (!editor) return;

    const ac = new AbortController();
    toolDragAbortRef.current = ac;

    bindPlannerEditorToolPointerDrag(
      editor,
      (toolId) => ({
        onDragStart: () => pointerDragCallbacksRef.current.onDragStart(toolId),
        onDragMove: (x, y) => pointerDragCallbacksRef.current.onDragMove(x, y),
        onDragEnd: (id, x, y) => pointerDragCallbacksRef.current.onDragEnd(id, x, y),
        onDragCancel: () => pointerDragCallbacksRef.current.onDragCancel(),
      }),
      ac.signal
    );
  }, []);

  const reportSelection = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    const captured = captureFlowEditorSelection(el, task.segments);
    if (!captured) return;
    onFocusSegment({
      taskId: task.id,
      segmentId: captured.segmentId,
      cursorPos: captured.cursorPos,
    });
  }, [task.id, task.segments, onFocusSegment]);

  const commitSegments = useCallback(
    (segments: TaskSegment[]) => {
      const merged = mergeAttachFilesFromTask(segments, task.segments);
      skipSyncRef.current = true;
      onTasksChange(
        ensureSingleTask(tasks.map((t) => (t.id === task.id ? { ...t, segments: merged } : t)))
      );
    },
    [tasks, task.id, task.segments, onTasksChange]
  );

  const updateSegment = useCallback(
    (segmentId: string, updater: (s: TaskSegment) => TaskSegment) => {
      commitSegments(task.segments.map((s) => (s.id === segmentId ? updater(s) : s)));
    },
    [task.segments, commitSegments]
  );

  const removeTool = useCallback(
    (segmentId: string) => {
      commitSegments(task.segments.filter((s) => s.id !== segmentId));
      onRemoveTool(segmentId);
    },
    [task.segments, commitSegments, onRemoveTool]
  );

  const dragVisual = (segmentId: string): DragVisualState => ({
    isDragging: draggingToolIdRef.current === segmentId,
  });

  const mountTool = useCallback(
    (holder: HTMLElement, segment: Exclude<TaskSegment, { type: "text" }>) => {
      syncToolHolderDataset(holder, segment);
      holder.contentEditable = "false";
      holder.className = "inline align-middle mx-px select-none";

      const renderChip = () =>
        renderToolChip(
          segment,
          dragVisual(segment.id),
          segmentRuntime[segment.id],
          recordingSegmentId,
          recordingKind,
          {
            onRemove: () => removeTool(segment.id),
            onAlarmTimeChange: (time) => {
              if (segment.type === "alarm") holder.dataset.alarmTime = time;
              updateSegment(segment.id, (s) => (s.type === "alarm" ? { ...s, time } : s));
            },
            onAlarmEnabledChange: (enabled) => {
              if (segment.type === "alarm") {
                holder.dataset.alarmEnabled = enabled ? "true" : "false";
              }
              updateSegment(segment.id, (s) => (s.type === "alarm" ? { ...s, enabled } : s));
            },
            onCountdownTotalChange: (totalSecs) =>
              updateSegment(segment.id, (s) =>
                s.type === "countdown"
                  ? {
                    ...s,
                    totalSecs,
                    leftSecs:
                      segmentRuntime[segment.id]?.countdownRunning === true ? s.leftSecs : totalSecs,
                  }
                  : s
              ),
            onStopwatchToggle: () => onStopwatchToggle(segment.id),
            onStopwatchReset: () => onStopwatchReset(segment.id),
            onCountdownToggle: () => onCountdownToggle(segment.id),
            onCountdownReset: () => onCountdownReset(segment.id),
            onStartVoice: () => onStartVoice(segment.id),
            onStopVoice,
            onPickVideo: () => onPickVideo(segment.id),
            onStopVideo,
            onPickFiles: () => onPickFiles(segment.id),
            onPreviewAttachedFile,
          }
        );

      const root = createRoot(holder);
      root.render(renderChip());
      toolRootsRef.current.set(segment.id, root);
      toolHoldersRef.current.set(segment.id, holder);
    },
    [
      segmentRuntime,
      recordingSegmentId,
      recordingKind,
      removeTool,
      updateSegment,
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
    ]
  );

  const teardownTools = useCallback(() => {
    toolRootsRef.current.forEach((root) => root.unmount());
    toolRootsRef.current.clear();
    toolHoldersRef.current.clear();
  }, []);

  const rebuildEditor = useCallback(
    (segments: TaskSegment[]) => {
      const el = elRef.current;
      if (!el) return;

      teardownTools();
      el.innerHTML = "";

      for (const seg of segments) {
        if (seg.type === "text") {
          const wrapper = document.createElement("span");
          wrapper.setAttribute(PLANNER_TEXT_SEGMENT_ATTR, seg.id);
          if (seg.content.includes("<")) {
            wrapper.innerHTML = seg.content;
          } else {
            wrapper.textContent = seg.content;
          }
          el.appendChild(wrapper);
        } else if (isToolSegment(seg)) {
          const holder = document.createElement("span");
          el.appendChild(holder);
          mountTool(holder, seg);
        }
      }

      if (!el.childNodes.length) {
        const wrapper = document.createElement("span");
        const emptyText = segments.find((s) => s.type === "text");
        wrapper.setAttribute(
          PLANNER_TEXT_SEGMENT_ATTR,
          emptyText?.type === "text" ? emptyText.id : createTextSegment("").id
        );
        wrapper.appendChild(document.createTextNode(""));
        el.appendChild(wrapper);
      }

      suppressInputRef.current = false;
    },
    [mountTool, teardownTools]
  );
  rebuildEditorRef.current = rebuildEditor;

  const refreshToolChips = useCallback(
    (segments: TaskSegment[]) => {
      for (const seg of segments) {
        if (!isToolSegment(seg)) continue;
        const root = toolRootsRef.current.get(seg.id);
        const holder = toolHoldersRef.current.get(seg.id);
        if (!root || !holder) continue;
        syncToolHolderDataset(holder, seg);
        root.render(
          renderToolChip(
            seg,
            dragVisual(seg.id),
            segmentRuntime[seg.id],
            recordingSegmentId,
            recordingKind,
            {
              onRemove: () => removeTool(seg.id),
              onAlarmTimeChange: (time) =>
                updateSegment(seg.id, (s) => (s.type === "alarm" ? { ...s, time } : s)),
              onAlarmEnabledChange: (enabled) =>
                updateSegment(seg.id, (s) => (s.type === "alarm" ? { ...s, enabled } : s)),
              onCountdownTotalChange: (totalSecs) =>
                updateSegment(seg.id, (s) =>
                  s.type === "countdown"
                    ? {
                      ...s,
                      totalSecs,
                      leftSecs:
                        segmentRuntime[seg.id]?.countdownRunning === true ? s.leftSecs : totalSecs,
                    }
                    : s
                ),
              onStopwatchToggle: () => onStopwatchToggle(seg.id),
              onStopwatchReset: () => onStopwatchReset(seg.id),
              onCountdownToggle: () => onCountdownToggle(seg.id),
              onCountdownReset: () => onCountdownReset(seg.id),
              onStartVoice: () => onStartVoice(seg.id),
              onStopVoice,
              onPickVideo: () => onPickVideo(seg.id),
              onStopVideo,
              onPickFiles: () => onPickFiles(seg.id),
              onPreviewAttachedFile,
            }
          )
        );
      }
    },
    [
      segmentRuntime,
      recordingSegmentId,
      recordingKind,
      removeTool,
      updateSegment,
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
    ]
  );

  const attachEditorRef = useCallback(
    (el: HTMLDivElement | null) => {
      elRef.current = el;
      editorRefCallback?.(el);
      bindEditorDrag(el);
    },
    [bindEditorDrag, editorRefCallback]
  );

  useEffect(() => () => toolDragAbortRef.current?.abort(), []);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const onBeforeInput = (e: InputEvent) => {
      if (suppressInputRef.current || draggingToolIdRef.current) {
        e.preventDefault();
      }
    };
    el.addEventListener("beforeinput", onBeforeInput);
    return () => {
      el.removeEventListener("beforeinput", onBeforeInput);
    };
  }, []);

  useEffect(() => {
    if (skipSyncRef.current) {
      skipSyncRef.current = false;
      refreshToolChips(task.segments);
      return;
    }

    const key = `${segmentsStructureKey(task.segments)}::${segmentsContentKey(task.segments)}`;
    if (key !== structureRef.current) {
      structureRef.current = key;
      rebuildEditor(task.segments);
      requestAnimationFrame(() => {
        const el = elRef.current;
        if (!el) return;
        restoreFlowEditorCaret(el, task.segments, focusedSegmentId, focusCursorPos);
      });
    } else {
      refreshToolChips(task.segments);
    }
  }, [task.segments, rebuildEditor, refreshToolChips, focusedSegmentId, focusCursorPos]);

  useEffect(() => () => teardownTools(), [teardownTools]);

  const handleInput = () => {
    if (suppressInputRef.current || draggingToolIdRef.current) return;
    const el = elRef.current;
    if (!el) return;
    const current = taskSegmentsRef.current;
    let merged = parseEditorContent(el, current);
    merged = mergeAttachFilesFromTask(merged, current);
    merged = mergeAttachFilesFromDom(el, merged);
    if (wouldLoseAttachFiles(current, merged)) {
      refreshToolChips(current);
      return;
    }
    commitSegments(merged);
    reportSelection();
  };

  const handleFocus = () => {
    reportSelection();
  };

  return (
    <>
      <span
        ref={dropCaretRef}
        aria-hidden
        className="pointer-events-none fixed z-[80] w-0.5 rounded-full bg-green-500"
        style={{ display: "none" }}
      />
      <SlotTextExpandWrapper fontSizePx={fontSizePx} measureRef={elRef}>
        <div
          ref={attachEditorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        spellCheck
        data-placeholder={placeholder}
        onInput={handleInput}
        onFocus={handleFocus}
        onMouseUp={reportSelection}
        onKeyUp={reportSelection}
        onClick={(e) => {
          const toolEl = (e.target as HTMLElement).closest("[data-segment-type]");
          if (toolEl instanceof HTMLElement && toolEl.dataset.segmentId) {
            onFocusToolSegment(task.id, toolEl.dataset.segmentId);
            return;
          }
          reportSelection();
        }}
        className={cn(
          "block w-full max-w-full min-w-0 resize-none border-0 border-transparent bg-transparent p-0 shadow-none outline-none",
          "whitespace-pre-wrap break-words [overflow-wrap:anywhere] focus:ring-0 focus-visible:ring-0",
          "empty:before:pointer-events-none empty:before:text-muted-foreground/40 empty:before:content-[attr(data-placeholder)]"
        )}
        style={{
          fontSize: fontSizePx,
          lineHeight: `${lineHeight}px`,
          width: "100%",
          maxWidth: "100%",
          minHeight: lineHeight,
          overflowWrap: "anywhere",
          wordBreak: "break-word",
        }}
      />
      </SlotTextExpandWrapper>
    </>
  );
}

/** Use the unified contentEditable flow editor when a slot has any inline tools. */
export function isInlineFlowTask(segments: TaskSegment[]): boolean {
  return segments.some((s) => s.type !== "text");
}

export const InlineAlarmFlowEditor = InlineFlowEditor;

export function isAlarmOnlyInlineTask(segments: TaskSegment[]): boolean {
  return (
    segments.some((s) => s.type === "alarm") &&
    segments.every((s) => s.type === "text" || s.type === "alarm")
  );
}
