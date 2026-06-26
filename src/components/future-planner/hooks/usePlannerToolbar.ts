import { useState, useRef, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  applyPlannerFontFamily,
  applyPlannerFontSize,
  applyPlannerStylePreset,
  findInPlannerEditor,
  insertPlannerChecklist,
  insertPlannerImage,
  readPlannerToolbarFormats,
  runPlannerEditorCommand,
  saveEditorSelection,
  type PlannerActiveEditor,
  type SavedEditorSelection,
} from "@/lib/plannerEditorCommands";
import { captureFlowEditorSelection } from "@/lib/plannerTextCaret";
import { plainTextLength } from "@/lib/plannerRichText";
import {
  type SlotTasksMap,
  getSlotTasks,
  applyChecklistFormattingToTask,
  type ChecklistStyle,
} from "@/lib/plannerSlotTasks";
import { loadSlotFontSize, SLOT_FONT_SIZE_KEY } from "@/components/future-planner/SlotFontSizeToggle";
import type { SegmentFocus } from "@/components/future-planner/PlannerSlotTaskList";

type UsePlannerToolbarOptions = {
  slotTasks: SlotTasksMap;
  focusedSlotId: string | null;
  focusedTaskId: string | null;
  focusedSegmentId: string | null;
  segmentFocusRef: React.MutableRefObject<SegmentFocus | null>;
  focusedSlotIdRef?: React.MutableRefObject<string | null>;
  updateSlotTasks: (id: string, tasks: ReturnType<typeof getSlotTasks>) => void;
  setFocusedTaskId: (id: string | null) => void;
  setFocusedSegmentId: (id: string | null) => void;
};

export function usePlannerToolbar({
  slotTasks,
  focusedSlotId,
  focusedTaskId,
  focusedSegmentId,
  segmentFocusRef,
  focusedSlotIdRef,
  updateSlotTasks,
  setFocusedTaskId,
  setFocusedSegmentId,
}: UsePlannerToolbarOptions) {
  const { toast } = useToast();
  const [zoom, setZoom] = useState("100");
  const [fontFamily, setFontFamily] = useState("Inter");
  const [stylePreset, setStylePreset] = useState("normal");
  const [slotFontSize, setSlotFontSize] = useState(loadSlotFontSize);

  const activeEditorRef = useRef<PlannerActiveEditor | null>(null);
  const savedSelectionRef = useRef<SavedEditorSelection>(null);
  const toolbarFormatsRef = useRef({
    fontFamily: "Inter",
    stylePreset: "normal",
    fontSizePx: loadSlotFontSize(),
  });

  const syncToolbarFromEditorSelection = useCallback(() => {
    const formats = readPlannerToolbarFormats(activeEditorRef.current, slotFontSize);
    if (!formats) return;

    const prev = toolbarFormatsRef.current;
    if (formats.fontFamily !== prev.fontFamily) {
      prev.fontFamily = formats.fontFamily;
      setFontFamily(formats.fontFamily);
    }
    if (formats.stylePreset !== prev.stylePreset) {
      prev.stylePreset = formats.stylePreset;
      setStylePreset(formats.stylePreset);
    }
    if (formats.fontSizePx !== prev.fontSizePx) {
      prev.fontSizePx = formats.fontSizePx;
      setSlotFontSize(formats.fontSizePx);
    }
  }, [slotFontSize]);

  useEffect(() => {
    const onSelectionChange = () => syncToolbarFromEditorSelection();
    document.addEventListener("selectionchange", onSelectionChange);
    return () => document.removeEventListener("selectionchange", onSelectionChange);
  }, [syncToolbarFromEditorSelection]);

  const captureActiveTextSelection = useCallback(() => {
    const editor = activeEditorRef.current;
    const slotId =
      focusedSlotIdRef?.current ??
      focusedSlotId ??
      editor?.slotId ??
      null;

    if (editor?.kind === "rich") {
      const slotsToTry = slotId
        ? [[slotId, getSlotTasks(slotTasks, slotId)] as const]
        : Object.entries(slotTasks).map(
            ([id, tasks]) => [id, getSlotTasks(slotTasks, id)] as const
          );

      for (const [candidateSlotId, tasks] of slotsToTry) {
        const task = tasks[0];
        if (!task) continue;
        const captured = captureFlowEditorSelection(editor.element, task.segments);
        if (!captured) continue;
        segmentFocusRef.current = {
          taskId: task.id,
          segmentId: captured.segmentId,
          cursorPos: captured.cursorPos,
        };
        setFocusedTaskId(task.id);
        setFocusedSegmentId(captured.segmentId);
        if (focusedSlotIdRef) focusedSlotIdRef.current = candidateSlotId;
        return;
      }
      return;
    }

    const focus = segmentFocusRef.current;
    const activeEl = document.activeElement;
    const plainEl =
      editor?.kind === "plain"
        ? editor.element
        : activeEl instanceof HTMLInputElement || activeEl instanceof HTMLTextAreaElement
          ? activeEl
          : null;
    if (!plainEl) return;

    const taskId =
      focus?.taskId ?? focusedTaskId ?? getSlotTasks(slotTasks, slotId ?? "")[0]?.id;
    const segmentId =
      focus?.segmentId ??
      focusedSegmentId ??
      getSlotTasks(slotTasks, slotId ?? "")[0]?.segments.find((s) => s.type === "text")?.id;
    if (!taskId || !segmentId) return;

    const start = plainEl.selectionStart ?? 0;
    const end = plainEl.selectionEnd ?? start;
    const contentOffset = plainEl.dataset.contentOffset;

    if (contentOffset !== undefined) {
      const base = Number(contentOffset);
      segmentFocusRef.current = {
        taskId,
        segmentId,
        cursorPos: base + start,
        selectionEnd: end !== start ? base + end : focus?.selectionEnd,
      };
      return;
    }

    segmentFocusRef.current = {
      taskId,
      segmentId,
      cursorPos: start,
      selectionEnd: end !== start ? end : focus?.selectionEnd,
    };
    setFocusedTaskId(taskId);
    setFocusedSegmentId(segmentId);
  }, [
    focusedSegmentId,
    focusedSlotId,
    focusedSlotIdRef,
    focusedTaskId,
    segmentFocusRef,
    setFocusedSegmentId,
    setFocusedTaskId,
    slotTasks,
  ]);

  const applyChecklistFormatting = useCallback(
    (style: ChecklistStyle) => {
      if (insertPlannerChecklist(activeEditorRef.current, style)) {
        return;
      }

      captureActiveTextSelection();
      if (!focusedSlotId) return;

      const tasks = getSlotTasks(slotTasks, focusedSlotId);
      const focus = segmentFocusRef.current;
      const taskId = focus?.taskId ?? focusedTaskId ?? tasks[0]?.id;
      if (!taskId) return;

      const textSegment =
        (focus?.segmentId
          ? tasks.flatMap((t) => t.segments).find((s) => s.id === focus.segmentId)
          : null) ??
        tasks[0]?.segments.find((s) => s.type === "text");

      if (!textSegment || textSegment.type !== "text") return;

      const cursorPos = focus?.cursorPos ?? plainTextLength(textSegment.content);
      const result = applyChecklistFormattingToTask(
        tasks,
        taskId,
        textSegment.id,
        cursorPos,
        style,
        focus?.selectionEnd
      );
      if (!result) return;

      updateSlotTasks(focusedSlotId, result.tasks);
      setFocusedTaskId(taskId);
      setFocusedSegmentId(textSegment.id);
      segmentFocusRef.current = {
        taskId,
        segmentId: textSegment.id,
        cursorPos: result.cursorPos,
        selectionEnd: result.selectionEnd,
      };
    },
    [
      captureActiveTextSelection,
      focusedSlotId,
      focusedTaskId,
      segmentFocusRef,
      setFocusedSegmentId,
      setFocusedTaskId,
      slotTasks,
      updateSlotTasks,
    ]
  );

  const handleFocusSegment = useCallback(
    (focus: SegmentFocus) => {
      segmentFocusRef.current = focus;
      setFocusedTaskId(focus.taskId);
      setFocusedSegmentId(focus.segmentId);
      syncToolbarFromEditorSelection();
    },
    [segmentFocusRef, setFocusedSegmentId, setFocusedTaskId, syncToolbarFromEditorSelection]
  );

  const runCmd = useCallback(
    (cmd: string, val?: string) => {
      if (!runPlannerEditorCommand(activeEditorRef.current, cmd, val)) {
        toast({
          title: "Click a time slot first",
          description: "Place your cursor in a slot before using formatting tools.",
        });
      }
    },
    [toast]
  );

  const handleSearch = useCallback(() => {
    const query = prompt("Find in document");
    if (!query?.trim()) return;
    if (!findInPlannerEditor(activeEditorRef.current, query.trim())) {
      toast({ title: "Not found", description: `No match for "${query.trim()}".` });
    }
  }, [toast]);

  const handleFontSizeChange = useCallback((next: number) => {
    const applied = applyPlannerFontSize(
      activeEditorRef.current,
      next,
      savedSelectionRef.current
    );
    savedSelectionRef.current = null;
    if (applied === "selection") return;

    setSlotFontSize(next);
    try {
      localStorage.setItem(SLOT_FONT_SIZE_KEY, String(next));
    } catch {
      /* ignore */
    }
  }, []);

  const handleStylePresetChange = useCallback((preset: string) => {
    setStylePreset(preset);
    applyPlannerStylePreset(activeEditorRef.current, preset, savedSelectionRef.current);
    savedSelectionRef.current = null;
  }, []);

  const handleFontFamilyChange = useCallback(
    (family: string) => {
      const result = applyPlannerFontFamily(
        activeEditorRef.current,
        family,
        savedSelectionRef.current
      );
      savedSelectionRef.current = null;
      if (!result) {
        toast({
          title: "Click a time slot first",
          description: "Place your cursor in a slot before changing the font.",
        });
        return;
      }
      toolbarFormatsRef.current.fontFamily = family as typeof toolbarFormatsRef.current.fontFamily;
      setFontFamily(family);
      requestAnimationFrame(() => syncToolbarFromEditorSelection());
    },
    [syncToolbarFromEditorSelection, toast]
  );

  const captureToolbarSelection = useCallback(() => {
    savedSelectionRef.current = saveEditorSelection(activeEditorRef.current);
  }, []);

  const handleInsertImage = useCallback(() => {
    const url = prompt("Image URL");
    if (url) insertPlannerImage(activeEditorRef.current, url);
  }, []);

  const handleInsertLink = useCallback(() => {
    const url = prompt("Enter URL");
    if (url) runCmd("createLink", url);
  }, [runCmd]);

  const handleActiveEditorChange = useCallback(
    (editor: PlannerActiveEditor | null) => {
      activeEditorRef.current = editor;
      syncToolbarFromEditorSelection();
    },
    [syncToolbarFromEditorSelection]
  );

  return {
    zoom,
    setZoom,
    fontFamily,
    stylePreset,
    slotFontSize,
    activeEditorRef,
    syncToolbarFromEditorSelection,
    captureActiveTextSelection,
    applyChecklistFormatting,
    handleFocusSegment,
    runCmd,
    handleSearch,
    handleFontSizeChange,
    handleStylePresetChange,
    handleFontFamilyChange,
    captureToolbarSelection,
    handleInsertImage,
    handleInsertLink,
    handleActiveEditorChange,
  };
}
