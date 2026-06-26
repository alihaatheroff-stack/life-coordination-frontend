import { useState, useRef, useEffect, useCallback } from "react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { journalApi } from "@/lib/api";
import { invalidateJournalList } from "@/lib/queryClient";
import { requestPlannerMediaStream, plannerMediaErrorMessage } from "@/lib/plannerMediaCapture";
import type { SegmentRuntime, RecordingKind } from "@/lib/plannerSegmentRuntime";
import {
  type SlotTasksMap,
  getSlotTasks,
  updateSegment,
  ensureSingleTask,
  saveSlotTasks,
} from "@/lib/plannerSlotTasks";
import { formatRecordingDuration } from "@/components/future-planner/plannerConstants";

type RecordingTarget = {
  slotId: string;
  taskId: string;
  segmentId: string;
  kind: RecordingKind;
};

type UsePlannerRecordingOptions = {
  persistKey: string;
  slotTasks: SlotTasksMap;
  setSlotTasks: React.Dispatch<React.SetStateAction<SlotTasksMap>>;
  patchSegmentRuntime: (segmentId: string, patch: Partial<SegmentRuntime>) => void;
};

function saveSlotValues(key: string, values: SlotTasksMap) {
  saveSlotTasks(key, values);
}

export function usePlannerRecording({
  persistKey,
  slotTasks,
  setSlotTasks,
  patchSegmentRuntime,
}: UsePlannerRecordingOptions) {
  const { toast } = useToast();
  const [recordingSegmentId, setRecordingSegmentId] = useState<string | null>(null);
  const [recordingKind, setRecordingKind] = useState<RecordingKind | null>(null);

  const voiceTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const voiceChunksRef = useRef<BlobPart[]>([]);
  const voiceSecsRef = useRef(0);
  const videoStreamRef = useRef<MediaStream | null>(null);
  const videoRecorderRef = useRef<MediaRecorder | null>(null);
  const videoChunksRef = useRef<BlobPart[]>([]);
  const videoSecsRef = useRef(0);
  const videoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const videoPreviewRef = useRef<HTMLVideoElement>(null);
  const recordingCancelledRef = useRef(false);
  const activeRecordingTargetRef = useRef<RecordingTarget | null>(null);

  useEffect(() => {
    if (recordingKind === "video" && videoPreviewRef.current && videoStreamRef.current) {
      videoPreviewRef.current.srcObject = videoStreamRef.current;
    }
  }, [recordingKind, recordingSegmentId]);

  useEffect(() => {
    return () => {
      if (voiceTimerRef.current) clearInterval(voiceTimerRef.current);
      if (videoTimerRef.current) clearInterval(videoTimerRef.current);
      videoStreamRef.current?.getTracks().forEach((track) => track.stop());
      if (mediaRecorderRef.current?.state === "recording") mediaRecorderRef.current.stop();
      if (videoRecorderRef.current?.state === "recording") videoRecorderRef.current.stop();
    };
  }, []);

  const saveMediaNote = useCallback(
    async (type: RecordingKind, duration: number, blob: Blob) => {
      const label = type === "voice" ? "Voice" : "Video";
      const title = `${label} check-in · ${format(new Date(), "MMM d, h:mm a")}`;
      const body = `${label} check-in recorded (${formatRecordingDuration(duration)}). Captured how it's going right now — honest and unfiltered.`;
      await journalApi.create(body, title);
      void invalidateJournalList();

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `check-in-${type}-${Date.now()}.webm`;
      link.click();
      URL.revokeObjectURL(url);

      toast({
        title: `${label} check-in saved`,
        description: `Recorded ${formatRecordingDuration(duration)} and saved to your journal.`,
      });
    },
    [toast]
  );

  const finishRecording = useCallback(
    async (target: RecordingTarget, duration: number, blob: Blob) => {
      if (recordingCancelledRef.current) {
        recordingCancelledRef.current = false;
        setRecordingSegmentId(null);
        setRecordingKind(null);
        activeRecordingTargetRef.current = null;
        patchSegmentRuntime(target.segmentId, { voiceSecs: 0, videoSecs: 0 });
        return;
      }

      const savedLabel = `Saved · ${formatRecordingDuration(duration)}`;
      if (!recordingCancelledRef.current && blob.size > 0 && duration > 0) {
        try {
          await saveMediaNote(target.kind, duration, blob);
        } catch {
          toast({
            title: "Could not save check-in",
            description: "Please try again in a moment.",
            variant: "destructive",
          });
        }
      }

      setSlotTasks((prev) => {
        const tasks = getSlotTasks(prev, target.slotId);
        const updated = updateSegment(tasks, target.taskId, target.segmentId, (s) => {
          if (target.kind === "voice" && s.type === "voice-note") {
            return { ...s, label: savedLabel };
          }
          if (target.kind === "video" && s.type === "video-note") {
            return { ...s, fileName: savedLabel };
          }
          return s;
        });
        const next = { ...prev, [target.slotId]: ensureSingleTask(updated) };
        saveSlotValues(persistKey, next);
        return next;
      });
      setRecordingSegmentId(null);
      setRecordingKind(null);
      activeRecordingTargetRef.current = null;
      patchSegmentRuntime(target.segmentId, {
        voiceSecs: 0,
        videoSecs: 0,
      });
    },
    [patchSegmentRuntime, persistKey, saveMediaNote, setSlotTasks, toast]
  );

  const startVoiceNote = useCallback(
    async (
      slotId: string,
      taskId: string,
      segmentId: string,
      streamPromise?: Promise<MediaStream>
    ) => {
      try {
        recordingCancelledRef.current = false;
        const stream = await (streamPromise ?? requestPlannerMediaStream("voice"));
        const recorder = new MediaRecorder(stream);
        voiceChunksRef.current = [];
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) voiceChunksRef.current.push(event.data);
        };
        recorder.onstop = async () => {
          stream.getTracks().forEach((track) => track.stop());
          const duration = voiceSecsRef.current;
          const blob = new Blob(voiceChunksRef.current, { type: "audio/webm" });
          if (voiceTimerRef.current) {
            clearInterval(voiceTimerRef.current);
            voiceTimerRef.current = null;
          }
          mediaRecorderRef.current = null;
          voiceChunksRef.current = [];
          voiceSecsRef.current = 0;
          const target = activeRecordingTargetRef.current;
          if (target?.kind === "voice") {
            await finishRecording(target, duration, blob);
          } else {
            setRecordingSegmentId(null);
            setRecordingKind(null);
          }
        };
        mediaRecorderRef.current = recorder;
        activeRecordingTargetRef.current = { slotId, taskId, segmentId, kind: "voice" };
        recorder.start();
        setRecordingSegmentId(segmentId);
        setRecordingKind("voice");
        voiceSecsRef.current = 0;
        patchSegmentRuntime(segmentId, { voiceSecs: 0 });
        voiceTimerRef.current = setInterval(() => {
          voiceSecsRef.current += 1;
          patchSegmentRuntime(segmentId, { voiceSecs: voiceSecsRef.current });
        }, 1000);
      } catch (err) {
        const tasks = getSlotTasks(slotTasks, slotId);
        setSlotTasks((prev) => {
          const updated = updateSegment(tasks, taskId, segmentId, (s) =>
            s.type === "voice-note" ? { ...s, label: "Mic denied" } : s
          );
          const next = { ...prev, [slotId]: ensureSingleTask(updated) };
          saveSlotValues(persistKey, next);
          return next;
        });
        const { title, description } = plannerMediaErrorMessage(err, "voice");
        toast({ title, description, variant: "destructive" });
      }
    },
    [finishRecording, patchSegmentRuntime, persistKey, setSlotTasks, slotTasks, toast]
  );

  const stopVoiceNote = useCallback(() => {
    mediaRecorderRef.current?.stop();
  }, []);

  const startVideoNote = useCallback(
    async (
      slotId: string,
      taskId: string,
      segmentId: string,
      streamPromise?: Promise<MediaStream>
    ) => {
      try {
        recordingCancelledRef.current = false;
        const stream = await (streamPromise ?? requestPlannerMediaStream("video"));
        videoStreamRef.current = stream;
        if (videoPreviewRef.current) {
          videoPreviewRef.current.srcObject = stream;
        }

        const recorder = new MediaRecorder(stream);
        videoChunksRef.current = [];
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) videoChunksRef.current.push(event.data);
        };
        recorder.onstop = async () => {
          const duration = videoSecsRef.current;
          const blob = new Blob(videoChunksRef.current, { type: "video/webm" });
          videoStreamRef.current?.getTracks().forEach((track) => track.stop());
          videoStreamRef.current = null;
          if (videoPreviewRef.current) videoPreviewRef.current.srcObject = null;
          if (videoTimerRef.current) {
            clearInterval(videoTimerRef.current);
            videoTimerRef.current = null;
          }
          videoRecorderRef.current = null;
          videoChunksRef.current = [];
          videoSecsRef.current = 0;
          const target = activeRecordingTargetRef.current;
          if (target?.kind === "video") {
            await finishRecording(target, duration, blob);
          } else {
            setRecordingSegmentId(null);
            setRecordingKind(null);
          }
        };

        videoRecorderRef.current = recorder;
        activeRecordingTargetRef.current = { slotId, taskId, segmentId, kind: "video" };
        recorder.start();
        setRecordingSegmentId(segmentId);
        setRecordingKind("video");
        videoSecsRef.current = 0;
        patchSegmentRuntime(segmentId, { videoSecs: 0 });
        videoTimerRef.current = setInterval(() => {
          videoSecsRef.current += 1;
          patchSegmentRuntime(segmentId, { videoSecs: videoSecsRef.current });
        }, 1000);
      } catch (err) {
        videoStreamRef.current?.getTracks().forEach((track) => track.stop());
        videoStreamRef.current = null;
        const tasks = getSlotTasks(slotTasks, slotId);
        setSlotTasks((prev) => {
          const updated = updateSegment(tasks, taskId, segmentId, (s) =>
            s.type === "video-note" ? { ...s, fileName: "Camera denied" } : s
          );
          const next = { ...prev, [slotId]: ensureSingleTask(updated) };
          saveSlotValues(persistKey, next);
          return next;
        });
        const { title, description } = plannerMediaErrorMessage(err, "video");
        toast({ title, description, variant: "destructive" });
      }
    },
    [finishRecording, patchSegmentRuntime, persistKey, setSlotTasks, slotTasks, toast]
  );

  const stopVideoNote = useCallback(() => {
    videoRecorderRef.current?.stop();
  }, []);

  const cancelVideoRecording = useCallback(() => {
    recordingCancelledRef.current = true;
    if (videoRecorderRef.current?.state === "recording") {
      videoRecorderRef.current.stop();
      return;
    }
    videoStreamRef.current?.getTracks().forEach((track) => track.stop());
    videoStreamRef.current = null;
    if (videoPreviewRef.current) videoPreviewRef.current.srcObject = null;
    if (videoTimerRef.current) {
      clearInterval(videoTimerRef.current);
      videoTimerRef.current = null;
    }
    videoRecorderRef.current = null;
    videoChunksRef.current = [];
    videoSecsRef.current = 0;
    const target = activeRecordingTargetRef.current;
    if (target) patchSegmentRuntime(target.segmentId, { videoSecs: 0 });
    setRecordingSegmentId(null);
    setRecordingKind(null);
    activeRecordingTargetRef.current = null;
  }, [patchSegmentRuntime]);

  const beginMediaCapture = useCallback(
    (
      kind: RecordingKind,
      slotId: string,
      taskId: string,
      segmentId: string,
      streamPromise?: Promise<MediaStream>
    ) => {
      if (recordingSegmentId) return;
      if (kind === "voice") void startVoiceNote(slotId, taskId, segmentId, streamPromise);
      else void startVideoNote(slotId, taskId, segmentId, streamPromise);
    },
    [recordingSegmentId, startVideoNote, startVoiceNote]
  );

  const resetRecordingState = useCallback(() => {
    setRecordingSegmentId(null);
    setRecordingKind(null);
  }, []);

  return {
    recordingSegmentId,
    recordingKind,
    videoPreviewRef,
    beginMediaCapture,
    stopVoiceNote,
    stopVideoNote,
    cancelVideoRecording,
    resetRecordingState,
  };
}
