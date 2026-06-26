import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { savePreciseMomentToStore } from "@/lib/preciseMoments";

const ACCENT = "#3F3697";
const NOTES_MAX_LINES = 8;

export interface PreciseMomentData {
  title: string;
  whatsGoingToHappen: string;
  who: string;
  where: string;
  notes: string;
  capturedAt: string;
}

function preciseMomentKey(capturedAt: string) {
  return `lc-precise-moment:${capturedAt}`;
}

function countLines(text: string) {
  if (!text) return 1;
  return text.split("\n").length;
}

export function loadPreciseMoment(capturedAt: string): PreciseMomentData | null {
  try {
    const raw = localStorage.getItem(preciseMomentKey(capturedAt));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function savePreciseMoment(data: PreciseMomentData) {
  savePreciseMomentToStore(data);
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
      {children}
    </span>
  );
}

interface PreciseMomentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  capturedAt: string;
  onSaved?: () => void;
}

export function PreciseMomentDialog({
  open,
  onOpenChange,
  capturedAt,
  onSaved,
}: PreciseMomentDialogProps) {

  const [title, setTitle] = useState("");
  const [whatsGoingToHappen, setWhatsGoingToHappen] = useState("");
  const [who, setWho] = useState("");
  const [where, setWhere] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!open) return;
    const existing = loadPreciseMoment(capturedAt);
    if (existing) {
      setTitle(existing.title);
      setWhatsGoingToHappen(existing.whatsGoingToHappen);
      setWho(existing.who);
      setWhere(existing.where);
      setNotes(existing.notes);
      return;
    }
    setTitle("");
    setWhatsGoingToHappen("");
    setWho("");
    setWhere("");
    setNotes("");
  }, [open, capturedAt]);

  const noteLines = countLines(notes);

  const handleNotesChange = (value: string) => {
    const lines = value.split("\n");
    if (lines.length <= NOTES_MAX_LINES) {
      setNotes(value);
    } else {
      setNotes(lines.slice(0, NOTES_MAX_LINES).join("\n"));
    }
  };

  const handleSave = () => {
    savePreciseMoment({
      title,
      whatsGoingToHappen,
      who,
      where,
      notes,
      capturedAt,
    });
    onSaved?.();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl gap-0 overflow-hidden p-0 sm:rounded-xl">
        <div className="space-y-5 p-6 pb-4">
          <DialogHeader className="space-y-2 pr-8 text-left">
            <DialogTitle className="text-base font-bold leading-snug text-foreground">
              Precise moment — {capturedAt}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Capture everything for this exact second so nothing is skipped.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <FieldLabel>Title</FieldLabel>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Write your title"
                className="h-10 rounded-lg border-border/70"
              />
            </div>

            <div className="space-y-1.5">
              <FieldLabel>What&apos;s going to happen</FieldLabel>
              <Textarea
                value={whatsGoingToHappen}
                onChange={(e) => setWhatsGoingToHappen(e.target.value)}
                placeholder="Describe what's going to happen"
                rows={3}
                className="min-h-[72px] resize-none rounded-lg border-border/70"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <FieldLabel>Who</FieldLabel>
                <Input
                  value={who}
                  onChange={(e) => setWho(e.target.value)}
                  placeholder="People involved"
                  className="h-10 rounded-lg border-border/70"
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel>Where</FieldLabel>
                <Input
                  value={where}
                  onChange={(e) => setWhere(e.target.value)}
                  placeholder="Location"
                  className="h-10 rounded-lg border-border/70"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <FieldLabel>Notes / Prompt</FieldLabel>
                <span className="text-[10px] font-medium tabular-nums text-muted-foreground">
                  {noteLines} / {NOTES_MAX_LINES} lines
                </span>
              </div>
              <Textarea
                value={notes}
                onChange={(e) => handleNotesChange(e.target.value)}
                placeholder="Write your notes or prompts"
                rows={5}
                className={cn(
                  "min-h-[120px] resize-none rounded-lg border-border/70",
                  "focus-visible:ring-[#3F3697]/30"
                )}
              />
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 border-t border-border/60 bg-muted/20 px-6 py-4 sm:justify-end">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            className="text-white hover:opacity-90"
            style={{ backgroundColor: ACCENT }}
          >
            Save moment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
