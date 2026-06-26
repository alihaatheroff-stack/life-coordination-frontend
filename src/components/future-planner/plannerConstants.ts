import type { ElementType } from "react";
import {
  AlarmClock,
  Timer,
  Hourglass,
  Mic,
  Video,
  Paperclip,
} from "lucide-react";

export const PLANNER_ACCENT = "#3F3697";

export type QuickToolId =
  | "alarm"
  | "stopwatch"
  | "countdown"
  | "voice-note"
  | "video-note"
  | "attach-file";

export const INLINE_TOOLS: QuickToolId[] = [
  "alarm",
  "stopwatch",
  "countdown",
  "voice-note",
  "video-note",
  "attach-file",
];

export const QUICK_TOOLS: {
  id: QuickToolId;
  icon: ElementType;
  label: string;
  iconColor: string;
}[] = [
  { id: "alarm", icon: AlarmClock, label: "Alarm", iconColor: "#22c55e" },
  { id: "stopwatch", icon: Timer, label: "Stopwatch", iconColor: "#8b5cf6" },
  { id: "countdown", icon: Hourglass, label: "Countdown", iconColor: "#f97316" },
  { id: "voice-note", icon: Mic, label: "Voice note", iconColor: "#171717" },
  { id: "video-note", icon: Video, label: "Video note", iconColor: "#171717" },
  { id: "attach-file", icon: Paperclip, label: "Attach file", iconColor: "#171717" },
];

export function formatRecordingDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}
