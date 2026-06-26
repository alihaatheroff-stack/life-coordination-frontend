import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RegistrationBottomBarProps {
  progressPercent: number;
  progressLabel: string;
  loading: boolean;
  canContinue: boolean;
  isLastStep: boolean;
  showBack: boolean;
  showSkip: boolean;
  hideContinue?: boolean;
  onContinue: () => void;
  onBack: () => void;
  onSkip: () => void;
}

export function RegistrationBottomBar({
  progressPercent,
  progressLabel,
  loading,
  canContinue,
  isLastStep,
  showBack,
  showSkip,
  hideContinue = false,
  onContinue,
  onBack,
  onSkip,
}: RegistrationBottomBarProps) {
  return (
    <div
      className={cn(
        "fixed bottom-0 inset-x-0 z-20",
        "border-t border-border/50 bg-background/80 backdrop-blur-xl",
        "px-4 pt-3 pb-4 md:pb-5 safe-area-pb"
      )}
    >
      <div className="mx-auto max-w-xl space-y-3">
        <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="font-medium">{progressLabel}</span>
          <span className="tabular-nums">{progressPercent}%</span>
        </div>
        <div className="h-1 rounded-full bg-primary/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary via-[hsl(var(--sanctuary-purple))] to-[hsl(var(--sanctuary-teal))]"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <div className="flex items-center gap-2">
          {showBack && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="shrink-0 h-12 w-12 rounded-xl"
              onClick={onBack}
              disabled={loading}
              aria-label="Go back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}

          {!hideContinue && (
          <Button
            type="button"
            className={cn(
              "flex-1 h-12 text-base font-semibold rounded-xl",
              "bg-gradient-to-r from-primary to-[hsl(var(--sanctuary-teal))]",
              "hover:opacity-95 shadow-lg shadow-primary/20",
              "disabled:opacity-40 disabled:shadow-none"
            )}
            onClick={onContinue}
            disabled={loading || !canContinue}
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : isLastStep ? (
              "Join the Family 🌱"
            ) : (
              <>
                Continue
                <ChevronRight className="ml-1 h-5 w-5" />
              </>
            )}
          </Button>
          )}

          {showSkip && (
            <Button
              type="button"
              variant="ghost"
              className="shrink-0 h-12 px-3 text-muted-foreground text-sm"
              onClick={onSkip}
              disabled={loading}
            >
              Skip
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
