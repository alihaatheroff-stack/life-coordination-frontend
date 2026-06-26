import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  WHY_HERE_SUGGESTIONS,
  emojiForWhyHere,
} from "@/constants/registrationGuide";
import { registrationSavedLabelClass } from "@/components/registration/registrationCardStyles";

interface WhyHereInputProps {
  value: string;
  onChange: (value: string) => void;
  onEnter?: () => void;
}

export function WhyHereInput({ value, onChange, onEnter }: WhyHereInputProps) {
  const trimmed = value.trim();
  const previewEmoji = trimmed ? emojiForWhyHere(trimmed) : "💫";

  return (
    <div className="space-y-6">
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && trimmed) onEnter?.();
          }}
          placeholder="Type one word..."
          autoFocus
          className={cn(
            "w-full bg-transparent border-0 border-b-2 border-primary/25",
            "text-3xl md:text-4xl font-display font-semibold text-center text-foreground",
            "placeholder:text-muted-foreground/40 placeholder:font-normal",
            "pb-3 pt-2 focus:outline-none focus:border-primary transition-colors",
            "caret-primary"
          )}
        />
      </div>

      <AnimatePresence>
        {trimmed && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="text-center text-base text-muted-foreground"
          >
            You&apos;re here for{" "}
            <span className="font-semibold text-primary capitalize">{trimmed}</span>{" "}
            <span className="text-xl leading-none align-middle">{previewEmoji}</span>
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap justify-center gap-2">
        {WHY_HERE_SUGGESTIONS.map(({ word, emoji }) => {
          const selected = trimmed.toLowerCase() === word.toLowerCase();
          return (
          <button
            key={word}
            type="button"
            onClick={() => onChange(word)}
            className={cn(
              "relative inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all",
              "hover:shadow-sm hover:border-primary/40",
              selected
                ? "border-primary/35 bg-primary/5 text-primary shadow-sm ring-1 ring-primary/15 pr-9"
                : "border-border/50 bg-card/40 text-muted-foreground hover:border-primary/25 hover:text-foreground"
            )}
          >
            {selected && (
              <span className="absolute right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-3 w-3" />
              </span>
            )}
            <span>{emoji}</span>
            {word}
          </button>
        );
        })}
      </div>
      {trimmed && (
        <p className={cn(registrationSavedLabelClass, "text-center mt-1")}>Your answer</p>
      )}
    </div>
  );
}
