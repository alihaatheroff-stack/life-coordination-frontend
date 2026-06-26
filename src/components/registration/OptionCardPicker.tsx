import { Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { optionItemVariants } from "@/components/registration/registrationMotion";
import {
  registrationCardSelectedClass,
  registrationCardUnselectedClass,
  registrationSavedLabelClass,
} from "@/components/registration/registrationCardStyles";

export interface PickerOption {
  value: string;
  label: string;
  emoji?: string;
  description?: string;
}

interface OptionCardPickerProps {
  options: PickerOption[];
  value: string;
  onChange: (value: string) => void;
  layout?: "list" | "grid";
  /** When set, fires after selection (for auto-advance flows). */
  onSelect?: (value: string) => void;
  /** Max height for the scroll area (default 400px). Ignored when flat is true. */
  maxHeight?: string;
  /** Render all options without an inner scroll container (for nested scroll layouts). */
  flat?: boolean;
  /** Tighter list cards (faith bundle scroll layout). */
  compact?: boolean;
  /** Group list options under A–Z letter headers (list layout only). */
  groupByAlphabet?: boolean;
}

function groupOptionsByLetter(options: PickerOption[]): Record<string, PickerOption[]> {
  return options.reduce<Record<string, PickerOption[]>>((acc, option) => {
    const letter = option.label.charAt(0).toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(option);
    return acc;
  }, {});
}

export function OptionCardPicker({
  options,
  value,
  onChange,
  layout = "list",
  onSelect,
  maxHeight = "400px",
  flat = false,
  compact = false,
  groupByAlphabet = false,
}: OptionCardPickerProps) {
  const reducedMotion = useReducedMotion();
  const hasSavedAnswer = Boolean(value);

  const renderOption = (opt: PickerOption, i: number) => {
    const selected = value === opt.value;
    return (
      <motion.button
        key={opt.value}
        type="button"
        custom={i}
        variants={reducedMotion ? undefined : optionItemVariants}
        initial={reducedMotion || (hasSavedAnswer && selected) ? false : "hidden"}
        animate={reducedMotion ? undefined : "show"}
        whileTap={reducedMotion ? undefined : { scale: 0.99 }}
        onClick={() => {
          onChange(opt.value);
          onSelect?.(opt.value);
        }}
        aria-pressed={selected}
        className={cn(
          "relative w-full text-left rounded-2xl border transition-all duration-200",
          layout === "grid"
            ? "flex flex-col items-center justify-center text-center px-3 py-5 min-h-[100px]"
            : cn(
                "flex items-center gap-3",
                compact ? "px-4 py-3 rounded-xl" : "px-4 py-4"
              ),
          compact && layout === "list" && "rounded-xl",
          selected ? registrationCardSelectedClass : registrationCardUnselectedClass
        )}
      >
        {selected && (
          <motion.span
            initial={reducedMotion ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            className={cn(
              "absolute flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground",
              layout === "grid" ? "top-2 right-2" : "top-3 right-3"
            )}
          >
            <Check className="h-3.5 w-3.5" />
          </motion.span>
        )}

        {opt.emoji && (
          <motion.span
            animate={selected && !reducedMotion ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
            className={cn(
              "leading-none select-none",
              layout === "grid" ? "text-3xl mb-2" : "text-2xl shrink-0"
            )}
          >
            {opt.emoji}
          </motion.span>
        )}

        <div className={cn(layout === "grid" ? "px-1" : "flex-1 min-w-0 pr-6")}>
          <p
            className={cn(
              "font-semibold text-sm leading-snug",
              selected && "text-primary"
            )}
          >
            {opt.label}
          </p>
          {opt.description && (
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
              {opt.description}
            </p>
          )}
          {selected && hasSavedAnswer && (
            <p className={registrationSavedLabelClass}>Your answer</p>
          )}
        </div>
      </motion.button>
    );
  };

  const list =
    groupByAlphabet && layout === "list" ? (
      (() => {
        const byLetter = groupOptionsByLetter(options);
        const letters = Object.keys(byLetter).sort();
        return (
          <div className={cn(flat ? "py-1" : "px-3 py-2", "flex flex-col gap-5")}>
            {letters.map((letter) => (
              <div key={letter} className="min-w-0">
                <div className="mb-2.5" aria-hidden>
                  <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg border border-border/70 bg-muted/80 px-2 text-sm font-bold leading-none text-foreground shadow-sm">
                    {letter}
                  </span>
                </div>
                <div className="flex min-w-0 flex-col gap-2.5 pl-1">
                  {byLetter[letter].map((opt, i) => renderOption(opt, i))}
                </div>
              </div>
            ))}
          </div>
        );
      })()
    ) : (
      <div
        className={cn(
          flat ? "py-1" : "px-3 py-2",
          layout === "grid" ? "grid grid-cols-2 gap-3" : "flex flex-col gap-2.5"
        )}
      >
        {options.map((opt, i) => renderOption(opt, i))}
      </div>
    );

  if (flat) {
    return <div className="w-full">{list}</div>;
  }

  return (
    <div
      className={cn(
        "w-full overflow-y-auto overflow-x-hidden scroll-smooth scrollbar-hide",
        "overscroll-contain"
      )}
      style={{ height: maxHeight, maxHeight, scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {list}
    </div>
  );
}
