import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { RegistrationSlider } from "@/components/registration/RegistrationSlider";
import { optionItemVariants } from "@/components/registration/registrationMotion";
import {
  registrationCardSelectedClass,
  registrationCardUnselectedClass,
  registrationSavedLabelClass,
} from "@/components/registration/registrationCardStyles";

export interface RelativeTypeOption {
  value: string;
  label: string;
  emoji: string;
  description?: string;
}

export const RELATIVE_TYPE_OPTIONS: RelativeTypeOption[] = [
  { value: "parents", label: "Parents", emoji: "👨‍👩‍👧", description: "Mother, father, or guardians" },
  { value: "children", label: "Children", emoji: "👶", description: "Sons and daughters" },
  { value: "siblings", label: "Siblings", emoji: "👫", description: "Brothers and sisters" },
  { value: "cousins", label: "Cousins", emoji: "🤝", description: "Extended family peers" },
  { value: "in_laws", label: "In-Laws", emoji: "💍", description: "Spouse's family" },
  { value: "grandparents", label: "Grandparents", emoji: "👴", description: "Grandparents & elders" },
  { value: "other", label: "Other Relatives", emoji: "➕", description: "Aunts, uncles, and more" },
];

interface RelativesProfileStepProps {
  relativeTypes: string[];
  relativesRating: number;
  onRelativeTypesChange: (types: string[]) => void;
  onRatingChange: (rating: number) => void;
}

export function RelativesProfileStep({
  relativeTypes,
  relativesRating,
  onRelativeTypesChange,
  onRatingChange,
}: RelativesProfileStepProps) {
  const reducedMotion = useReducedMotion();
  const hasSaved = relativeTypes.length > 0;

  const toggle = (value: string) => {
    onRelativeTypesChange(
      relativeTypes.includes(value)
        ? relativeTypes.filter((t) => t !== value)
        : [...relativeTypes, value]
    );
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          Tap all relatives that matter to you right now
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {RELATIVE_TYPE_OPTIONS.map((opt, i) => {
            const selected = relativeTypes.includes(opt.value);
            return (
              <motion.button
                key={opt.value}
                type="button"
                custom={i}
                variants={reducedMotion ? undefined : optionItemVariants}
                initial={reducedMotion || (hasSaved && selected) ? false : "hidden"}
                animate={reducedMotion ? undefined : "show"}
                whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                onClick={() => toggle(opt.value)}
                aria-pressed={selected}
                className={cn(
                  "relative text-left rounded-2xl border px-4 py-3.5 transition-all duration-200",
                  selected ? registrationCardSelectedClass : registrationCardUnselectedClass
                )}
              >
                {selected && (
                  <span className="absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
                <span className="text-xl mr-2">{opt.emoji}</span>
                <span className={cn("font-semibold text-sm", selected && "text-primary")}>
                  {opt.label}
                </span>
                {opt.description && (
                  <p className="text-xs text-muted-foreground mt-0.5 pr-6">{opt.description}</p>
                )}
                {selected && hasSaved && (
                  <p className={registrationSavedLabelClass}>Selected</p>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {relativeTypes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3 pt-2 border-t border-border/50"
        >
          <p className="text-sm font-medium text-foreground">
            How are things with these relatives?
          </p>
          <RegistrationSlider
            stepKey="relativesRating"
            value={relativesRating}
            onChange={onRatingChange}
            min={1}
            max={10}
          />
        </motion.div>
      )}
    </div>
  );
}
