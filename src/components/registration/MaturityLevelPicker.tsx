import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MATURITY_LEVELS } from "@/constants/maturityLevels";
import { optionItemVariants } from "@/components/registration/registrationMotion";
import {
  registrationCardSelectedClass,
  registrationCardUnselectedClass,
  registrationSavedLabelClass,
} from "@/components/registration/registrationCardStyles";

interface MaturityLevelPickerProps {
  value: number[];
  onChange: (levels: number[]) => void;
  compact?: boolean;
  /** No inner scroll — let parent container scroll (faith bundle). */
  flat?: boolean;
  /** Softer cards without full gradients (faith bundle scroll layout). */
  subtle?: boolean;
}

export function MaturityLevelPicker({
  value,
  onChange,
  compact = false,
  flat = false,
  subtle = false,
}: MaturityLevelPickerProps) {
  const reducedMotion = useReducedMotion();

  const toggle = (level: number) => {
    onChange(
      value.includes(level)
        ? value.filter((l) => l !== level)
        : [...value, level].sort((a, b) => a - b)
    );
  };

  const hasSaved = value.length > 0;

  const items = (
    <div className="space-y-2.5 px-1 py-1">
      {MATURITY_LEVELS.map((item, i) => {
        const selected = value.includes(item.level);
        return (
          <motion.button
            key={item.level}
            type="button"
            custom={i}
            variants={reducedMotion ? undefined : optionItemVariants}
            initial={reducedMotion || (hasSaved && selected) ? false : "hidden"}
            animate={reducedMotion ? undefined : "show"}
            whileTap={reducedMotion ? undefined : { scale: 0.99 }}
            onClick={() => toggle(item.level)}
            aria-pressed={selected}
            className={cn(
              "w-full text-left p-4 rounded-xl border transition-all duration-200",
              subtle
                ? selected
                  ? cn("bg-primary/5", registrationCardSelectedClass)
                  : cn("bg-card", registrationCardUnselectedClass)
                : cn(
                    `bg-gradient-to-r ${item.gradient}`,
                    selected ? registrationCardSelectedClass : registrationCardUnselectedClass
                  )
            )}
          >
            <div className="flex items-start gap-3">
              <Checkbox
                checked={selected}
                className="mt-1"
                onCheckedChange={() => toggle(item.level)}
              />
              <div className="flex-1 min-w-0">
                <p
                  className={cn(
                    "font-semibold text-sm leading-snug",
                    selected && "text-primary"
                  )}
                >
                  <motion.span
                    animate={selected && !reducedMotion ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.3 }}
                    className="mr-1 inline-block"
                  >
                    {item.emoji}
                  </motion.span>
                  Level {item.level}. {item.title}
                  {item.subtitle && (
                    <span className="text-muted-foreground font-normal text-xs block mt-0.5">
                      {item.subtitle}
                    </span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                  {item.description}
                </p>
                {item.scripture && (
                  <p className="text-[11px] text-primary/70 mt-1 italic">{item.scripture}</p>
                )}
                {selected && hasSaved && (
                  <p className={registrationSavedLabelClass}>Selected</p>
                )}
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
        >
          <Badge variant="secondary" className="mx-auto block w-fit bg-primary/10 text-primary border-primary/20">
            {value.length} commitment{value.length > 1 ? "s" : ""} selected
          </Badge>
        </motion.div>
      )}

      {flat ? (
        <div className="w-full">{items}</div>
      ) : (
        <div
          className={cn(
            "w-full rounded-xl border bg-muted/20 overflow-y-auto overflow-x-hidden scroll-smooth scrollbar-hide overscroll-contain",
            compact ? "h-[260px]" : "h-[400px]"
          )}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items}
        </div>
      )}
    </div>
  );
}
