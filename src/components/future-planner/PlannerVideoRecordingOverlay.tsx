import { Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RecordingKind } from "@/lib/plannerSegmentRuntime";
import type { SegmentRuntime } from "@/lib/plannerSegmentRuntime";
import { formatRecordingDuration } from "@/components/future-planner/plannerConstants";

type PlannerVideoRecordingOverlayProps = {
  recordingSegmentId: string;
  recordingKind: RecordingKind;
  videoPreviewRef: React.RefObject<HTMLVideoElement | null>;
  segmentRuntime: Record<string, SegmentRuntime>;
  onStopVideo: () => void;
  onCancelVideo: () => void;
};

export function PlannerVideoRecordingOverlay({
  recordingSegmentId,
  recordingKind,
  videoPreviewRef,
  segmentRuntime,
  onStopVideo,
  onCancelVideo,
}: PlannerVideoRecordingOverlayProps) {
  if (recordingKind !== "video" || !recordingSegmentId) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[min(100vw-2rem,20rem)] rounded-xl border border-border/60 bg-white p-4 shadow-lg">
      <video
        ref={videoPreviewRef}
        autoPlay
        muted
        playsInline
        className="mb-3 aspect-video w-full rounded-lg bg-black object-cover"
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
          </span>
          Recording video ·{" "}
          {formatRecordingDuration(segmentRuntime[recordingSegmentId]?.videoSecs ?? 0)}
        </span>
        <Button type="button" variant="outline" size="sm" onClick={onStopVideo} className="gap-2">
          <Square className="h-3.5 w-3.5 fill-current" />
          Stop & save
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onCancelVideo}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
