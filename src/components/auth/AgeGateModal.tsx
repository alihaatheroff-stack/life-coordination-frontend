import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const AGE_GATE_KEY = "lc_age_gate_passed";
const PARENTAL_KEY = "lc_parental_consent";

export function isAgeGatePassed(): boolean {
  return localStorage.getItem(AGE_GATE_KEY) === "true";
}

export function clearAgeGate() {
  localStorage.removeItem(AGE_GATE_KEY);
  localStorage.removeItem(PARENTAL_KEY);
}

interface AgeGateModalProps {
  open: boolean;
  onPassed: () => void;
  onClose: () => void;
}

export function AgeGateModal({ open, onPassed, onClose }: AgeGateModalProps) {
  const currentYear = new Date().getFullYear();
  const [birthYear, setBirthYear] = useState("");
  const [parentalConsent, setParentalConsent] = useState(false);
  const [error, setError] = useState("");

  const parsedYear = Number(birthYear);
  const showParental =
    birthYear.length === 4 &&
    parsedYear >= 1900 &&
    currentYear - parsedYear < 18;

  const handleContinue = () => {
    const year = Number(birthYear);
    if (!year || year < 1900 || year > currentYear) {
      setError("Please enter a valid birth year");
      return;
    }

    const age = currentYear - year;
    if (age < 13) {
      setError("You must be at least 13 to use this platform");
      return;
    }

    if (age < 18 && !parentalConsent) {
      setError("Parental consent is required for users under 18");
      return;
    }

    localStorage.setItem(AGE_GATE_KEY, "true");
    if (age < 18) {
      localStorage.setItem(PARENTAL_KEY, "true");
    }
    setError("");
    onPassed();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Before you continue</DialogTitle>
          <DialogDescription>
            We need to confirm your age before showing any content.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="birth-year">Birth year</Label>
            <Input
              id="birth-year"
              type="number"
              placeholder="e.g. 1995"
              value={birthYear}
              onChange={(e) => setBirthYear(e.target.value)}
            />
          </div>

          {showParental && (
            <div className="flex items-start gap-2 rounded-lg border p-3">
              <Checkbox
                id="parental"
                checked={parentalConsent}
                onCheckedChange={(v) => setParentalConsent(v === true)}
              />
              <Label htmlFor="parental" className="text-sm leading-snug">
                I confirm that my parent or guardian has given consent for me
                to use Life Coordination.
              </Label>
            </div>
          )}

          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleContinue}>Continue</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
