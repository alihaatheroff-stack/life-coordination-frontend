import { useRef } from "react";
import { addDays, subDays, format } from "date-fns";
import type { PlannerConfig } from "@/components/planner/plannerConfig";
import { PreciseMomentDialog } from "@/components/future-planner/PreciseMomentDialog";
import { PrecisePlannerView } from "@/components/future-planner/PrecisePlannerView";
import { PlannerHeaderBar } from "@/components/future-planner/PlannerHeaderBar";
import { PlannerRichToolbar } from "@/components/future-planner/PlannerRichToolbar";
import { PlannerTimeScaleSelector } from "@/components/future-planner/PlannerTimeScaleSelector";
import { PlannerQuickToolsBar } from "@/components/future-planner/PlannerQuickToolsBar";
import { PlannerVideoRecordingOverlay } from "@/components/future-planner/PlannerVideoRecordingOverlay";
import { PlannerSlotListSection } from "@/components/future-planner/PlannerSlotListSection";
import { PlannerAttachedFilePreview } from "@/components/future-planner/PlannerAttachedFilePreview";
import { usePlannerCore } from "@/components/future-planner/hooks/usePlannerCore";
import { usePlannerRecording } from "@/components/future-planner/hooks/usePlannerRecording";
import { usePlannerToolbar } from "@/components/future-planner/hooks/usePlannerToolbar";

type PlannerShellProps = {
  config: PlannerConfig;
};

export function PlannerShell({ config }: PlannerShellProps) {
  const recordingBridgeRef = useRef<{
    beginMediaCapture: ReturnType<typeof usePlannerRecording>["beginMediaCapture"];
    resetRecordingState: ReturnType<typeof usePlannerRecording>["resetRecordingState"];
  }>({
    beginMediaCapture: () => {},
    resetRecordingState: () => {},
  });
  const captureSegmentFocusRef = useRef<() => void>(() => {});

  const core = usePlannerCore({
    config,
    beginMediaCapture: (...args) => recordingBridgeRef.current.beginMediaCapture(...args),
    resetRecordingState: () => recordingBridgeRef.current.resetRecordingState(),
    onCaptureSegmentFocus: () => captureSegmentFocusRef.current(),
  });

  const recording = usePlannerRecording({
    persistKey: core.persistKey,
    slotTasks: core.slotTasks,
    setSlotTasks: core.setSlotTasks,
    patchSegmentRuntime: core.patchSegmentRuntime,
  });

  recordingBridgeRef.current = {
    beginMediaCapture: recording.beginMediaCapture,
    resetRecordingState: recording.resetRecordingState,
  };

  const toolbar = usePlannerToolbar({
    slotTasks: core.slotTasks,
    focusedSlotId: core.focusedSlotId,
    focusedTaskId: core.focusedTaskId,
    focusedSegmentId: core.focusedSegmentId,
    segmentFocusRef: core.segmentFocusRef,
    focusedSlotIdRef: core.focusedSlotIdRef,
    updateSlotTasks: core.updateSlotTasks,
    setFocusedTaskId: core.setFocusedTaskId,
    setFocusedSegmentId: core.setFocusedSegmentId,
  });

  captureSegmentFocusRef.current = toolbar.captureActiveTextSelection;

  return (
    <div className="relative flex min-h-0 max-h-[calc(100vh-8rem)] min-w-0 flex-col bg-white text-foreground">
      <div className="z-20 shrink-0 border-b border-border/60 bg-white">
        <PlannerHeaderBar
          header={config.header}
          currentTime={core.currentTime}
          selectedDate={core.selectedDate}
          title={core.title}
          onTitleChange={core.setTitle}
          onPrevDay={() => core.setSelectedDate((d) => subDays(d, 1))}
          onToday={() => core.setSelectedDate(new Date())}
          onNextDay={() => core.setSelectedDate((d) => addDays(d, 1))}
        />

        <PlannerRichToolbar
          zoom={toolbar.zoom}
          onZoomChange={toolbar.setZoom}
          slotFontSize={toolbar.slotFontSize}
          onFontSizeChange={toolbar.handleFontSizeChange}
          stylePreset={toolbar.stylePreset}
          onStylePresetChange={toolbar.handleStylePresetChange}
          fontFamily={toolbar.fontFamily}
          onFontFamilyChange={toolbar.handleFontFamilyChange}
          onCaptureToolbarSelection={toolbar.captureToolbarSelection}
          onSearch={toolbar.handleSearch}
          onRunCmd={toolbar.runCmd}
          onChecklistSelect={toolbar.applyChecklistFormatting}
          onChecklistTriggerPointerDown={toolbar.captureActiveTextSelection}
          onInsertLink={toolbar.handleInsertLink}
          onInsertImage={toolbar.handleInsertImage}
        />

        <PlannerTimeScaleSelector
          timeScale={core.timeScale}
          onSelect={core.handleTimeScaleSelect}
        />

        <PlannerQuickToolsBar
          focusedSlotId={core.focusedSlotId}
          focusedSegmentId={core.focusedSegmentId}
          activeQuickTool={core.activeQuickTool}
          slotTasks={core.slotTasks}
          onApplyQuickTool={core.applyQuickTool}
        />

        <input
          ref={core.fileRef}
          type="file"
          multiple
          className="hidden"
          onChange={core.handleAttachFiles}
        />

        {recording.recordingSegmentId && recording.recordingKind ? (
          <PlannerVideoRecordingOverlay
            recordingSegmentId={recording.recordingSegmentId}
            recordingKind={recording.recordingKind}
            videoPreviewRef={recording.videoPreviewRef}
            segmentRuntime={core.segmentRuntime}
            onStopVideo={recording.stopVideoNote}
            onCancelVideo={recording.cancelVideoRecording}
          />
        ) : null}
      </div>

      <div
        className="min-h-0 w-full min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-6"
        style={{ zoom: `${Number(toolbar.zoom) / 100}` }}
      >
        {core.timeScale === "precise" ? (
          <PrecisePlannerView
            pickedMoment={core.precisePickedMoment}
            onPickedMomentChange={core.setPrecisePickedMoment}
            savedMoments={core.savedPreciseMoments}
            onAddDetails={core.openPreciseDetails}
          />
        ) : (
          <PlannerSlotListSection
            slotConfig={config.slots}
            timeScale={core.timeScale}
            slots={core.slots}
            displaySlots={core.displaySlots}
            reverseOrder={core.reverseOrder}
            onToggleReverseOrder={() => core.setReverseOrder((r) => !r)}
            slotFontSize={toolbar.slotFontSize}
            slotTasks={core.slotTasks}
            focusedSlotId={core.focusedSlotId}
            focusedTaskId={core.focusedTaskId}
            focusedSegmentId={core.focusedSegmentId}
            segmentFocusRef={core.segmentFocusRef}
            segmentRuntime={core.segmentRuntime}
            recordingSegmentId={recording.recordingSegmentId}
            recordingKind={recording.recordingKind}
            onSetFocusedSlotId={core.setFocusedSlotId}
            onSetFocusedTaskId={core.setFocusedTaskId}
            onSetFocusedSegmentId={core.setFocusedSegmentId}
            onUpdateSlotTasks={core.updateSlotTasks}
            onFocusSegment={toolbar.handleFocusSegment}
            onRemoveTool={core.handleRemoveTool}
            onStopwatchToggle={core.toggleStopwatch}
            onStopwatchReset={core.resetStopwatch}
            onCountdownToggle={core.toggleCountdown}
            onCountdownReset={core.resetCountdown}
            onStartVoiceNote={(slotId, taskId, segmentId) =>
              recording.beginMediaCapture("voice", slotId, taskId, segmentId)
            }
            onStopVoiceNote={recording.stopVoiceNote}
            onStartVideoNote={(slotId, taskId, segmentId) =>
              recording.beginMediaCapture("video", slotId, taskId, segmentId)
            }
            onStopVideoNote={recording.stopVideoNote}
            onPickFiles={core.handlePickFiles}
            onPreviewAttachedFile={core.handlePreviewAttachedFile}
            onActiveEditorChange={(slotId, editor) => {
              if (editor) {
                core.setFocusedSlotId(slotId);
                toolbar.handleActiveEditorChange({ ...editor, slotId });
                return;
              }
              if (core.focusedSlotId === slotId) {
                toolbar.handleActiveEditorChange(null);
              }
            }}
          />
        )}
      </div>

      <PreciseMomentDialog
        open={core.preciseMomentOpen}
        onOpenChange={core.setPreciseMomentOpen}
        capturedAt={core.dialogCapturedAt || format(core.precisePickedMoment, "yyyy-MM-dd HH:mm:ss")}
        onSaved={core.refreshPreciseMoments}
      />

      <PlannerAttachedFilePreview
        fileId={core.previewFile?.id ?? null}
        fallbackMeta={core.previewFile?.fallbackMeta}
        onOpenChange={(open) => {
          if (!open) core.setPreviewFile(null);
        }}
      />
    </div>
  );
}
