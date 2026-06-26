import type { CSSProperties } from "react";
import type { QuickToolType } from "@/constants/futurePlanner";
import type { SlotTask, TaskSegment } from "@/lib/plannerSlotTasks";
import { slotTextMetrics } from "@/components/future-planner/SlotTextExpandWrapper";

export const TEXT_AREA_CLASS =
  "block w-full min-w-0 resize-none overflow-hidden border-0 border-transparent bg-transparent p-0 shadow-none outline-none [overflow-wrap:anywhere] [word-break:break-word] placeholder:text-muted-foreground/40 focus:ring-0 focus-visible:ring-0";

export const INLINE_TEXT_AREA_CLASS =
  "inline-block align-top resize-none overflow-hidden border-0 border-transparent bg-transparent p-0 shadow-none outline-none [overflow-wrap:anywhere] [word-break:break-word] placeholder:text-muted-foreground/40 focus:ring-0 focus-visible:ring-0";

export const SEGMENT_CHIP_CLASS =
  "inline-flex shrink-0 items-center gap-0.5 align-middle rounded-full border px-1 py-0.5";

export function slotTextAreaStyle(fontSizePx: number): CSSProperties {
  const { lineHeight } = slotTextMetrics(fontSizePx);
  return {
    width: "100%",
    fontSize: fontSizePx,
    lineHeight: `${lineHeight}px`,
    minHeight: lineHeight,
    appearance: "none",
    WebkitAppearance: "none",
  };
}

export function fmtTimer(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

export function captureSelection(el: HTMLInputElement | HTMLTextAreaElement | null): {
  start: number;
  end: number;
} {
  if (!el) return { start: 0, end: 0 };
  const start = el.selectionStart ?? 0;
  const end = el.selectionEnd ?? start;
  return { start, end };
}

export function autoResizeTextarea(el: HTMLTextAreaElement | null) {
  if (!el) return;
  el.style.height = "0px";
  el.style.height = `${el.scrollHeight}px`;
}

export function shouldWrapTextFullWidth(
  segmentIndex: number,
  segments: TaskSegment[],
  content: string
): boolean {
  if (content.includes("\n")) return true;
  const prev = segmentIndex > 0 ? segments[segmentIndex - 1] : null;
  if (prev && prev.type !== "text") {
    return false;
  }
  if (content.length > 40) return true;
  return false;
}

export function countInlineTools(tasks: SlotTask[] | undefined, tool: QuickToolType): number {
  if (!tasks) return 0;
  return tasks.reduce((n, t) => n + t.segments.filter((s) => s.type === tool).length, 0);
}
