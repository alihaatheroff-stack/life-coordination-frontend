import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const REGISTRATION_WELCOME_REDIRECT_MS = 3200;

const REDIRECT_S = REGISTRATION_WELCOME_REDIRECT_MS / 1000;
const RUN_EASE = [0.4, 0, 0.2, 1] as const;
const CHAR_SIZE_PX = 72;

const STATUS_MESSAGES = [
  "Opening your dashboard…",
  "Setting up your space…",
  "Preparing your journey…",
] as const;

interface RegistrationRunnerTrackProps {
  reducedMotion?: boolean | null;
  className?: string;
}

const limbTransition = {
  duration: 0.26,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

function RunningMascot({ animate, sizeClass }: { animate: boolean; sizeClass: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      className={cn(sizeClass, "drop-shadow-xl")}
      aria-hidden
    >
      <defs>
        <linearGradient id="runner-shirt" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(260 45% 45%)" />
        </linearGradient>
        <linearGradient id="runner-skin" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE8D6" />
          <stop offset="100%" stopColor="#F5C4A8" />
        </linearGradient>
      </defs>

      <motion.ellipse
        cx="36"
        cy="67"
        rx="14"
        ry="3.5"
        fill="hsl(var(--foreground) / 0.1)"
        animate={animate ? { rx: [14, 9, 14], opacity: [0.14, 0.05, 0.14] } : undefined}
        transition={limbTransition}
      />

      <motion.g
        animate={animate ? { y: [0, -6, 0] } : undefined}
        transition={limbTransition}
      >
        <g transform="translate(36 38) rotate(10) translate(-36 -38)">
          <motion.g
            animate={animate ? { rotate: [-38, 42, -38] } : undefined}
            transition={limbTransition}
            style={{ transformOrigin: "28px 46px", transformBox: "fill-box" as const }}
          >
            <rect x="25" y="46" width="7" height="16" rx="3.5" fill="hsl(245 45% 28%)" stroke="hsl(245 45% 20%)" strokeWidth="1" />
            <ellipse cx="28.5" cy="63" rx="5.5" ry="3" fill="hsl(245 45% 22%)" stroke="hsl(245 45% 18%)" strokeWidth="0.8" />
          </motion.g>

          <motion.g
            animate={animate ? { rotate: [32, -28, 32] } : undefined}
            transition={limbTransition}
            style={{ transformOrigin: "30px 40px", transformBox: "fill-box" as const }}
          >
            <rect x="27" y="40" width="6" height="12" rx="3" fill="url(#runner-skin)" stroke="#E8A882" strokeWidth="0.8" />
          </motion.g>

          <ellipse cx="36" cy="44" rx="11" ry="10" fill="url(#runner-shirt)" stroke="hsl(245 55% 28%)" strokeWidth="1.2" />
          <ellipse cx="36" cy="43" rx="8" ry="6" fill="hsl(var(--primary-foreground) / 0.12)" />

          <circle cx="36" cy="44" r="5" fill="hsl(var(--accent))" stroke="hsl(38 80% 42%)" strokeWidth="0.8" />
          <line x1="36" y1="41" x2="36" y2="47" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="33" y1="44" x2="39" y2="44" stroke="white" strokeWidth="1.4" strokeLinecap="round" />

          <motion.g
            animate={animate ? { rotate: [42, -38, 42] } : undefined}
            transition={limbTransition}
            style={{ transformOrigin: "42px 46px", transformBox: "fill-box" as const }}
          >
            <rect x="39" y="46" width="7" height="16" rx="3.5" fill="hsl(245 45% 28%)" stroke="hsl(245 45% 20%)" strokeWidth="1" />
            <ellipse cx="42.5" cy="63" rx="5.5" ry="3" fill="hsl(245 45% 22%)" stroke="hsl(245 45% 18%)" strokeWidth="0.8" />
          </motion.g>

          <motion.g
            animate={animate ? { rotate: [-32, 28, -32] } : undefined}
            transition={limbTransition}
            style={{ transformOrigin: "44px 40px", transformBox: "fill-box" as const }}
          >
            <rect x="41" y="40" width="6" height="12" rx="3" fill="url(#runner-skin)" stroke="#E8A882" strokeWidth="0.8" />
          </motion.g>
        </g>

        <circle cx="36" cy="22" r="17" fill="url(#runner-skin)" stroke="#E8A882" strokeWidth="1.2" />
        <path
          d="M 22 18 Q 24 8 36 6 Q 48 8 50 18 Q 48 14 36 13 Q 24 14 22 18 Z"
          fill="hsl(245 45% 28%)"
          stroke="hsl(245 45% 22%)"
          strokeWidth="0.8"
        />

        <circle cx="21" cy="24" r="4" fill="#F5C4A8" stroke="#E8A882" strokeWidth="0.6" />
        <circle cx="51" cy="24" r="4" fill="#F5C4A8" stroke="#E8A882" strokeWidth="0.6" />

        <ellipse cx="26" cy="27" rx="4" ry="2.2" fill="hsl(var(--sanctuary-rose) / 0.4)" />
        <ellipse cx="46" cy="27" rx="4" ry="2.2" fill="hsl(var(--sanctuary-rose) / 0.4)" />

        <ellipse cx="29" cy="23" rx="4.2" ry="5" fill="white" stroke="hsl(245 30% 80%)" strokeWidth="0.6" />
        <ellipse cx="43" cy="23" rx="4.2" ry="5" fill="white" stroke="hsl(245 30% 80%)" strokeWidth="0.6" />
        <circle cx="30" cy="24" r="2.2" fill="hsl(245 40% 20%)" />
        <circle cx="44" cy="24" r="2.2" fill="hsl(245 40% 20%)" />
        <circle cx="30.8" cy="22.8" r="0.9" fill="white" />
        <circle cx="44.8" cy="22.8" r="0.9" fill="white" />

        <path
          d="M 30 30 Q 36 34 42 30"
          fill="none"
          stroke="hsl(245 35% 30%)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  );
}

export function RegistrationRunnerTrack({
  reducedMotion,
  className,
}: RegistrationRunnerTrackProps) {
  const animate = !reducedMotion;
  const trackRef = useRef<HTMLDivElement>(null);
  const [runDistance, setRunDistance] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useLayoutEffect(() => {
    const node = trackRef.current;
    if (!node) return;

    const measure = () => {
      setRunDistance(Math.max(0, node.clientWidth - CHAR_SIZE_PX));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!animate) return;
    const interval = setInterval(() => {
      setMessageIndex((i) => (i + 1) % STATUS_MESSAGES.length);
    }, 1100);
    return () => clearInterval(interval);
  }, [animate]);

  const canRun = animate && runDistance > 0;
  const charClass = "h-[4.5rem] w-[4.5rem]";

  return (
    <div className={cn("w-full space-y-4", className)}>
      <div
        ref={trackRef}
        className="relative mx-auto h-[5.75rem] w-full max-w-[320px]"
      >
        {/* finish flag */}
        <div
          className="absolute bottom-[0.85rem] right-0 flex flex-col items-center gap-0.5"
          aria-hidden
        >
          <div className="h-5 w-7 rounded-sm bg-gradient-to-br from-[hsl(var(--sanctuary-teal))] to-primary shadow-sm" />
          <div className="h-6 w-0.5 rounded-full bg-muted-foreground/30" />
        </div>

        {/* road track */}
        <div className="absolute inset-x-0 bottom-2 h-3 overflow-hidden rounded-full bg-muted/90 shadow-[inset_0_1px_3px_hsl(var(--foreground)/0.08)] ring-1 ring-border/50">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, transparent 0, transparent 10px, hsl(var(--foreground) / 0.07) 10px, hsl(var(--foreground) / 0.07) 16px)",
            }}
          />
        </div>

        {/* progress fill */}
        <div className="absolute inset-x-0 bottom-2 h-3 overflow-hidden rounded-full">
          <motion.div
            className="relative h-full rounded-full bg-gradient-to-r from-primary via-[hsl(var(--sanctuary-teal))] to-[hsl(var(--sanctuary-purple))]"
            initial={{ width: animate ? "0%" : "100%" }}
            animate={{ width: "100%" }}
            transition={
              animate ? { duration: REDIRECT_S, ease: RUN_EASE } : { duration: 0 }
            }
          >
            {animate && (
              <motion.div
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "400%" }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              />
            )}
          </motion.div>
        </div>

        {/* runner — synced with progress bar (single run to finish) */}
        <motion.div
          className="absolute bottom-0 left-0"
          initial={{ x: 0 }}
          animate={{ x: canRun ? runDistance : runDistance * 0.85 }}
          transition={
            canRun
              ? { duration: REDIRECT_S, ease: RUN_EASE }
              : { duration: 0 }
          }
        >
          {animate && (
            <div className="pointer-events-none absolute -left-8 top-1/2 flex -translate-y-1/2 flex-col gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="block h-0.5 rounded-full bg-primary/25"
                  style={{ width: 12 - i * 2 }}
                  animate={{ opacity: [0, 0.7, 0], x: [4, -2, -8] }}
                  transition={{
                    duration: 0.45,
                    repeat: Infinity,
                    delay: i * 0.08,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
          )}

          <div className="relative">
            {animate && (
              <motion.div
                className="absolute -inset-2 rounded-full bg-[hsl(var(--sanctuary-teal))]/20 blur-md"
                animate={{ opacity: [0.3, 0.55, 0.3], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            <RunningMascot animate={animate} sizeClass={charClass} />
          </div>
        </motion.div>
      </div>

      <motion.p
        key={messageIndex}
        initial={animate ? { opacity: 0, y: 4 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="text-center text-sm text-muted-foreground"
      >
        {STATUS_MESSAGES[messageIndex]}
      </motion.p>
    </div>
  );
}
