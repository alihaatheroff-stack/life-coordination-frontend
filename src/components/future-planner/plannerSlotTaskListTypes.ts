import type { ChangeEvent, DragEvent, FocusEvent } from "react";
import type { SlotTask } from "@/lib/plannerSlotTasks";
import type { SegmentRuntime, RecordingKind } from "@/lib/plannerSegmentRuntime";
import type { PlannerActiveEditor } from "@/lib/plannerEditorCommands";

export type SegmentFocus = {
  taskId: string;
  segmentId: string;
  cursorPos: number;
  selectionEnd?: number;
};

export interface PlannerSlotTaskListProps {
  tasks: SlotTask[];
  focusedTaskId: string | null;
  focusedSegmentId: string | null;
  focusedCursorPos?: number;
  isSlotFocused: boolean;
  segmentRuntime: Record<string, SegmentRuntime>;
  recordingSegmentId: string | null;
  recordingKind: RecordingKind | null;
  onTasksChange: (tasks: SlotTask[]) => void;
  onFocusSegment: (focus: SegmentFocus) => void;
  onFocusToolSegment: (taskId: string, segmentId: string) => void;
  onRemoveTool: (taskId: string, segmentId: string) => void;
  onStopwatchToggle: (taskId: string, segmentId: string) => void;
  onStopwatchReset: (taskId: string, segmentId: string) => void;
  onCountdownToggle: (taskId: string, segmentId: string) => void;
  onCountdownReset: (taskId: string, segmentId: string) => void;
  onStartVoiceNote: (taskId: string, segmentId: string) => void;
  onStopVoiceNote: () => void;
  onPickVideo: (taskId: string, segmentId: string) => void;
  onStopVideoNote: () => void;
  onPickFiles: (taskId: string, segmentId: string) => void;
  onPreviewAttachedFile: (fileId: string) => void;
  fontSizePx: number;
  onActiveEditorChange?: (editor: PlannerActiveEditor | null) => void;
}

export type SegmentChipDragProps = {
  draggingToolId: string | null;
  dropTarget: { segmentId: string; pos: number } | null;
  onToolPointerDragStart: (toolId: string) => void;
  onToolPointerDragMove: (clientX: number, clientY: number) => void;
  onToolPointerDragEnd: (toolId: string, clientX: number, clientY: number) => void;
  onToolPointerDragCancel: () => void;
  onTextDragOver: (segmentId: string, pos: number) => void;
  onToolDropOnText: (toolId: string, textSegmentId: string, cursorPos: number) => void;
  isToolDragActive: (e: DragEvent) => boolean;
};

export type SegmentChipTextHandlers = {
  onTextChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onTextValueChange: (value: string) => void;
  onTextFocus: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onTextSelect?: (cursorPos: number, selectionEnd?: number) => void;
  onTextClick: (e: { currentTarget: HTMLInputElement | HTMLTextAreaElement }) => void;
  onTextKeyUp: (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onTextKeyDown: (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};
