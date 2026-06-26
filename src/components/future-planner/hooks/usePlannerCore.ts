import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { format } from "date-fns";
import type { TimeScale } from "@/constants/futurePlanner";
import {
  generateSlots,
  storageKey,
} from "@/lib/futurePlannerSlots";
import type { PlannerConfig } from "@/components/planner/plannerConfig";
import { loadAllPreciseMoments } from "@/lib/preciseMoments";
import type { PreciseMomentData } from "@/components/future-planner/PreciseMomentDialog";
import type { SegmentRuntime } from "@/lib/plannerSegmentRuntime";
import {
  type SlotTasksMap,
  type SlotTask,
  loadSlotTasks,
  saveSlotTasks,
  getSlotTasks,
  insertToolAtCursor,
  appendToolToTask,
  removeToolSegment,
  updateSegment,
  findSegment,
  locateSegment,
  ensureSingleTask,
  mergeSlotTasksPreservingAttachFiles,
  collectAttachedFileIds,
  attachFilesToSlotTasks,
} from "@/lib/plannerSlotTasks";
import { slotToolsStorageKey } from "@/lib/plannerSlotTools";
import { useSlotFileInputs } from "@/components/future-planner/PlannerSlotTools";
import { usePlannerAlarmWatcher } from "@/hooks/usePlannerAlarmWatcher";
import type { SegmentFocus } from "@/components/future-planner/PlannerSlotTaskList";
import {
  INLINE_TOOLS,
  type QuickToolId,
} from "@/components/future-planner/plannerConstants";
import type { PendingSegmentTarget, RecordingKind } from "@/lib/plannerSegmentRuntime";
import { requestPlannerMediaStream } from "@/lib/plannerMediaCapture";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import {
  PLANNER_ATTACHED_FILE_MAX_BYTES,
  createPlannerAttachedFileMeta,
  deletePlannerAttachedFiles,
  isPlannerAttachedFileMeta,
  preloadPlannerAttachedFiles,
  storePlannerAttachedFileBlob,
  type PlannerAttachedFileMeta,
} from "@/lib/plannerAttachedFiles";

function saveSlotValues(key: string, values: SlotTasksMap) {
  saveSlotTasks(key, values);
}

type BeginMediaCapture = (
  kind: RecordingKind,
  slotId: string,
  taskId: string,
  segmentId: string,
  streamPromise?: Promise<MediaStream>
) => void;

type UsePlannerCoreOptions = {
  config: PlannerConfig;
  beginMediaCapture: BeginMediaCapture;
  resetRecordingState: () => void;
  onCaptureSegmentFocus?: () => void;
};

export function usePlannerCore({
  config,
  beginMediaCapture,
  resetRecordingState,
  onCaptureSegmentFocus,
}: UsePlannerCoreOptions) {
  const { userId } = useAuth();
  const { toast } = useToast();

  const [title, setTitle] = useState("");
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [timeScale, setTimeScale] = useState<TimeScale>(config.defaultTimeScale);
  const [reverseOrder, setReverseOrder] = useState(false);
  const [slotTasks, setSlotTasks] = useState<SlotTasksMap>({});
  const [activeQuickTool, setActiveQuickTool] = useState<QuickToolId | null>(null);
  const [focusedSlotId, setFocusedSlotId] = useState<string | null>(null);
  const [focusedTaskId, setFocusedTaskId] = useState<string | null>(null);
  const [focusedSegmentId, setFocusedSegmentId] = useState<string | null>(null);
  const segmentFocusRef = useRef<SegmentFocus | null>(null);
  const focusedSlotIdRef = useRef<string | null>(null);
  const slotTasksRef = useRef<SlotTasksMap>({});
  const focusedTaskIdRef = useRef<string | null>(null);
  const [segmentRuntime, setSegmentRuntime] = useState<Record<string, SegmentRuntime>>({});
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [preciseMomentOpen, setPreciseMomentOpen] = useState(false);
  const [precisePickedMoment, setPrecisePickedMoment] = useState(() => new Date());
  const [dialogCapturedAt, setDialogCapturedAt] = useState("");
  const [savedPreciseMoments, setSavedPreciseMoments] = useState<PreciseMomentData[]>([]);
  const [previewFile, setPreviewFile] = useState<{
    id: string;
    fallbackMeta?: PlannerAttachedFileMeta;
  } | null>(null);

  const { fileRef, pendingSegmentRef } = useSlotFileInputs();

  const queueFilePicker = useCallback((target: PendingSegmentTarget) => {
    pendingSegmentRef.current = target;
    window.setTimeout(() => fileRef.current?.click(), 50);
  }, [fileRef, pendingSegmentRef]);

  slotTasksRef.current = slotTasks;
  focusedTaskIdRef.current = focusedTaskId;

  const handleSetFocusedSlotId = useCallback((id: string | null) => {
    focusedSlotIdRef.current = id;
    setFocusedSlotId(id);
  }, []);

  const slots = useMemo(
    () =>
      generateSlots(timeScale, selectedDate, {
        useWakingDaySlots: config.slots.useWakingDaySlots,
        use12Hour: true,
      }),
    [timeScale, selectedDate, config.slots.useWakingDaySlots]
  );

  const displaySlots = useMemo(
    () => (reverseOrder ? [...slots].reverse() : slots),
    [slots, reverseOrder]
  );

  const persistKey = storageKey(selectedDate, timeScale, config.storagePrefix, userId);
  const toolsPersistKey = slotToolsStorageKey(persistKey);

  useEffect(() => {
    const loaded = loadSlotTasks(persistKey, toolsPersistKey);
    const normalized: SlotTasksMap = {};
    for (const [id, tasks] of Object.entries(loaded)) {
      normalized[id] = ensureSingleTask(tasks);
    }
    setSlotTasks(normalized);
    void preloadPlannerAttachedFiles(collectAttachedFileIds(normalized));
    setSegmentRuntime({});
    resetRecordingState();
    setFocusedSlotId(null);
    focusedSlotIdRef.current = null;
    setFocusedTaskId(null);
    setFocusedSegmentId(null);
    segmentFocusRef.current = null;
    setActiveQuickTool(null);
  }, [persistKey, resetRecordingState, toolsPersistKey]);

  const updateSlotTasks = useCallback(
    (id: string, tasks: SlotTask[]) => {
      setSlotTasks((prev) => {
        const prevSlot = getSlotTasks(prev, id);
        const single = ensureSingleTask(mergeSlotTasksPreservingAttachFiles(prevSlot, tasks));
        const next = { ...prev, [id]: single };
        saveSlotValues(persistKey, next);
        return next;
      });
    },
    [persistKey]
  );

  const patchSegmentRuntime = useCallback((segmentId: string, patch: Partial<SegmentRuntime>) => {
    setSegmentRuntime((prev) => ({
      ...prev,
      [segmentId]: { ...prev[segmentId], ...patch },
    }));
  }, []);

  useEffect(() => {
    setSavedPreciseMoments(loadAllPreciseMoments());
  }, []);

  const refreshPreciseMoments = useCallback(() => {
    setSavedPreciseMoments(loadAllPreciseMoments());
  }, []);

  useEffect(() => {
    const id = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  usePlannerAlarmWatcher(slotTasks, currentTime, selectedDate);

  useEffect(() => {
    const id = setInterval(() => {
      setSegmentRuntime((prev) => {
        const hasRunning = Object.values(prev).some(
          (r) => r.stopwatchRunning || r.countdownRunning
        );
        if (!hasRunning) return prev;

        const next: Record<string, SegmentRuntime> = { ...prev };
        let changed = false;

        for (const [segmentId, runtime] of Object.entries(prev)) {
          if (runtime.stopwatchRunning) {
            changed = true;
            next[segmentId] = {
              ...runtime,
              stopwatchElapsed: (runtime.stopwatchElapsed ?? 0) + 1,
            };
          }
          if (runtime.countdownRunning) {
            const left = (runtime.countdownLeft ?? 0) - 1;
            changed = true;
            if (left <= 0) {
              next[segmentId] = { ...runtime, countdownLeft: 0, countdownRunning: false };
              const loc = locateSegment(slotTasks, segmentId);
              if (loc && loc.segment.type === "countdown") {
                setSlotTasks((map) => {
                  const tasks = getSlotTasks(map, loc.slotId);
                  const updated = updateSegment(tasks, loc.taskId, segmentId, (s) =>
                    s.type === "countdown" ? { ...s, leftSecs: 0 } : s
                  );
                  const nextMap = { ...map, [loc.slotId]: updated };
                  saveSlotValues(persistKey, nextMap);
                  return nextMap;
                });
              }
            } else {
              next[segmentId] = { ...runtime, countdownLeft: left };
            }
          }
        }

        return changed ? next : prev;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [persistKey, slotTasks]);

  const handleRemoveTool = useCallback(
    (slotId: string, taskId: string, segmentId: string) => {
      const tasks = getSlotTasks(slotTasks, slotId);
      const found = findSegment(tasks, segmentId);
      if (found?.segment.type === "attach-file") {
        const fileIds = found.segment.files
          .filter(isPlannerAttachedFileMeta)
          .map((file) => file.id);
        void deletePlannerAttachedFiles(fileIds);
      }
      updateSlotTasks(slotId, removeToolSegment(tasks, taskId, segmentId));
      if (focusedSegmentId === segmentId) {
        setFocusedSegmentId(null);
      }
    },
    [focusedSegmentId, slotTasks, updateSlotTasks]
  );

  const toggleStopwatch = useCallback(
    (slotId: string, taskId: string, segmentId: string) => {
      const tasks = getSlotTasks(slotTasks, slotId);
      const found = findSegment(tasks, segmentId);
      if (found?.segment.type !== "stopwatch") return;
      const runtime = segmentRuntime[segmentId] ?? {};
      const running = !runtime.stopwatchRunning;

      if (running) {
        patchSegmentRuntime(segmentId, {
          stopwatchElapsed: runtime.stopwatchElapsed ?? found.segment.elapsedSecs,
          stopwatchRunning: true,
        });
        return;
      }

      const elapsed = runtime.stopwatchElapsed ?? found.segment.elapsedSecs;
      updateSlotTasks(
        slotId,
        updateSegment(tasks, taskId, segmentId, (s) =>
          s.type === "stopwatch" ? { ...s, elapsedSecs: elapsed } : s
        )
      );
      patchSegmentRuntime(segmentId, { stopwatchElapsed: elapsed, stopwatchRunning: false });
    },
    [patchSegmentRuntime, segmentRuntime, slotTasks, updateSlotTasks]
  );

  const resetStopwatch = useCallback(
    (slotId: string, taskId: string, segmentId: string) => {
      const tasks = getSlotTasks(slotTasks, slotId);
      updateSlotTasks(
        slotId,
        updateSegment(tasks, taskId, segmentId, (s) =>
          s.type === "stopwatch" ? { ...s, elapsedSecs: 0 } : s
        )
      );
      patchSegmentRuntime(segmentId, { stopwatchElapsed: 0, stopwatchRunning: false });
    },
    [patchSegmentRuntime, slotTasks, updateSlotTasks]
  );

  const toggleCountdown = useCallback(
    (slotId: string, taskId: string, segmentId: string) => {
      const tasks = getSlotTasks(slotTasks, slotId);
      const found = findSegment(tasks, segmentId);
      if (found?.segment.type !== "countdown") return;
      const runtime = segmentRuntime[segmentId] ?? {};
      const running = !runtime.countdownRunning;

      if (running) {
        patchSegmentRuntime(segmentId, {
          countdownLeft: runtime.countdownLeft ?? found.segment.leftSecs,
          countdownRunning: true,
        });
        return;
      }

      const left = runtime.countdownLeft ?? found.segment.leftSecs;
      updateSlotTasks(
        slotId,
        updateSegment(tasks, taskId, segmentId, (s) =>
          s.type === "countdown" ? { ...s, leftSecs: left } : s
        )
      );
      patchSegmentRuntime(segmentId, { countdownLeft: left, countdownRunning: false });
    },
    [patchSegmentRuntime, segmentRuntime, slotTasks, updateSlotTasks]
  );

  const resetCountdown = useCallback(
    (slotId: string, taskId: string, segmentId: string) => {
      const tasks = getSlotTasks(slotTasks, slotId);
      const found = findSegment(tasks, segmentId);
      if (found?.segment.type !== "countdown") return;
      updateSlotTasks(
        slotId,
        updateSegment(tasks, taskId, segmentId, (s) =>
          s.type === "countdown"
            ? { ...s, leftSecs: s.totalSecs, totalSecs: s.totalSecs }
            : s
        )
      );
      patchSegmentRuntime(segmentId, {
        countdownLeft: found.segment.totalSecs,
        countdownRunning: false,
      });
    },
    [patchSegmentRuntime, slotTasks, updateSlotTasks]
  );

  const insertInlineTool = useCallback(
    (id: QuickToolId) => {
      onCaptureSegmentFocus?.();

      const focus = segmentFocusRef.current;
      let slotId = focusedSlotIdRef.current ?? focusedSlotId;

      if (!slotId && focus?.segmentId) {
        slotId = locateSegment(slotTasksRef.current, focus.segmentId)?.slotId ?? null;
      }
      if (!slotId && focusedSegmentId) {
        slotId = locateSegment(slotTasksRef.current, focusedSegmentId)?.slotId ?? null;
      }

      if (!slotId) {
        toast({
          title: "Select a time slot first",
          description: "Click a time slot on the left, then pick a tool to insert it inline.",
        });
        return;
      }

      if (!focusedSlotIdRef.current) {
        handleSetFocusedSlotId(slotId);
      }

      const isMediaTool = id === "voice-note" || id === "video-note";
      const mediaKind = id === "voice-note" ? ("voice" as const) : ("video" as const);
      const mediaPromise = isMediaTool ? requestPlannerMediaStream(mediaKind) : undefined;

      const tasks = getSlotTasks(slotTasksRef.current, slotId);
      let result: ReturnType<typeof insertToolAtCursor> | ReturnType<typeof appendToolToTask> | null =
        null;

      if (focus?.taskId && focus.segmentId) {
        const found = findSegment(tasks, focus.segmentId);
        if (found?.segment.type === "text") {
          result = insertToolAtCursor(
            tasks,
            focus.taskId,
            focus.segmentId,
            focus.cursorPos,
            slotId,
            id
          );
        } else if (found?.segment.type === id) {
          setActiveQuickTool(id);
          setFocusedSegmentId(found.segment.id);
          if (id === "attach-file") {
            queueFilePicker({
              slotId,
              taskId: found.taskId,
              segmentId: found.segment.id,
            });
            return;
          }
          if (id === "voice-note" || id === "video-note") {
            beginMediaCapture(
              mediaKind,
              slotId,
              focus.taskId,
              found.segment.id,
              mediaPromise
            );
          }
          return;
        }
      }

      if (!result) {
        const taskId = focus?.taskId ?? focusedTaskIdRef.current ?? tasks[0]?.id;
        if (taskId) {
          result = appendToolToTask(tasks, taskId, slotId, id);
        }
      }

      if (!result) return;

      updateSlotTasks(slotId, result.tasks);
      const nextTaskId = focus?.taskId ?? focusedTaskIdRef.current ?? tasks[0]?.id ?? null;
      const nextSegmentId = result.trailingTextSegmentId ?? result.insertedSegmentId;
      setFocusedTaskId(nextTaskId);
      setFocusedSegmentId(nextSegmentId);
      if (nextTaskId && nextSegmentId) {
        segmentFocusRef.current = {
          taskId: nextTaskId,
          segmentId: nextSegmentId,
          cursorPos: 0,
        };
      }
      setActiveQuickTool(id);

      if (id === "attach-file") {
        queueFilePicker({
          slotId,
          taskId: focus?.taskId ?? focusedTaskIdRef.current ?? nextTaskId!,
          segmentId: result.insertedSegmentId,
        });
        return;
      }

      if (isMediaTool && nextTaskId) {
        beginMediaCapture(mediaKind, slotId, nextTaskId, result.insertedSegmentId, mediaPromise);
      }
    },
    [
      beginMediaCapture,
      queueFilePicker,
      focusedSlotId,
      focusedSegmentId,
      handleSetFocusedSlotId,
      onCaptureSegmentFocus,
      pendingSegmentRef,
      toast,
      updateSlotTasks,
    ]
  );

  const applyQuickTool = useCallback(
    (id: QuickToolId) => {
      if (INLINE_TOOLS.includes(id)) {
        insertInlineTool(id);
        return;
      }
      setActiveQuickTool(id);
    },
    [insertInlineTool]
  );

  const attachWithRetry = useCallback(
    async (target: PendingSegmentTarget, files: PlannerAttachedFileMeta[]): Promise<boolean> => {
      const delays = [0, 50, 100, 150, 200, 300];
      for (const delay of delays) {
        if (delay > 0) {
          await new Promise((resolve) => window.setTimeout(resolve, delay));
        }
        const next = attachFilesToSlotTasks(
          slotTasksRef.current,
          target.slotId,
          target.segmentId,
          files
        );
        if (next) {
          setSlotTasks(next);
          saveSlotValues(persistKey, next);
          return true;
        }
      }
      return false;
    },
    [persistKey]
  );

  const handleAttachFiles = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const picked = event.target.files;
      const target = pendingSegmentRef.current;
      if (!picked?.length) return;
      if (!target) {
        toast({
          title: "Could not attach file",
          description: "Click Attach file or Files on the chip, then choose a file.",
          variant: "destructive",
        });
        return;
      }

      const stored: PlannerAttachedFileMeta[] = [];
      const filesToStore: { meta: PlannerAttachedFileMeta; file: File }[] = [];

      for (const file of Array.from(picked)) {
        if (file.size > PLANNER_ATTACHED_FILE_MAX_BYTES) {
          toast({
            title: "File too large",
            description: `${file.name} exceeds the 25 MB limit.`,
            variant: "destructive",
          });
          continue;
        }
        const meta = createPlannerAttachedFileMeta(file);
        filesToStore.push({ meta, file });
      }
      if (!filesToStore.length) return;

      try {
        for (const { meta, file } of filesToStore) {
          await storePlannerAttachedFileBlob(meta, file);
          stored.push(meta);
        }
      } catch {
        await deletePlannerAttachedFiles(stored.map((meta) => meta.id));
        toast({
          title: "Could not save file",
          description: "The file could not be stored on this device. Try again.",
          variant: "destructive",
        });
        event.target.value = "";
        return;
      }

      const didAttach = await attachWithRetry(target, stored);
      if (!didAttach) {
        await deletePlannerAttachedFiles(stored.map((meta) => meta.id));
        toast({
          title: "Could not attach file",
          description: "The attachment chip was not found. Try adding Attach file again.",
          variant: "destructive",
        });
        event.target.value = "";
        return;
      }

      pendingSegmentRef.current = null;
      event.target.value = "";
    },
    [attachWithRetry, pendingSegmentRef, toast]
  );

  const handlePreviewAttachedFile = useCallback((fileId: string) => {
    let fallbackMeta: PlannerAttachedFileMeta | undefined;
    for (const tasks of Object.values(slotTasksRef.current)) {
      for (const task of tasks) {
        for (const seg of task.segments) {
          if (seg.type !== "attach-file") continue;
          for (const file of seg.files) {
            if (isPlannerAttachedFileMeta(file) && file.id === fileId) {
              fallbackMeta = file;
              break;
            }
          }
          if (fallbackMeta) break;
        }
        if (fallbackMeta) break;
      }
      if (fallbackMeta) break;
    }
    setPreviewFile({ id: fileId, fallbackMeta });
  }, []);

  const handlePickFiles = useCallback(
    (slotId: string, taskId: string, segmentId: string) => {
      queueFilePicker({ slotId, taskId, segmentId });
    },
    [queueFilePicker]
  );

  const snapshotDialogMoment = useCallback((moment: Date) => {
    setDialogCapturedAt(format(moment, "yyyy-MM-dd HH:mm:ss"));
  }, []);

  const handleTimeScaleSelect = useCallback(
    (scale: TimeScale) => {
      setTimeScale(scale);
      if (scale === "precise") {
        const now = new Date();
        setPrecisePickedMoment(now);
        snapshotDialogMoment(now);
        setPreciseMomentOpen(true);
      }
    },
    [snapshotDialogMoment]
  );

  const openPreciseDetails = useCallback(() => {
    snapshotDialogMoment(precisePickedMoment);
    setPreciseMomentOpen(true);
  }, [precisePickedMoment, snapshotDialogMoment]);

  return {
    persistKey,
    title,
    setTitle,
    selectedDate,
    setSelectedDate,
    timeScale,
    reverseOrder,
    setReverseOrder,
    slotTasks,
    setSlotTasks,
    activeQuickTool,
    focusedSlotId,
    setFocusedSlotId: handleSetFocusedSlotId,
    focusedTaskId,
    setFocusedTaskId,
    focusedSegmentId,
    setFocusedSegmentId,
    segmentFocusRef,
    focusedSlotIdRef,
    segmentRuntime,
    currentTime,
    preciseMomentOpen,
    setPreciseMomentOpen,
    precisePickedMoment,
    setPrecisePickedMoment,
    dialogCapturedAt,
    savedPreciseMoments,
    fileRef,
    pendingSegmentRef,
    slots,
    displaySlots,
    updateSlotTasks,
    patchSegmentRuntime,
    refreshPreciseMoments,
    handleRemoveTool,
    toggleStopwatch,
    resetStopwatch,
    toggleCountdown,
    resetCountdown,
    applyQuickTool,
    handleAttachFiles,
    handlePickFiles,
    handlePreviewAttachedFile,
    previewFile,
    setPreviewFile,
    handleTimeScaleSelect,
    openPreciseDetails,
  };
}
