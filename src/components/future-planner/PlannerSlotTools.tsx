import { useRef, type ElementType, type ReactNode } from "react";
import { AlarmClock, Timer, Hourglass, Mic, Video, Paperclip, X } from "lucide-react";
import { AlarmTimePicker } from "@/components/future-planner/AlarmTimePicker";
import { ensurePlannerNotificationPermission } from "@/lib/plannerAlarmSound";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type { QuickToolType } from "@/constants/futurePlanner";
import { type SlotToolsData, getAttachedTools, removeTool } from "@/lib/plannerSlotTools";

interface FocusedAlarmInfo {
  time: string;
  context: string;
  enabled?: boolean;
}

const ACCENT = "#3F3697";

const TOOL_ICONS: {
  id: QuickToolType;
  icon: ElementType;
  iconColor: string;
  label: string;
}[] = [
  { id: "alarm", icon: AlarmClock, iconColor: "#22c55e", label: "Alarm" },
  { id: "stopwatch", icon: Timer, iconColor: "#8b5cf6", label: "Stopwatch" },
  { id: "countdown", icon: Hourglass, iconColor: "#f97316", label: "Countdown" },
  { id: "voice-note", icon: Mic, iconColor: "#171717", label: "Voice note" },
  { id: "video-note", icon: Video, iconColor: "#171717", label: "Video note" },
  { id: "attach-file", icon: Paperclip, iconColor: "#171717", label: "Attached file" },
];

function fmtTimer(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

interface FocusedSlotToolPanelProps {
  slotLabel: string;
  tool: QuickToolType;
  tools: SlotToolsData;
  focusedAlarm?: FocusedAlarmInfo;
  onUpdateTaskAlarmTime?: (time: string) => void;
  onUpdateTaskAlarmEnabled?: (enabled: boolean) => void;
  onRemoveTaskAlarm?: () => void;
  stopwatchRunning: boolean;
  countdownRunning: boolean;
  isRecordingVoice: boolean;
  voiceNoteSecs: number;
  onUpdateTools: (next: SlotToolsData | undefined) => void;
  onRemoveTool: (tool: QuickToolType) => void;
  onStopwatchToggle: () => void;
  onStopwatchReset: () => void;
  onCountdownToggle: () => void;
  onCountdownReset: () => void;
  onStartVoiceNote: () => void;
  onStopVoiceNote: () => void;
  onPickVideo: () => void;
  onPickFiles: () => void;
}

export function FocusedSlotToolPanel({
  slotLabel,
  tool,
  tools,
  focusedAlarm,
  onUpdateTaskAlarmTime,
  onUpdateTaskAlarmEnabled,
  onRemoveTaskAlarm,
  stopwatchRunning,
  countdownRunning,
  isRecordingVoice,
  voiceNoteSecs,
  onUpdateTools,
  onRemoveTool,
  onStopwatchToggle,
  onStopwatchReset,
  onCountdownToggle,
  onCountdownReset,
  onStartVoiceNote,
  onStopVoiceNote,
  onPickVideo,
  onPickFiles,
}: FocusedSlotToolPanelProps) {
  return (
    <div className="border-t border-border/40 bg-muted/30 px-4 py-2 sm:px-6">
      <p className="mb-2 text-xs text-muted-foreground">
        For <span className="font-semibold text-foreground">{slotLabel}</span>
      </p>

      {tool === "alarm" && focusedAlarm ? (
        <ToolRow icon={AlarmClock} label="Inline alarm" onRemove={() => onRemoveTaskAlarm?.()}>
          <span className="max-w-[12rem] truncate text-xs text-foreground">
            {focusedAlarm.context || "Your sentence"}
          </span>
          <span className="text-xs">at</span>
          <AlarmTimePicker
            value={focusedAlarm.time}
            disabled={focusedAlarm.enabled === false}
            onChange={(time) => onUpdateTaskAlarmTime?.(time)}
            triggerClassName="h-8 min-w-[6.5rem] text-xs text-foreground hover:bg-muted"
          />
          <Switch
            checked={focusedAlarm.enabled !== false}
            onCheckedChange={(checked) => {
              if (checked) void ensurePlannerNotificationPermission();
              onUpdateTaskAlarmEnabled?.(checked);
            }}
            aria-label="Toggle alarm"
          />
        </ToolRow>
      ) : tool === "alarm" ? (
        <p className="text-xs text-muted-foreground">
          Click in your sentence where you want the alarm, then press Alarm above. Use ← → on the alarm chip to move it before or after text.
        </p>
      ) : null}

      {tool === "stopwatch" && tools.stopwatch && (
        <ToolRow icon={Timer} label="Stopwatch" onRemove={() => onRemoveTool("stopwatch")}>
          <span className="font-mono text-lg font-semibold tabular-nums">
            {fmtTimer(tools.stopwatch.elapsedSecs)}
          </span>
          <Button size="sm" variant="outline" className="h-7 text-xs" onClick={onStopwatchToggle}>
            {stopwatchRunning ? "Pause" : "Start"}
          </Button>
          <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={onStopwatchReset}>
            Reset
          </Button>
        </ToolRow>
      )}

      {tool === "countdown" && tools.countdown && (
        <ToolRow icon={Hourglass} label="Countdown" onRemove={() => onRemoveTool("countdown")}>
          <span className="font-mono text-lg font-semibold tabular-nums">
            {fmtTimer(tools.countdown.leftSecs)}
          </span>
          <Input
            type="number"
            min={1}
            max={3600}
            value={tools.countdown.totalSecs}
            onChange={(e) => {
              const v = Number(e.target.value) || 300;
              onUpdateTools({
                ...tools,
                countdown: {
                  totalSecs: v,
                  leftSecs: countdownRunning ? tools.countdown!.leftSecs : v,
                },
              });
            }}
            className="h-8 w-20"
          />
          <span className="text-xs text-muted-foreground">sec</span>
          <Button size="sm" variant="outline" className="h-7 text-xs" onClick={onCountdownToggle}>
            {countdownRunning ? "Pause" : "Start"}
          </Button>
          <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={onCountdownReset}>
            Reset
          </Button>
        </ToolRow>
      )}

      {tool === "voice-note" && tools.voiceNote && (
        <ToolRow icon={Mic} label="Voice note" onRemove={() => onRemoveTool("voice-note")}>
          {isRecordingVoice ? (
            <>
              <span className="font-mono text-lg font-semibold tabular-nums text-red-600">
                {fmtTimer(voiceNoteSecs)}
              </span>
              <Button size="sm" variant="outline" className="h-7 text-xs" onClick={onStopVoiceNote}>
                Stop
              </Button>
            </>
          ) : (
            <Button size="sm" variant="outline" className="h-7 text-xs" onClick={onStartVoiceNote}>
              Start recording
            </Button>
          )}
          {tools.voiceNote.label ? (
            <span className="text-xs text-muted-foreground">{tools.voiceNote.label}</span>
          ) : null}
        </ToolRow>
      )}

      {tool === "video-note" && tools.videoNote && (
        <ToolRow icon={Video} label="Video note" onRemove={() => onRemoveTool("video-note")}>
          <Button size="sm" variant="outline" className="h-7 text-xs" onClick={onPickVideo}>
            Record video
          </Button>
          <span className="text-xs text-muted-foreground">
            {tools.videoNote.fileName || "No video note yet"}
          </span>
        </ToolRow>
      )}

      {tool === "attach-file" && tools.attachFiles && (
        <ToolRow icon={Paperclip} label="Files" onRemove={() => onRemoveTool("attach-file")}>
          <Button size="sm" variant="outline" className="h-7 text-xs" onClick={onPickFiles}>
            Choose files
          </Button>
          <span className="text-xs text-muted-foreground">
            {tools.attachFiles.length
              ? tools.attachFiles.map((f) => f.name).join(", ")
              : "No files attached"}
          </span>
        </ToolRow>
      )}
    </div>
  );
}

function ToolRow({
  icon: Icon,
  label,
  onRemove,
  children,
}: {
  icon: ElementType;
  label: string;
  onRemove: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <Icon className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      {children}
      <button
        type="button"
        title={`Remove ${label}`}
        onClick={onRemove}
        className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

import type { PendingSegmentTarget } from "@/lib/plannerSegmentRuntime";

export function useSlotFileInputs() {
  const fileRef = useRef<HTMLInputElement>(null);
  const pendingSegmentRef = useRef<PendingSegmentTarget | null>(null);

  return { fileRef, pendingSegmentRef };
}

interface SlotAttachedToolIconsProps {
  inlineCounts: Partial<Record<QuickToolType, number>>;
  activeTool?: QuickToolType | null;
  onToolClick?: (tool: QuickToolType) => void;
}

export function SlotAttachedToolIcons({
  inlineCounts,
  activeTool,
  onToolClick,
}: SlotAttachedToolIconsProps) {
  const attached = (Object.entries(inlineCounts) as [QuickToolType, number][])
    .filter(([, count]) => count > 0)
    .map(([id]) => id);
  if (!attached.length) return null;

  return (
    <div className="flex shrink-0 items-center gap-1">
      {TOOL_ICONS.filter(({ id }) => attached.includes(id)).map(
        ({ id, icon: Icon, iconColor, label }) => {
          const isActive = activeTool === id;
          const count = inlineCounts[id] ?? 0;
          return (
            <button
              key={id}
              type="button"
              title={count > 1 ? `${label} (${count})` : label}
              onClick={(e) => {
                e.stopPropagation();
                onToolClick?.(id);
              }}
              className={cn(
                "relative inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors",
                isActive
                  ? "border-transparent text-white shadow-sm"
                  : "border-border/60 bg-white hover:bg-muted/50"
              )}
              style={isActive ? { backgroundColor: ACCENT } : undefined}
            >
              <Icon
                className="h-3.5 w-3.5"
                style={isActive ? { color: "#fff" } : { color: iconColor }}
              />
              {count > 1 ? (
                <span
                  className="absolute -right-1 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full px-0.5 text-[8px] font-bold text-white"
                  style={{ backgroundColor: ACCENT }}
                >
                  {count}
                </span>
              ) : null}
            </button>
          );
        }
      )}
    </div>
  );
}
