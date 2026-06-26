import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { Bell, ChevronDown, Loader2, Mic, Pencil, Square, Video } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";
import { journalApi } from "@/lib/api";
import { invalidateJournalList } from "@/lib/queryClient";
import { plannerMediaErrorMessage, requestPlannerMediaStream } from "@/lib/plannerMediaCapture";
import { useToast } from "@/hooks/use-toast";
import {
  CURRENT_DAY_START_TIMES,
  CURRENT_PERSPECTIVE_LENSES,
  CURRENT_REMINDERS,
  CURRENT_STATE_OPTIONS,
  CURRENT_WLB_CATEGORIES,
  getMaturityStageLabel,
  getPerspectivePrompt,
} from "@/constants/currentJournalContent";
import { useCurrentJournalPrefs } from "@/hooks/useCurrentJournalPrefs";

const SECTION_SHELL = "rounded-2xl border border-violet-100 bg-violet-50/60 p-5 sm:p-6";

function formatRecordingDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}

type CheckInMode = "idle" | "voice" | "video";

export function CurrentRemindersSection() {
  return (
    <div className={SECTION_SHELL}>
      <div className="mb-3 flex items-center gap-2">
        <Bell className="h-5 w-5 text-[#3F3697]" strokeWidth={2.25} />
        <h2 className="text-lg font-bold text-foreground">Reminders</h2>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
        Gentle nudges for today — check in, capture a thought, return to your lens.
      </p>
      <ul className="space-y-2.5">
        {CURRENT_REMINDERS.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3F3697]" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CurrentWlbSection() {
  const { prefs, toggleWlbCategory } = useCurrentJournalPrefs();

  return (
    <div className={SECTION_SHELL}>
      <h2 className="text-lg font-bold text-foreground">
        How is your work-life balance currently?
      </h2>
      <p className="mt-2 mb-5 text-sm leading-relaxed text-muted-foreground">
        Pick the category that most reflects where you stand right now.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {CURRENT_WLB_CATEGORIES.map((cat) => {
          const selected = prefs.wlbCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => toggleWlbCategory(cat.key)}
              className={cn(
                "flex flex-col items-center justify-center rounded-xl border bg-white px-2 py-4 shadow-sm transition-all",
                selected
                  ? "border-orange-400 ring-2 ring-orange-200/80"
                  : cat.highlight
                    ? "border-orange-200/80 hover:border-orange-300"
                    : "border-border/40 hover:border-border"
              )}
            >
              <span className="text-2xl" aria-hidden>
                {cat.emoji}
              </span>
              <p className="mt-2 text-xs font-medium text-foreground">{cat.label}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CurrentDayStartSection() {
  const { prefs, toggleDayStartTime } = useCurrentJournalPrefs();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  const label =
    prefs.dayStartTimes.length > 0
      ? prefs.dayStartTimes.join(", ")
      : "Select start time";

  return (
    <div className={SECTION_SHELL}>
      <h2 className="text-lg font-bold text-foreground">What time does your day start?</h2>
      <p className="mt-2 mb-4 text-sm leading-relaxed text-muted-foreground">
        Set the hour your day begins so reminders land at the right moment.
      </p>

      <div ref={rootRef} className="relative max-w-md">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-xl border border-border/70 bg-white px-4 py-3 text-left text-sm shadow-sm transition-colors hover:bg-muted/20"
        >
          <span className={cn(!prefs.dayStartTimes.length && "text-muted-foreground")}>
            {label}
          </span>
          <ChevronDown
            className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")}
          />
        </button>

        {open && (
          <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-border/70 bg-white py-1 shadow-lg">
            {CURRENT_DAY_START_TIMES.map((time) => {
              const selected = prefs.dayStartTimes.includes(time);
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => toggleDayStartTime(time)}
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors",
                    selected
                      ? "bg-orange-500 text-white"
                      : "text-foreground hover:bg-orange-500 hover:text-white"
                  )}
                >
                  <Square
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      selected ? "fill-white text-white" : "text-muted-foreground"
                    )}
                    strokeWidth={2}
                  />
                  {time}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function CurrentStateMaturitySection() {
  const { prefs, toggleState, updatePrefs } = useCurrentJournalPrefs();
  const stageLabel = getMaturityStageLabel(prefs.maturityScore);

  return (
    <div className={SECTION_SHELL}>
      <h2 className="text-lg font-bold text-foreground">Where you are today</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Set your current state and doctrinal maturity — they shape every nudge in your journal.
      </p>

      <div className="mt-6">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Select your state
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CURRENT_STATE_OPTIONS.map((state) => {
            const selected = prefs.currentState === state.value;
            return (
              <button
                key={state.value}
                type="button"
                onClick={() => toggleState(state.value)}
                className={cn(
                  "flex flex-col items-center justify-center rounded-xl border bg-white px-2 py-4 shadow-sm transition-all",
                  selected
                    ? "border-orange-400 bg-orange-50/60 ring-1 ring-orange-200/80"
                    : "border-border/50 hover:border-border"
                )}
              >
                <span className="text-2xl" aria-hidden>
                  {state.emoji}
                </span>
                <p className="mt-2 text-xs font-medium text-foreground">{state.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-border/50 bg-white p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Maturity level
          </p>
          <p className="text-sm font-semibold tabular-nums text-sky-600">
            {prefs.maturityScore} / 10 · {stageLabel}
          </p>
        </div>
        <Slider
          value={[prefs.maturityScore]}
          onValueChange={([value]) => updatePrefs({ maturityScore: value })}
          min={1}
          max={10}
          step={1}
          className="[&_[role=slider]]:h-3.5 [&_[role=slider]]:w-3.5 [&_[role=slider]]:border-[#3F3697]/30"
        />
      </div>
    </div>
  );
}

export function CurrentCheckInSection() {
  const { toast } = useToast();
  const [mode, setMode] = useState<CheckInMode>("idle");
  const [seconds, setSeconds] = useState(0);
  const [saving, setSaving] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const secondsRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const videoPreviewRef = useRef<HTMLVideoElement>(null);

  const stopStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoPreviewRef.current) {
      videoPreviewRef.current.srcObject = null;
    }
  };

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const resetRecording = () => {
    clearTimer();
    stopStream();
    recorderRef.current = null;
    chunksRef.current = [];
    secondsRef.current = 0;
    setSeconds(0);
    setMode("idle");
  };

  useEffect(() => {
    return () => {
      clearTimer();
      stopStream();
      if (recorderRef.current?.state === "recording") {
        recorderRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (mode === "video" && videoPreviewRef.current && streamRef.current) {
      videoPreviewRef.current.srcObject = streamRef.current;
    }
  }, [mode]);

  const saveCheckIn = async (type: "voice" | "video", duration: number, blob: Blob) => {
    setSaving(true);
    try {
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
    } catch {
      toast({
        title: "Could not save check-in",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const startRecording = async (type: "voice" | "video") => {
    try {
      const stream = await requestPlannerMediaStream(type);

      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = async () => {
        const duration = secondsRef.current;
        const mimeType = type === "voice" ? "audio/webm" : "video/webm";
        const blob = new Blob(chunksRef.current, { type: mimeType });
        stopStream();
        clearTimer();
        setMode("idle");
        if (blob.size > 0 && duration > 0) {
          await saveCheckIn(type, duration, blob);
        }
        secondsRef.current = 0;
        setSeconds(0);
        recorderRef.current = null;
        chunksRef.current = [];
      };

      recorderRef.current = recorder;
      recorder.start();
      setMode(type);
      secondsRef.current = 0;
      setSeconds(0);
      timerRef.current = setInterval(() => {
        secondsRef.current += 1;
        setSeconds(secondsRef.current);
      }, 1000);
    } catch (err) {
      resetRecording();
      const { title, description } = plannerMediaErrorMessage(err, type);
      toast({ title, description, variant: "destructive" });
    }
  };

  const stopRecording = () => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.stop();
    } else {
      resetRecording();
    }
  };

  return (
    <div className={SECTION_SHELL}>
      <h2 className="text-lg font-bold text-foreground">Today&apos;s check-in (voice/video)</h2>
      <p className="mt-2 mb-5 text-sm leading-relaxed text-muted-foreground">
        Capture how it&apos;s going right now — voice or video, honest and unfiltered.
      </p>

      {mode === "idle" ? (
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => startRecording("voice")}
            className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-white px-5 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-muted/30 disabled:opacity-60"
          >
            <Mic className="h-4 w-4" />
            Voice check-in
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => startRecording("video")}
            className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-white px-5 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-muted/30 disabled:opacity-60"
          >
            <Video className="h-4 w-4" />
            Video check-in
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-border/60 bg-white p-4">
          {mode === "video" ? (
            <video
              ref={videoPreviewRef}
              autoPlay
              muted
              playsInline
              className="mb-4 aspect-video w-full max-w-md rounded-lg bg-black object-cover"
            />
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
              </span>
              Recording {mode === "voice" ? "voice" : "video"} · {formatRecordingDuration(seconds)}
            </span>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={stopRecording}
              disabled={saving}
              className="gap-2"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              {saving ? "Saving..." : "Stop & save"}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetRecording}
              disabled={saving}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export function CurrentJournalNoteSection() {
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();
  const { prefs } = useCurrentJournalPrefs();

  const handleSave = async () => {
    const trimmed = note.trim();
    if (!trimmed) {
      toast({
        title: "Write something first",
        description: "What's true for you right now? Even one line counts.",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    try {
      const tag = prefs.wlbCategory ?? "soul";
      const tagLabel = tag.charAt(0).toUpperCase() + tag.slice(1);
      const title = `${tagLabel} · ${format(new Date(), "MMM d, h:mm a")}`;
      await journalApi.create(trimmed, title);
      void invalidateJournalList();
      setNote("");
      toast({
        title: "Journal note saved",
        description: `Timestamped and tagged to ${tagLabel}.`,
      });
    } catch {
      toast({
        title: "Could not save note",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Pencil className="h-5 w-5 text-[#3F3697]" strokeWidth={2.25} />
        <h2 className="text-lg font-bold text-[#3F3697]">Write a journal note</h2>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
        Each note is timestamped and tagged to Soul. The Coordinator reads your present-reality
        notes to weave Past → Present → Future.
      </p>
      <Textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="What's true for you right now? Even one line counts."
        className="min-h-[160px] resize-y rounded-xl border-[#3F3697]/80 bg-white text-sm leading-relaxed shadow-none focus-visible:border-[#3F3697] focus-visible:ring-[#3F3697]/20"
      />
      <div className="mt-4 flex justify-end">
        <Button
          type="button"
          onClick={() => void handleSave()}
          disabled={saving}
          className="rounded-xl bg-[#3F3697] px-5 font-medium text-white hover:bg-[#352f85]"
        >
          {saving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            "Save journal note"
          )}
        </Button>
      </div>
    </div>
  );
}

export function CurrentPerspectiveLensSection() {
  const { prefs, toggleLens } = useCurrentJournalPrefs();
  const activePrompt = getPerspectivePrompt(prefs.activeLens);

  return (
    <div className="w-full min-w-0">
      <h2 className="text-xl font-bold text-foreground sm:text-2xl">
        Which lens are you writing through today?
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
        Your perspective choice carries across Story, Journal, and Future.
      </p>

      <div className="mt-6 w-full min-w-0">
        <div className="w-full min-w-0 rounded-2xl bg-muted/50 p-2 sm:p-2.5">
          <div className="flex w-full min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-1.5 sm:overflow-visible [&::-webkit-scrollbar]:hidden">
            {CURRENT_PERSPECTIVE_LENSES.map((lens) => {
              const selected = prefs.activeLens === lens.id;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => toggleLens(lens.id)}
                  className={cn(
                    "flex min-w-[4.5rem] flex-1 items-center justify-center gap-1.5 rounded-xl px-2 py-3 text-sm font-medium transition-all sm:min-w-0 sm:gap-2 sm:px-4 sm:py-3.5 sm:text-base",
                    selected
                      ? "bg-white text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-white/60 hover:text-foreground"
                  )}
                >
                  <span className="text-lg leading-none sm:text-xl" aria-hidden>
                    {lens.emoji}
                  </span>
                  <span className="whitespace-nowrap">{lens.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-sm text-muted-foreground sm:text-base">{activePrompt}</p>
      </div>
    </div>
  );
}
