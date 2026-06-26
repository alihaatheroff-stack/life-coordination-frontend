import type { QuickToolType } from "@/constants/futurePlanner";
import type { PlannerAttachedFileMeta } from "@/lib/plannerAttachedFiles";
import { isPlannerAttachedFileMeta } from "@/lib/plannerAttachedFiles";
import {
  applyChecklistFormat,
  formatChecklistLine,
  hasChecklistLines,
  type ChecklistStyle,
} from "@/lib/plannerChecklist";
import { plainTextFromHtml, plainTextLength, splitHtmlAtPlainOffset } from "@/lib/plannerRichText";

export type { ChecklistStyle } from "@/lib/plannerChecklist";

export type ToolSegmentType = Exclude<QuickToolType, never>;

export type TaskSegment =
  | { type: "text"; id: string; content: string }
  | { type: "alarm"; id: string; time: string; enabled?: boolean }
  | { type: "stopwatch"; id: string; elapsedSecs: number }
  | { type: "countdown"; id: string; totalSecs: number; leftSecs: number }
  | { type: "voice-note"; id: string; label: string }
  | { type: "video-note"; id: string; fileName: string }
  | { type: "attach-file"; id: string; files: (PlannerAttachedFileMeta | { name: string; size: number })[] };

export interface SlotTask {
  id: string;
  segments: TaskSegment[];
  checklistStyle?: ChecklistStyle;
}

export type SlotTasksMap = Record<string, SlotTask[]>;

export const CHARS_PER_LINE = 20;

type LegacySlotValue = string | SlotTask[] | LegacySlotTask[];

type LegacySlotTask = {
  id?: string;
  text?: string;
  alarm?: { time: string };
  segments?: TaskSegment[];
};

function newTaskId() {
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function newSegmentId() {
  return `seg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function defaultAlarmFromSlotId(slotId: string): string {
  const match = slotId.match(/(?:hour|day-hour)-(\d+)/);
  if (!match) return "08:00";
  return `${String(Number(match[1])).padStart(2, "0")}:00`;
}

export function createTextSegment(content = ""): TaskSegment {
  return { type: "text", id: newSegmentId(), content };
}

export function createToolSegment(tool: QuickToolType, slotId: string): TaskSegment {
  const id = newSegmentId();
  switch (tool) {
    case "alarm":
      return { type: "alarm", id, time: defaultAlarmFromSlotId(slotId), enabled: true };
    case "stopwatch":
      return { type: "stopwatch", id, elapsedSecs: 0 };
    case "countdown":
      return { type: "countdown", id, totalSecs: 300, leftSecs: 300 };
    case "voice-note":
      return { type: "voice-note", id, label: "" };
    case "video-note":
      return { type: "video-note", id, fileName: "" };
    case "attach-file":
      return { type: "attach-file", id, files: [] };
    default:
      return { type: "alarm", id, time: defaultAlarmFromSlotId(slotId), enabled: true };
  }
}

export function createTask(text = ""): SlotTask {
  return { id: newTaskId(), segments: [createTextSegment(text)] };
}

export function isToolSegment(segment: TaskSegment): segment is Exclude<TaskSegment, { type: "text" }> {
  return segment.type !== "text";
}

type LegacyChecklistSegment = {
  type: "checklist";
  content: string;
  checked: boolean;
  id?: string;
};

function migrateChecklistSegments(segments: (TaskSegment | LegacyChecklistSegment)[]): TaskSegment[] {
  const migrated: TaskSegment[] = [];
  for (const segment of segments) {
    if (segment.type === "checklist") {
      migrated.push(
        createTextSegment(formatChecklistLine(segment.checked, segment.content))
      );
      continue;
    }
    migrated.push(segment);
  }
  return migrated;
}

function normalizeSegments(segments: TaskSegment[]): TaskSegment[] {
  const migrated = migrateChecklistSegments(segments);
  if (!migrated.length) return [createTextSegment()];
  return migrated;
}

function migrateLegacyTask(task: LegacySlotTask, slotId: string): SlotTask {
  if (task.segments?.length) {
    return { id: task.id ?? newTaskId(), segments: normalizeSegments(task.segments) };
  }
  const segments: TaskSegment[] = [];
  if (task.alarm) {
    segments.push({ type: "alarm", id: newSegmentId(), time: task.alarm.time, enabled: true });
  }
  segments.push(createTextSegment(task.text ?? ""));
  return { id: task.id ?? newTaskId(), segments: normalizeSegments(segments) };
}

export function migrateSlotValue(value: LegacySlotValue): SlotTask[] {
  if (Array.isArray(value)) {
    if (!value.length) return [createTask()];
    const first = value[0];
    if (typeof first === "object" && first !== null && ("segments" in first || "text" in first)) {
      return (value as LegacySlotTask[]).map((t) => migrateLegacyTask(t, ""));
    }
    return value.length ? (value as SlotTask[]) : [createTask()];
  }
  if (!value.trim()) return [createTask()];
  return value.split("\n").map((line) => createTask(line));
}

function mergeLegacyAlarms(
  tasks: SlotTask[],
  alarms: { id: string; time: string }[] | undefined,
  slotId: string
): SlotTask[] {
  if (!alarms?.length) return tasks;
  return tasks.map((task, index) => {
    const legacy = alarms[index];
    if (!legacy) return task;
    const hasAlarm = task.segments.some((s) => s.type === "alarm");
    if (hasAlarm) return task;
    return {
      ...task,
      segments: [{ type: "alarm", id: newSegmentId(), time: legacy.time, enabled: true }, ...task.segments],
    };
  });
}

export function loadSlotTasks(key: string, toolsKey?: string): SlotTasksMap {
  try {
    const raw = localStorage.getItem(key);
    const parsed: Record<string, LegacySlotValue> = raw ? JSON.parse(raw) : {};

    let legacyAlarms: Record<string, { id: string; time: string }[]> = {};
    if (toolsKey) {
      try {
        const toolsRaw = localStorage.getItem(toolsKey);
        const toolsParsed = toolsRaw ? JSON.parse(toolsRaw) : {};
        for (const [slotId, data] of Object.entries(toolsParsed)) {
          const d = data as { alarms?: { id: string; time: string }[]; alarm?: { time: string } };
          if (d.alarms?.length) legacyAlarms[slotId] = d.alarms;
          else if (d.alarm) legacyAlarms[slotId] = [{ id: "legacy", time: d.alarm.time }];
        }
      } catch {
        /* ignore */
      }
    }

    const result: SlotTasksMap = {};
    for (const [slotId, value] of Object.entries(parsed)) {
      const tasks = migrateSlotValue(value).map((t) =>
        t.segments ? t : migrateLegacyTask(t as LegacySlotTask, slotId)
      );
      result[slotId] = mergeLegacyAlarms(tasks, legacyAlarms[slotId], slotId);
    }
    return result;
  } catch {
    return {};
  }
}

export function saveSlotTasks(key: string, tasks: SlotTasksMap) {
  localStorage.setItem(key, JSON.stringify(tasks));
}

function mergeAdjacentTextSegments(segments: TaskSegment[]): TaskSegment[] {
  const result: TaskSegment[] = [];
  for (const seg of segments) {
    if (seg.type === "text" && result.length > 0 && result[result.length - 1].type === "text") {
      const prev = result[result.length - 1] as Extract<TaskSegment, { type: "text" }>;
      result[result.length - 1] = { ...prev, content: prev.content + seg.content };
    } else {
      result.push(seg);
    }
  }
  return result;
}

export function normalizeTaskSegments(segments: TaskSegment[]): TaskSegment[] {
  const withTrailingText = ensureTrailingTextAfterTools(segments);
  return normalizeSegments(mergeAdjacentTextSegments(withTrailingText));
}

/** Inline tools must be followed by a text segment so the user can keep typing. */
function ensureTrailingTextAfterTools(segments: TaskSegment[]): TaskSegment[] {
  const result: TaskSegment[] = [];
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    result.push(seg);
    if (isToolSegment(seg)) {
      const next = segments[i + 1];
      if (!next || next.type !== "text") {
        result.push(createTextSegment(""));
      }
    }
  }
  return result;
}

export function ensureSingleTask(tasks: SlotTask[]): SlotTask[] {
  if (!tasks.length) return [createTask()];

  const mergedSegments: TaskSegment[] = [];
  for (const task of tasks) {
    mergedSegments.push(...task.segments);
  }

  return [{ id: tasks[0].id, checklistStyle: tasks[0].checklistStyle, segments: normalizeTaskSegments(mergedSegments) }];
}

export function applyTextSegmentEdit(
  tasks: SlotTask[],
  taskId: string,
  segmentId: string,
  value: string
): SlotTask[] {
  return ensureSingleTask(
    tasks.map((t) => {
      if (t.id !== taskId) return t;
      return {
        ...t,
        segments: t.segments.map((s) =>
          s.id === segmentId && s.type === "text" ? { ...s, content: value } : s
        ),
      };
    })
  );
}

export function mergeTextSegmentBackward(
  tasks: SlotTask[],
  taskId: string,
  segmentId: string
): { tasks: SlotTask[]; focusSegmentId: string; cursorPos: number } | null {
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return null;
  const idx = task.segments.findIndex((s) => s.id === segmentId);
  if (idx <= 0) return null;
  const prev = task.segments[idx - 1];
  const curr = task.segments[idx];
  if (prev.type !== "text" || curr.type !== "text") return null;

  const cursorPos = prev.content.length;
  const newSegments = [...task.segments];
  newSegments[idx - 1] = { ...prev, content: prev.content + curr.content };
  newSegments.splice(idx, 1);

  return {
    tasks: ensureSingleTask(
      tasks.map((t) => (t.id === taskId ? { ...t, segments: newSegments } : t))
    ),
    focusSegmentId: prev.id,
    cursorPos,
  };
}

export function getSlotTasks(map: SlotTasksMap, slotId: string): SlotTask[] {
  return ensureSingleTask(map[slotId] ?? []);
}

export function countSegmentsByType(
  tasks: SlotTask[] | undefined,
  tool: QuickToolType
): number {
  if (!tasks) return 0;
  return tasks.reduce(
    (n, t) => n + t.segments.filter((s) => s.type === tool).length,
    0
  );
}

export function countTaskAlarms(tasks: SlotTask[] | undefined): number {
  return countSegmentsByType(tasks, "alarm");
}

export function getTaskPlainText(task: SlotTask): string {
  return task.segments
    .filter((s): s is Extract<TaskSegment, { type: "text" }> => s.type === "text")
    .map((s) => s.content)
    .join("");
}

export function updateSegment(
  tasks: SlotTask[],
  taskId: string,
  segmentId: string,
  updater: (segment: TaskSegment) => TaskSegment
): SlotTask[] {
  return tasks.map((t) => {
    if (t.id !== taskId) return t;
    return {
      ...t,
      segments: t.segments.map((s) => (s.id === segmentId ? updater(s) : s)),
    };
  });
}

export function appendAttachedFiles(
  tasks: SlotTask[],
  segmentId: string,
  files: PlannerAttachedFileMeta[]
): SlotTask[] {
  if (!files.length) return tasks;

  if (segmentId) {
    const found = findSegment(tasks, segmentId);
    if (found?.segment.type === "attach-file") {
      return updateSegment(tasks, found.taskId, segmentId, (s) =>
        s.type === "attach-file" ? { ...s, files: [...s.files, ...files] } : s
      );
    }
  }

  for (const task of tasks) {
    const attachSeg = task.segments.find((s) => s.type === "attach-file");
    if (attachSeg) {
      return updateSegment(tasks, task.id, attachSeg.id, (s) =>
        s.type === "attach-file" ? { ...s, files: [...s.files, ...files] } : s
      );
    }
  }

  return tasks;
}

export function collectAttachedFileIds(slotTasks: SlotTasksMap): string[] {
  const ids = new Set<string>();
  for (const tasks of Object.values(slotTasks)) {
    for (const task of tasks) {
      for (const seg of task.segments) {
        if (seg.type !== "attach-file") continue;
        for (const file of seg.files) {
          if (isPlannerAttachedFileMeta(file)) ids.add(file.id);
        }
      }
    }
  }
  return [...ids];
}

export function attachFilesToSlotTasks(
  slotTasks: SlotTasksMap,
  slotId: string,
  segmentId: string,
  files: PlannerAttachedFileMeta[]
): SlotTasksMap | null {
  const tasks = getSlotTasks(slotTasks, slotId);
  const updated = appendAttachedFiles(tasks, segmentId, files);
  if (updated === tasks) return null;
  return { ...slotTasks, [slotId]: ensureSingleTask(updated) };
}

function preserveAttachFilesInTasks(prevTasks: SlotTask[], nextTasks: SlotTask[]): SlotTask[] {
  const prev = ensureSingleTask(prevTasks);
  const next = ensureSingleTask(nextTasks);
  const segments = next[0].segments.map((seg) => {
    if (seg.type !== "attach-file") return seg;
    const prevSeg = prev[0].segments.find((s) => s.id === seg.id);
    if (prevSeg?.type === "attach-file" && prevSeg.files.length > seg.files.length) {
      return { ...seg, files: prevSeg.files };
    }
    return seg;
  });
  return [{ ...next[0], segments }];
}

export function mergeSlotTasksPreservingAttachFiles(
  prevTasks: SlotTask[],
  nextTasks: SlotTask[]
): SlotTask[] {
  return preserveAttachFilesInTasks(prevTasks, nextTasks);
}

export function removeToolSegment(
  tasks: SlotTask[],
  taskId: string,
  segmentId: string
): SlotTask[] {
  return tasks.map((t) => {
    if (t.id !== taskId) return t;
    const segments = t.segments.filter((s) => s.id !== segmentId);
    return { ...t, segments: normalizeSegments(segments) };
  });
}

export function insertToolAtCursor(
  tasks: SlotTask[],
  taskId: string,
  segmentId: string,
  cursorPos: number,
  slotId: string,
  tool: QuickToolType
): { tasks: SlotTask[]; insertedSegmentId: string; trailingTextSegmentId: string | null } | null {
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return null;
  const idx = task.segments.findIndex((s) => s.id === segmentId);
  if (idx === -1) return null;
  const seg = task.segments[idx];
  if (seg.type !== "text") return null;

  const toolSeg = createToolSegment(tool, slotId);
  let trailingTextSegmentId: string | null = null;

  const nextTasks = tasks.map((t) => {
    if (t.id !== taskId) return t;

    const [before, after] = splitHtmlAtPlainOffset(seg.content, cursorPos);
    const parts: TaskSegment[] = [];

    if (plainTextLength(before) > 0) {
      parts.push({ type: "text", id: seg.id, content: before });
    }
    parts.push(toolSeg);

    if (plainTextLength(after) > 0) {
      const afterSeg = createTextSegment(after);
      trailingTextSegmentId = afterSeg.id;
      parts.push(afterSeg);
    } else {
      const trailing = createTextSegment("");
      trailingTextSegmentId = trailing.id;
      parts.push(trailing);
    }

    return {
      ...t,
      segments: normalizeSegments([
        ...t.segments.slice(0, idx),
        ...parts,
        ...t.segments.slice(idx + 1),
      ]),
    };
  });

  return { tasks: nextTasks, insertedSegmentId: toolSeg.id, trailingTextSegmentId };
}

export function applyChecklistFormattingToTask(
  tasks: SlotTask[],
  taskId: string,
  segmentId: string,
  cursorPos: number,
  style: ChecklistStyle,
  selectionEnd?: number
): { tasks: SlotTask[]; cursorPos: number; selectionEnd?: number } | null {
  const task = tasks.find((t) => t.id === taskId);
  const segment = task?.segments.find((s) => s.id === segmentId);
  if (!segment || segment.type !== "text") return null;

  const formatted = applyChecklistFormat(plainTextFromHtml(segment.content), cursorPos, selectionEnd);
  const stillHasChecklist = hasChecklistLines(formatted.text);
  const nextTasks = tasks.map((t) => {
    if (t.id !== taskId) return t;
    return {
      ...t,
      checklistStyle: stillHasChecklist ? style : undefined,
      segments: t.segments.map((s) =>
        s.id === segmentId && s.type === "text"
          ? { ...s, content: formatted.text }
          : s
      ),
    };
  });

  return {
    tasks: ensureSingleTask(nextTasks),
    cursorPos: formatted.cursorPos,
    selectionEnd: formatted.selectionEnd,
  };
}

export function appendToolToTask(
  tasks: SlotTask[],
  taskId: string,
  slotId: string,
  tool: QuickToolType
): { tasks: SlotTask[]; insertedSegmentId: string; trailingTextSegmentId: string } {
  const toolSeg = createToolSegment(tool, slotId);
  const trailing = createTextSegment("");
  return {
    tasks: tasks.map((t) =>
      t.id === taskId
        ? { ...t, segments: [...t.segments, toolSeg, trailing] }
        : t
    ),
    insertedSegmentId: toolSeg.id,
    trailingTextSegmentId: trailing.id,
  };
}

export function moveToolSegment(
  tasks: SlotTask[],
  taskId: string,
  toolId: string,
  direction: "left" | "right"
): SlotTask[] {
  return tasks.map((t) => {
    if (t.id !== taskId) return t;
    const idx = t.segments.findIndex((s) => s.id === toolId);
    if (idx === -1 || t.segments[idx].type === "text") return t;
    const swapIdx = direction === "left" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= t.segments.length) return t;
    const next = [...t.segments];
    [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
    return { ...t, segments: next };
  });
}

export function addTaskToSlot(tasks: SlotTask[]): SlotTask[] {
  return [...tasks, createTask()];
}

export function getFocusedTask(
  tasks: SlotTask[],
  taskId: string | null
): SlotTask | undefined {
  if (!taskId) return undefined;
  return tasks.find((t) => t.id === taskId);
}

export function findSegment(
  tasks: SlotTask[],
  segmentId: string | null
): { task: SlotTask; segment: TaskSegment; taskId: string } | undefined {
  if (!segmentId) return undefined;
  for (const task of tasks) {
    const segment = task.segments.find((s) => s.id === segmentId);
    if (segment) return { task, segment, taskId: task.id };
  }
  return undefined;
}

export function locateSegment(
  map: SlotTasksMap,
  segmentId: string
): { slotId: string; taskId: string; segment: TaskSegment } | null {
  for (const [slotId, tasks] of Object.entries(map)) {
    const found = findSegment(tasks, segmentId);
    if (found) return { slotId, taskId: found.taskId, segment: found.segment };
  }
  return null;
}

// Backward-compatible names
export const insertAlarmAtCursor = (
  tasks: SlotTask[],
  taskId: string,
  segmentId: string,
  cursorPos: number,
  slotId: string
) => insertToolAtCursor(tasks, taskId, segmentId, cursorPos, slotId, "alarm")?.tasks ?? tasks;

export const moveAlarmSegment = moveToolSegment;
export const removeAlarmSegment = removeToolSegment;

/** Move an inline tool (alarm, etc.) to a cursor position inside a text segment. */
export function moveToolToTextPosition(
  tasks: SlotTask[],
  taskId: string,
  toolSegmentId: string,
  targetTextSegmentId: string,
  cursorPos: number
): SlotTask[] {
  return ensureSingleTask(
    tasks.map((t) => {
      if (t.id !== taskId) return t;

      const toolIdx = t.segments.findIndex((s) => s.id === toolSegmentId);
      if (toolIdx === -1) return t;

      const toolSeg = t.segments[toolIdx];
      if (toolSeg.type === "text") return t;

      const withoutTool = t.segments.filter((s) => s.id !== toolSegmentId);
      const targetIdx = withoutTool.findIndex((s) => s.id === targetTextSegmentId);
      if (targetIdx === -1) return t;

      const targetSeg = withoutTool[targetIdx];
      if (targetSeg.type !== "text") return t;

      const clampedPos = Math.max(0, Math.min(cursorPos, plainTextLength(targetSeg.content)));
      const [before, after] = splitHtmlAtPlainOffset(targetSeg.content, clampedPos);

      const inserted: TaskSegment[] = [];
      if (plainTextLength(before) > 0) {
        inserted.push({ ...targetSeg, content: before });
      }
      inserted.push(toolSeg);
      if (plainTextLength(after) > 0) {
        inserted.push(createTextSegment(after));
      } else {
        inserted.push(createTextSegment(""));
      }

      const nextSegments = [
        ...withoutTool.slice(0, targetIdx),
        ...inserted,
        ...withoutTool.slice(targetIdx + 1),
      ];

      return { ...t, segments: normalizeTaskSegments(nextSegments) };
    })
  );
}

export function moveToolToGlobalPlainOffset(
  tasks: SlotTask[],
  taskId: string,
  toolSegmentId: string,
  globalOffset: number
): SlotTask[] {
  return ensureSingleTask(
    tasks.map((t) => {
      if (t.id !== taskId) return t;

      const toolIdx = t.segments.findIndex((s) => s.id === toolSegmentId);
      if (toolIdx === -1) return t;

      const toolSeg = t.segments[toolIdx];
      if (toolSeg.type === "text") return t;

      const withoutTool = t.segments.filter((s) => s.id !== toolSegmentId);
      let fullPlain = "";
      for (const seg of withoutTool) {
        if (seg.type === "text") {
          fullPlain += plainTextFromHtml(seg.content);
        }
      }

      const clamped = Math.max(0, Math.min(globalOffset, fullPlain.length));
      const before = fullPlain.slice(0, clamped);
      const after = fullPlain.slice(clamped);

      const inserted: TaskSegment[] = [];
      if (before.length > 0) inserted.push(createTextSegment(before));
      inserted.push(toolSeg);
      if (after.length > 0) inserted.push(createTextSegment(after));
      else inserted.push(createTextSegment(""));

      return { ...t, segments: normalizeTaskSegments(inserted) };
    })
  );
}

export const moveAlarmToTextPosition = moveToolToTextPosition;

export function updateAlarmSegmentTime(
  tasks: SlotTask[],
  taskId: string,
  segmentId: string,
  time: string
): SlotTask[] {
  return updateSegment(tasks, taskId, segmentId, (s) =>
    s.type === "alarm" ? { ...s, time } : s
  );
}

export function updateAlarmSegmentEnabled(
  tasks: SlotTask[],
  taskId: string,
  segmentId: string,
  enabled: boolean
): SlotTask[] {
  return updateSegment(tasks, taskId, segmentId, (s) =>
    s.type === "alarm" ? { ...s, enabled } : s
  );
}

export function isAlarmEnabled(segment: Extract<TaskSegment, { type: "alarm" }>): boolean {
  return segment.enabled !== false;
}
