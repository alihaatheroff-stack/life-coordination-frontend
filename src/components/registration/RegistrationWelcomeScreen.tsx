import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { RegistrationWelcomeBackground } from "@/components/registration/RegistrationWelcomeBackground";
import {
  RegistrationRunnerTrack,
  REGISTRATION_WELCOME_REDIRECT_MS,
} from "@/components/registration/RegistrationRunnerTrack";

interface RegistrationWelcomeScreenProps {
  className?: string;
}

export function RegistrationWelcomeScreen({ className }: RegistrationWelcomeScreenProps) {
  const reducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setTimeout(
      () => setExiting(true),
      REGISTRATION_WELCOME_REDIRECT_MS - 420
    );
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <div
      className={cn(
        "relative flex min-h-screen items-center justify-center overflow-hidden",
        "bg-gradient-to-br from-background via-primary/[0.03] to-[hsl(var(--sanctuary-teal))]/[0.06]",
        className
      )}
    >
      <RegistrationWelcomeBackground />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
        animate={
          exiting
            ? { opacity: 0, y: -16, scale: 0.97 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{
          duration: exiting ? 0.4 : 0.6,
          ease: exiting ? [0.4, 0, 1, 1] : [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 w-full max-w-lg px-4"
      >
        {/* gradient border */}
        <div className="rounded-2xl bg-gradient-to-br from-primary/20 via-[hsl(var(--sanctuary-teal))]/15 to-[hsl(var(--sanctuary-purple))]/20 p-px shadow-2xl shadow-primary/10">
          <div
            className={cn(
              "rounded-[calc(1rem-1px)] bg-card/90 px-8 py-9 text-center backdrop-blur-xl",
              "md:px-10 md:py-11"
            )}
          >
            <motion.div
              className="space-y-1.5"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-1 flex items-center justify-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/15">
                  <Compass className="h-4 w-4 text-primary" strokeWidth={2} />
                </div>
                <span className="text-xs font-medium uppercase tracking-widest text-primary/70">
                  Life Coordination
                </span>
              </div>

              <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                Welcome to the family
              </h1>

              <p className="text-sm text-muted-foreground md:text-base">
                You&apos;re in — we&apos;re so glad you&apos;re here.
              </p>
            </motion.div>

            <motion.div
              className="mt-8 md:mt-10"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <RegistrationRunnerTrack reducedMotion={reducedMotion} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
