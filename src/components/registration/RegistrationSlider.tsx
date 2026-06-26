import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { getSliderEmojiForValue, getSliderTier } from "@/constants/sliderEmojis";

interface RegistrationSliderProps {
  stepKey: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function RegistrationSlider({
  stepKey,
  value,
  onChange,
  min = 1,
  max = 10,
}: RegistrationSliderProps) {
  const reducedMotion = useReducedMotion();
  const prevValue = useRef(value);
  const direction = value > prevValue.current ? 1 : value < prevValue.current ? -1 : 0;

  useEffect(() => {
    prevValue.current = value;
  }, [value]);

  const { emoji, label } = getSliderEmojiForValue(stepKey, value, min, max);
  const tier = getSliderTier(value, min, max);
  const isHigh = tier >= 3;
  const isLow = tier <= 1;

  return (
    <div className="space-y-5 px-2">
      <div className="flex flex-col items-center justify-center min-h-[108px] gap-1.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${stepKey}-${emoji}`}
            initial={
              reducedMotion
                ? false
                : { scale: 0.4, opacity: 0, rotate: direction > 0 ? -20 : direction < 0 ? 20 : 0 }
            }
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={reducedMotion ? undefined : { scale: 0.4, opacity: 0, rotate: direction > 0 ? 20 : -20 }}
            transition={{ type: "spring", stiffness: 450, damping: 22 }}
            className="flex items-center justify-center"
          >
            <motion.span
              animate={
                reducedMotion
                  ? {}
                  : isHigh
                    ? { y: [0, -10, 0], scale: [1, 1.08, 1] }
                    : isLow
                      ? { y: [0, 4, 2], scale: [1, 0.95, 0.98] }
                      : { y: 0, scale: 1 }
              }
              transition={
                isHigh
                  ? { repeat: Infinity, duration: 1.4, ease: "easeInOut" }
                  : { duration: 0.4, ease: "easeOut" }
              }
              className="text-6xl leading-none select-none block"
              aria-hidden
            >
              {emoji}
            </motion.span>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.p
            key={label}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="text-sm font-medium text-muted-foreground"
          >
            {label}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="text-center h-10 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={value}
            initial={reducedMotion ? false : { scale: 0.7, opacity: 0, y: direction > 0 ? 8 : -8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { scale: 0.7, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className={cn(
              "text-3xl font-bold tabular-nums transition-colors duration-300",
              isHigh ? "text-primary" : isLow ? "text-muted-foreground" : "text-primary/80"
            )}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <Slider
        value={[value]}
        onValueChange={([n]) => onChange(n)}
        min={min}
        max={max}
        step={1}
        className="cursor-pointer"
      />

      <div className="flex justify-between text-[11px] text-muted-foreground/70 px-0.5">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
