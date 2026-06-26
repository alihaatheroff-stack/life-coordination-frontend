import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldTooltip } from "@/components/ui/field-tooltip";
import { OptionCardPicker } from "@/components/registration/OptionCardPicker";
import { MaturityLevelPicker } from "@/components/registration/MaturityLevelPicker";
import { FaithBundleProgress } from "@/components/registration/FaithBundleProgress";
import {
  DOCTRINE_OPTIONS,
  BIBLE_VERSION_OPTIONS,
  READING_STYLE_OPTIONS,
} from "@/constants/registrationSteps";
import type { ChristianFaithAnswers } from "@/components/registration/ChristianFaithBundle";
import { cn } from "@/lib/utils";

export const FAITH_INLINE_STEP_COUNT = 4;

type FaithField = Exclude<keyof ChristianFaithAnswers, "bibleFamiliarity">;

interface FaithInlineStep {
  field: FaithField;
  title: string;
  hint?: string;
  tooltip?: string;
  faqLink?: string;
  autoAdvance?: boolean;
}

const FAITH_INLINE_STEPS: FaithInlineStep[] = [
  {
    field: "doctrine",
    title: "What tradition feels most like home?",
    hint: "Select your Christian denomination — listed A to Z.",
    tooltip: "We respect your beliefs. Content will align with your tradition.",
    faqLink: "doctrine",
    autoAdvance: true,
  },
  {
    field: "preferredBibleVersion",
    title: "Which Bible version do you prefer?",
    hint: "Pick the one you read most — listed A to Z. You can change this anytime.",
    tooltip: "Your preferred translation for reading and study.",
    faqLink: "bible-version",
    autoAdvance: true,
  },
  {
    field: "maturityLevels",
    title: "What is your maturity level in this faith?",
    hint: "Select all levels that fit where you are today (Level 1–10).",
    tooltip: "Helps us tailor spiritual content to your journey.",
    faqLink: "maturity-level",
  },
  {
    field: "readingStyle",
    title: "How do you like to take in Scripture?",
    tooltip: "How you prefer to engage with the Bible.",
    faqLink: "bible-version",
    autoAdvance: true,
  },
];

function getFirstIncompleteFaithStep(values: ChristianFaithAnswers): number {
  if (!values.doctrine) return 0;
  if (!values.preferredBibleVersion) return 1;
  if (!values.maturityLevels.length) return 2;
  if (!values.readingStyle) return 3;
  return FAITH_INLINE_STEPS.length - 1;
}

function isFaithStepAnswered(field: FaithField, values: ChristianFaithAnswers): boolean {
  switch (field) {
    case "doctrine":
    case "preferredBibleVersion":
    case "readingStyle":
      return Boolean(values[field]);
    case "maturityLevels":
      return values.maturityLevels.length > 0;
    default:
      return false;
  }
}

function getFaithCompletedCount(values: ChristianFaithAnswers): number {
  let count = 0;
  if (values.doctrine) count++;
  if (values.maturityLevels.length > 0) count++;
  if (values.preferredBibleVersion) count++;
  if (values.readingStyle) count++;
  return count;
}

interface ChristianFaithInlineDropdownProps {
  values: ChristianFaithAnswers;
  onChange: (key: keyof ChristianFaithAnswers, value: unknown) => void;
}

export function ChristianFaithInlineDropdown({
  values,
  onChange,
}: ChristianFaithInlineDropdownProps) {
  const reducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [stepIndex, setStepIndex] = useState(() => getFirstIncompleteFaithStep(values));

  useEffect(() => {
    panelRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "nearest",
    });
  }, [reducedMotion]);

  const currentStep = FAITH_INLINE_STEPS[stepIndex];
  const completed = getFaithCompletedCount(values);
  const isLastStep = stepIndex === FAITH_INLINE_STEPS.length - 1;
  const canGoNext = isFaithStepAnswered(currentStep.field, values);

  const advanceStep = () => {
    if (!isLastStep) {
      setStepIndex((i) => Math.min(i + 1, FAITH_INLINE_STEPS.length - 1));
    }
  };

  const scheduleAdvance = () => {
    if (!currentStep.autoAdvance || isLastStep) return;
    window.setTimeout(advanceStep, reducedMotion ? 0 : 360);
  };

  const handleDoctrineChange = (value: string) => {
    onChange("doctrine", value);
    if (value !== values.doctrine) {
      onChange("maturityLevels", []);
    }
    scheduleAdvance();
  };

  const handleCardChange = (field: "preferredBibleVersion" | "readingStyle", value: string) => {
    onChange(field, value);
    scheduleAdvance();
  };

  const renderStepContent = () => {
    switch (currentStep.field) {
      case "doctrine":
        return (
          <OptionCardPicker
            options={DOCTRINE_OPTIONS}
            value={values.doctrine}
            onChange={handleDoctrineChange}
            layout="list"
            flat
            compact
            groupByAlphabet
          />
        );
      case "maturityLevels":
        return (
          <MaturityLevelPicker
            value={values.maturityLevels}
            onChange={(levels) => onChange("maturityLevels", levels)}
            flat
            subtle
          />
        );
      case "preferredBibleVersion":
        return (
          <OptionCardPicker
            options={BIBLE_VERSION_OPTIONS}
            value={values.preferredBibleVersion}
            onChange={(v) => handleCardChange("preferredBibleVersion", v)}
            layout="list"
            flat
            compact
            groupByAlphabet
          />
        );
      case "readingStyle":
        return (
          <OptionCardPicker
            options={READING_STYLE_OPTIONS}
            value={values.readingStyle}
            onChange={(v) => handleCardChange("readingStyle", v)}
            layout="list"
            flat
            compact
          />
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      ref={panelRef}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mt-4 overflow-hidden rounded-2xl border-2 border-primary/30 bg-card shadow-md ring-1 ring-primary/10"
    >
      <div className="border-b border-border/40 bg-primary/5 px-4 py-3 md:px-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">
          Faith & Bible questions
        </p>
        <FaithBundleProgress completed={completed} total={FAITH_INLINE_STEP_COUNT} />
      </div>

      <div className="px-4 py-4 md:px-5 md:py-5">
        <div className="mb-4 space-y-1.5">
          <div className="flex items-start gap-1.5">
            <h3 className="flex-1 text-base font-display font-semibold leading-snug text-foreground md:text-lg">
              {currentStep.title}
            </h3>
            {currentStep.tooltip && currentStep.faqLink && (
              <FieldTooltip text={currentStep.tooltip} faqLink={currentStep.faqLink} />
            )}
          </div>
          {currentStep.hint && (
            <p className="text-sm text-muted-foreground leading-relaxed">{currentStep.hint}</p>
          )}
          <p className="text-xs font-medium text-primary/70">
            Question {stepIndex + 1} of {FAITH_INLINE_STEPS.length}
          </p>
        </div>

        <div
          className={cn(
            "min-w-0",
            currentStep.field === "maturityLevels" && "max-h-[280px] overflow-y-auto scrollbar-hide"
          )}
        >
          {renderStepContent()}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/30 pt-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-9 px-2"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(i - 1, 0))}
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back
          </Button>

          {!currentStep.autoAdvance && (
            <Button
              type="button"
              size="sm"
              className="h-9"
              disabled={!canGoNext}
              onClick={advanceStep}
            >
              Next
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          )}

          {currentStep.autoAdvance && !isLastStep && (
            <p className="text-xs text-muted-foreground">Tap an option to continue</p>
          )}

          {isLastStep && completed === FAITH_INLINE_STEP_COUNT && (
            <p className="text-xs font-medium text-primary">All set — tap Continue below</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
