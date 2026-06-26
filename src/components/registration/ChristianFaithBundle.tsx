import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { Label } from "@/components/ui/label";
import { FieldTooltip } from "@/components/ui/field-tooltip";
import { OptionCardPicker } from "@/components/registration/OptionCardPicker";
import { MaturityLevelPicker } from "@/components/registration/MaturityLevelPicker";
import {
  DOCTRINE_OPTIONS,
  BIBLE_VERSION_OPTIONS,
  READING_STYLE_OPTIONS,
} from "@/constants/registrationSteps";
import {
  FAITH_BUNDLE_SCROLL_MT,
  FAITH_BUNDLE_SECTION_STICKY_TOP,
} from "@/components/registration/FaithBundleStickyHeader";
import { cn } from "@/lib/utils";

export interface ChristianFaithAnswers {
  doctrine: string;
  maturityLevels: number[];
  preferredBibleVersion: string;
  readingStyle: string;
  bibleFamiliarity: number | undefined;
}

interface ChristianFaithBundleProps {
  values: ChristianFaithAnswers;
  onChange: (key: keyof ChristianFaithAnswers, value: unknown) => void;
}

function SectionDivider() {
  return <div className="border-t border-border/25" aria-hidden />;
}

function Section({
  sectionRef,
  title,
  hint,
  tooltip,
  faqLink,
  children,
  answered,
}: {
  sectionRef?: React.RefObject<HTMLElement | null>;
  title: string;
  hint?: string;
  tooltip?: string;
  faqLink?: string;
  children: ReactNode;
  answered?: boolean;
}) {
  return (
    <section>
      <div
        ref={sectionRef}
        className={cn(
          "sticky z-20 -mx-4 px-4 md:-mx-6 md:px-6",
          "py-3 mb-4 bg-background border-b border-border/30",
          FAITH_BUNDLE_SECTION_STICKY_TOP,
          FAITH_BUNDLE_SCROLL_MT
        )}
      >
        <div className="space-y-1.5">
          <div className="flex items-start gap-2">
            <div className="flex flex-1 min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5">
              <Label className="text-lg md:text-xl font-display font-semibold leading-snug text-foreground">
                {title}
              </Label>
              {tooltip && faqLink && (
                <FieldTooltip text={tooltip} faqLink={faqLink} />
              )}
            </div>
            {answered && (
              <Check className="h-4 w-4 shrink-0 text-primary mt-0.5" aria-label="Answered" />
            )}
          </div>
          {hint && (
            <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
              {hint}
            </p>
          )}
        </div>
      </div>

      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function ChristianFaithBundle({ values, onChange }: ChristianFaithBundleProps) {
  const reducedMotion = useReducedMotion();
  const doctrineRef = useRef<HTMLElement>(null);
  const maturityRef = useRef<HTMLElement>(null);
  const bibleVersionRef = useRef<HTMLElement>(null);
  const readingStyleRef = useRef<HTMLElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLElement | null>) => {
    const behavior = reducedMotion ? "auto" : ("smooth" as ScrollBehavior);
    window.setTimeout(() => {
      ref.current?.scrollIntoView({ behavior, block: "start" });
    }, reducedMotion ? 0 : 320);
  };

  const handleDoctrineChange = (value: string) => {
    onChange("doctrine", value);
    if (value !== values.doctrine) {
      onChange("maturityLevels", []);
    }
    scrollTo(bibleVersionRef);
  };

  const handleCardChange = (
    key: "preferredBibleVersion" | "readingStyle",
    value: string,
    nextRef: React.RefObject<HTMLElement | null>
  ) => {
    onChange(key, value);
    scrollTo(nextRef);
  };

  return (
    <div className="min-w-0">
      <div className="space-y-10 md:space-y-12">
        <Section
          sectionRef={doctrineRef}
          title="What tradition feels most like home?"
          hint="Select your Christian denomination — listed A to Z."
          tooltip="We respect your beliefs. Content will align with your tradition."
          faqLink="doctrine"
          answered={Boolean(values.doctrine)}
        >
          <OptionCardPicker
            options={DOCTRINE_OPTIONS}
            value={values.doctrine}
            onChange={handleDoctrineChange}
            layout="list"
            flat
            compact
            groupByAlphabet
          />
        </Section>

        <SectionDivider />

        <Section
          sectionRef={bibleVersionRef}
          title="Which Bible version do you prefer?"
          hint="Pick the one you read most — listed A to Z. You can change this anytime."
          tooltip="Your preferred translation for reading and study."
          faqLink="bible-version"
          answered={Boolean(values.preferredBibleVersion)}
        >
          <OptionCardPicker
            options={BIBLE_VERSION_OPTIONS}
            value={values.preferredBibleVersion}
            onChange={(v) => handleCardChange("preferredBibleVersion", v, maturityRef)}
            layout="list"
            flat
            compact
            groupByAlphabet
          />
        </Section>

        <SectionDivider />

        <Section
          sectionRef={maturityRef}
          title="What is your maturity level in this faith?"
          hint="Select all levels that fit where you are today (Level 1–10)."
          tooltip="Helps us tailor spiritual content to your journey."
          faqLink="maturity-level"
          answered={values.maturityLevels.length > 0}
        >
          <MaturityLevelPicker
            value={values.maturityLevels}
            onChange={(levels) => {
              onChange("maturityLevels", levels);
              if (levels.length > 0 && values.maturityLevels.length === 0) {
                scrollTo(readingStyleRef);
              }
            }}
            flat
            subtle
          />
        </Section>

        <SectionDivider />

        <Section
          sectionRef={readingStyleRef}
          title="How do you like to take in Scripture?"
          tooltip="How you prefer to engage with the Bible."
          faqLink="bible-version"
          answered={Boolean(values.readingStyle)}
        >
          <OptionCardPicker
            options={READING_STYLE_OPTIONS}
            value={values.readingStyle}
            onChange={(v) => onChange("readingStyle", v)}
            layout="list"
            flat
            compact
          />
        </Section>

      </div>
    </div>
  );
}
