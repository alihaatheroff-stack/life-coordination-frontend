export type SegmentRuntime = {
  stopwatchElapsed?: number;
  stopwatchRunning?: boolean;
  countdownLeft?: number;
  countdownRunning?: boolean;
  voiceSecs?: number;
  videoSecs?: number;
};

export type RecordingKind = "voice" | "video";

export type PendingSegmentTarget = {
  slotId: string;
  taskId: string;
  segmentId: string;
};
