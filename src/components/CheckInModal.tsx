import { useState } from "react";
import { checkInApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { CalendarCheck, Zap, BookOpen, HeartHandshake } from "lucide-react";

const MOOD_LABELS = ["", "😢", "😞", "😕", "😐", "🙂", "😊", "😄", "😁", "🤩", "🌟"];

const CATEGORY_FIELDS = [
  { key: "spiritScore",        label: "Spirit",        emoji: "🙏" },
  { key: "soulScore",          label: "Soul",           emoji: "🧠" },
  { key: "bodyScore",          label: "Body",           emoji: "💪" },
  { key: "careerScore",        label: "Career",         emoji: "💼" },
  { key: "financeScore",       label: "Finance",        emoji: "💰" },
  { key: "familyScore",        label: "Family",         emoji: "👨‍👩‍👧" },
  { key: "relativesScore",     label: "Relatives",      emoji: "🤝" },
  { key: "acquaintancesScore", label: "Acquaintances",  emoji: "👥" },
  { key: "advocateScore",      label: "Advocate",       emoji: "🕊️" },
  { key: "environmentScore",   label: "Environment",    emoji: "🌿" },
] as const;

type CategoryKey = typeof CATEGORY_FIELDS[number]["key"];

interface CheckInModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function CheckInModal({ open, onOpenChange, onSuccess }: CheckInModalProps) {
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  const [mood, setMood] = useState(5);
  const [energy, setEnergy] = useState(5);
  const [workHours, setWorkHours] = useState(8);
  const [personalHours, setPersonalHours] = useState(4);
  const [prayed, setPrayed] = useState(false);
  const [readBible, setReadBible] = useState(false);
  const [note, setNote] = useState("");
  const [catScores, setCatScores] = useState<Record<CategoryKey, number>>({
    spiritScore: 5, soulScore: 5, bodyScore: 5, careerScore: 5, financeScore: 5,
    familyScore: 5, relativesScore: 5, acquaintancesScore: 5, advocateScore: 5, environmentScore: 5,
  });

  const STEPS = ["Mood & Energy", "Time Today", "Life Areas", "Habits & Note"];

  const resetForm = () => {
    setStep(0);
    setMood(5); setEnergy(5); setWorkHours(8); setPersonalHours(4);
    setPrayed(false); setReadBible(false); setNote("");
    setCatScores({
      spiritScore: 5, soulScore: 5, bodyScore: 5, careerScore: 5, financeScore: 5,
      familyScore: 5, relativesScore: 5, acquaintancesScore: 5, advocateScore: 5, environmentScore: 5,
    });
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      await checkInApi.create({
        mood,
        energy,
        workHoursToday: workHours,
        personalHoursToday: personalHours,
        ...catScores,
        ...(note.trim() && { note: note.trim() }),
      });
      toast({ title: "Check-in saved ✅", description: "Your daily check-in has been recorded." });
      onOpenChange(false);
      resetForm();
      onSuccess?.();
    } catch (err: any) {
      const msg = err?.response?.data?.message ?? "Please try again.";
      toast({ title: "Could not save check-in", description: msg, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const sliderTrackColor = (val: number) => {
    if (val >= 8) return "text-emerald-600 dark:text-emerald-400";
    if (val >= 5) return "text-sky-600 dark:text-sky-400";
    if (val >= 3) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) resetForm(); }}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <CalendarCheck className="h-5 w-5 text-sky-500" /> Daily Check-In
          </DialogTitle>
        </DialogHeader>

        {/* Step indicator */}
        <div className="flex gap-1.5 mb-4">
          {STEPS.map((label, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={cn(
                "flex-1 text-xs py-1 rounded-full font-medium transition-colors",
                i === step
                  ? "bg-sky-500 text-white"
                  : i < step
                  ? "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Step 0: Mood & Energy */}
        {step === 0 && (
          <div className="space-y-6 py-2">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">How's your mood?</label>
                <span className={`text-2xl font-bold ${sliderTrackColor(mood)}`}>
                  {MOOD_LABELS[mood]} {mood}/10
                </span>
              </div>
              <Slider value={[mood]} onValueChange={([v]) => setMood(v)} min={1} max={10} step={1} />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Low</span><span>High</span>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Energy level?</label>
                <span className={`text-lg font-bold flex items-center gap-1 ${sliderTrackColor(energy)}`}>
                  <Zap className="h-4 w-4" /> {energy}/10
                </span>
              </div>
              <Slider value={[energy]} onValueChange={([v]) => setEnergy(v)} min={1} max={10} step={1} />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Drained</span><span>Energised</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Time */}
        {step === 1 && (
          <div className="space-y-6 py-2">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Work hours today</label>
                <span className="text-lg font-bold text-sky-600 dark:text-sky-400">{workHours}h</span>
              </div>
              <Slider value={[workHours]} onValueChange={([v]) => setWorkHours(v)} min={0} max={16} step={0.5} />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0h</span><span>16h</span>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Personal hours today</label>
                <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{personalHours}h</span>
              </div>
              <Slider value={[personalHours]} onValueChange={([v]) => setPersonalHours(v)} min={0} max={16} step={0.5} />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0h</span><span>16h</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Work + Personal = {(workHours + personalHours).toFixed(1)}h of your day tracked
            </p>
          </div>
        )}

        {/* Step 2: Category scores */}
        {step === 2 && (
          <div className="space-y-3 py-2 max-h-[52vh] overflow-y-auto pr-1">
            <p className="text-xs text-muted-foreground">Rate each area of your life today (1–10):</p>
            {CATEGORY_FIELDS.map(({ key, label, emoji }) => (
              <div key={key} className="flex items-center gap-3">
                <span className="text-base w-6">{emoji}</span>
                <span className="text-sm w-24 shrink-0">{label}</span>
                <div className="flex-1">
                  <Slider
                    value={[catScores[key]]}
                    onValueChange={([v]) => setCatScores((p) => ({ ...p, [key]: v }))}
                    min={1} max={10} step={1}
                  />
                </div>
                <span className={`text-sm font-bold w-8 text-right ${sliderTrackColor(catScores[key])}`}>
                  {catScores[key]}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Step 3: Habits & Note */}
        {step === 3 && (
          <div className="space-y-4 py-2">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-sky-100 dark:bg-sky-950/40 rounded-lg">
                  <HeartHandshake className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                </div>
                <label className="text-sm font-medium">Did you pray today?</label>
              </div>
              <Switch checked={prayed} onCheckedChange={setPrayed} />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-emerald-100 dark:bg-emerald-950/40 rounded-lg">
                  <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <label className="text-sm font-medium">Did you read the Bible?</label>
              </div>
              <Switch checked={readBible} onCheckedChange={setReadBible} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block text-muted-foreground">
                Optional note for today
              </label>
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Anything on your heart today..."
                className="min-h-[80px] text-sm"
                maxLength={500}
              />
              <p className="text-xs text-muted-foreground text-right mt-1">{note.length}/500</p>
            </div>
          </div>
        )}

        <DialogFooter className="gap-2 mt-2">
          {step > 0 && (
            <Button variant="outline" onClick={() => setStep((s) => s - 1)} disabled={saving}>
              Back
            </Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)} className="bg-sky-600 hover:bg-sky-700 text-white">
              Next →
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 text-white">
              {saving ? "Saving..." : "Submit Check-In ✅"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
