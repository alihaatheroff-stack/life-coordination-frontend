import type { QuickToolType } from "@/constants/futurePlanner";

export interface SlotToolsData {
  stopwatch?: { elapsedSecs: number };
  countdown?: { totalSecs: number; leftSecs: number };
  voiceNote?: { label: string };
  videoNote?: { fileName: string };
  attachFiles?: { name: string; size: number }[];
}

export type SlotToolsMap = Record<string, SlotToolsData>;

export function slotToolsStorageKey(persistKey: string) {
  return `${persistKey}:tools`;
}

export function loadSlotTools(key: string): SlotToolsMap {
  try {
    const raw = localStorage.getItem(key);
    const parsed: SlotToolsMap = raw ? JSON.parse(raw) : {};
    const cleaned: SlotToolsMap = {};
    for (const [slotId, data] of Object.entries(parsed)) {
      const { alarms: _a, alarm: _b, ...rest } = data as SlotToolsData & {
        alarms?: unknown;
        alarm?: unknown;
      };
      if (Object.keys(rest).length) cleaned[slotId] = rest;
    }
    return cleaned;
  } catch {
    return {};
  }
}

export function saveSlotTools(key: string, tools: SlotToolsMap) {
  localStorage.setItem(key, JSON.stringify(tools));
}

export function hasAnyTool(data: SlotToolsData | undefined): boolean {
  if (!data) return false;
  return Boolean(
    data.stopwatch ||
      data.countdown ||
      data.voiceNote ||
      data.videoNote ||
      (data.attachFiles && data.attachFiles.length > 0)
  );
}

export function slotHasTool(data: SlotToolsData | undefined, tool: QuickToolType): boolean {
  if (!data) return false;
  switch (tool) {
    case "alarm":
      return false;
    case "stopwatch":
      return Boolean(data.stopwatch);
    case "countdown":
      return Boolean(data.countdown);
    case "voice-note":
      return Boolean(data.voiceNote);
    case "video-note":
      return Boolean(data.videoNote);
    case "attach-file":
      return Boolean(data.attachFiles?.length);
    default:
      return false;
  }
}

export function defaultAlarmFromSlotId(slotId: string): string {
  const match = slotId.match(/(?:hour|day-hour)-(\d+)/);
  if (!match) return "08:00";
  return `${String(Number(match[1])).padStart(2, "0")}:00`;
}

export function createDefaultTool(
  tool: QuickToolType,
  slotId: string
): Partial<SlotToolsData> {
  switch (tool) {
    case "alarm":
      return {};
    case "stopwatch":
      return { stopwatch: { elapsedSecs: 0 } };
    case "countdown":
      return { countdown: { totalSecs: 300, leftSecs: 300 } };
    case "voice-note":
      return { voiceNote: { label: "" } };
    case "video-note":
      return { videoNote: { fileName: "" } };
    case "attach-file":
      return { attachFiles: [] };
    default:
      return {};
  }
}

export function getAttachedTools(
  data: SlotToolsData | undefined,
  options?: { hasTaskAlarms?: boolean }
): QuickToolType[] {
  if (!data && !options?.hasTaskAlarms) return [];
  const tools: QuickToolType[] = [];
  if (options?.hasTaskAlarms) tools.push("alarm");
  if (data?.stopwatch) tools.push("stopwatch");
  if (data?.countdown) tools.push("countdown");
  if (data?.voiceNote) tools.push("voice-note");
  if (data?.videoNote) tools.push("video-note");
  if (data?.attachFiles) tools.push("attach-file");
  return tools;
}

export function removeTool(data: SlotToolsData, tool: QuickToolType): SlotToolsData {
  const next = { ...data };
  switch (tool) {
    case "alarm":
      break;
    case "stopwatch":
      delete next.stopwatch;
      break;
    case "countdown":
      delete next.countdown;
      break;
    case "voice-note":
      delete next.voiceNote;
      break;
    case "video-note":
      delete next.videoNote;
      break;
    case "attach-file":
      delete next.attachFiles;
      break;
  }
  return next;
}
