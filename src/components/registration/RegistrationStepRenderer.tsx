import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { IDVerification, type IDVerificationData } from "@/components/auth/IDVerification";
import { MaturityLevelPicker } from "@/components/registration/MaturityLevelPicker";
import { OptionCardPicker } from "@/components/registration/OptionCardPicker";
import { RegistrationSlider } from "@/components/registration/RegistrationSlider";
import { WhyHereInput } from "@/components/registration/WhyHereInput";
import { ChristianFaithInlineDropdown } from "@/components/registration/ChristianFaithInlineDropdown";
import { RelativesProfileStep } from "@/components/registration/RelativesProfileStep";
import { clearChristianFaithAnswers, type RegistrationStep } from "@/constants/registrationSteps";
import { REGISTRATION_UNDERLINE_INPUT } from "@/components/registration/registrationConstants";
import type { ParentConsentData, RegistrationAnswers } from "@/components/registration/registrationTypes";
import { isRegistrationStepAnswered } from "@/lib/registrationDraft";
import type { useFieldTooltips } from "@/hooks/useFieldTooltips";

type EconomicClassProps = {
  value: string;
  onChange: (value: string) => void;
  fieldTooltips: ReturnType<typeof useFieldTooltips>;
};

type RegistrationStepRendererProps = {
  stepConfig: RegistrationStep;
  answers: RegistrationAnswers;
  reducedMotion: boolean | null;
  economicClassProps: EconomicClassProps;
  onSetAnswer: (key: string, value: unknown) => void;
  onSetAnswers: React.Dispatch<React.SetStateAction<RegistrationAnswers>>;
  onContinue: (overrideAnswers?: RegistrationAnswers) => void;
  onCardSelect: (value: string) => void;
  onSpiritualBackgroundSelect: (value: string) => void;
  onIdDataChange: (data: IDVerificationData) => void;
  onParentConsentDataChange: (data: ParentConsentData) => void;
};

export function RegistrationStepRenderer({
  stepConfig,
  answers,
  reducedMotion,
  economicClassProps,
  onSetAnswer,
  onSetAnswers,
  onContinue,
  onCardSelect,
  onSpiritualBackgroundSelect,
  onIdDataChange,
  onParentConsentDataChange,
}: RegistrationStepRendererProps) {
  const key = stepConfig.key;
  const val = answers[key];

  switch (stepConfig.type) {
    case "one-word":
      return (
        <WhyHereInput
          value={(val as string) ?? ""}
          onChange={(v) => onSetAnswer(key, v)}
          onEnter={() => {
            if (isRegistrationStepAnswered(stepConfig, answers)) onContinue();
          }}
        />
      );

    case "input":
      return (
        <div className="space-y-4">
          <Input
            className={REGISTRATION_UNDERLINE_INPUT}
            placeholder={stepConfig.placeholder}
            value={(val as string) ?? ""}
            onChange={(e) => onSetAnswer(key, e.target.value)}
            type={key === "email" ? "email" : "text"}
            autoFocus
          />
          {key === "displayName" && typeof val === "string" && val.trim() && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-muted-foreground"
            >
              LC will know you as{" "}
              <span className="font-semibold text-primary">{val.trim().split(" ")[0]}</span>
            </motion.p>
          )}
        </div>
      );

    case "password":
      return (
        <Input
          className={REGISTRATION_UNDERLINE_INPUT}
          type="password"
          placeholder={stepConfig.placeholder}
          value={(val as string) ?? ""}
          onChange={(e) => onSetAnswer(key, e.target.value)}
          autoFocus
        />
      );

    case "date":
      return (
        <Input
          className={cn(REGISTRATION_UNDERLINE_INPUT, "text-xl")}
          type="date"
          value={(val as string) ?? ""}
          onChange={(e) => onSetAnswer(key, e.target.value)}
        />
      );

    case "card-picker": {
      const isSpiritualBackground = key === "spiritualBackground";
      const isChristianSelected = isSpiritualBackground && (val as string) === "christian";
      const pickerOptions = stepConfig.options ?? [];
      const visibleOptions = isChristianSelected
        ? pickerOptions.filter((o) => o.value === "christian")
        : pickerOptions;

      return (
        <div className="space-y-3">
          <OptionCardPicker
            options={visibleOptions}
            value={(val as string) ?? ""}
            onChange={(v) => {
              onSetAnswer(key, v);
              if (isSpiritualBackground && v !== "christian") {
                onSetAnswers((prev) => clearChristianFaithAnswers({ ...prev, spiritualBackground: v }));
              }
            }}
            onSelect={
              isSpiritualBackground
                ? onSpiritualBackgroundSelect
                : stepConfig.autoAdvance === false
                  ? undefined
                  : onCardSelect
            }
            layout={stepConfig.layout ?? "list"}
            flat={isChristianSelected}
            compact={isChristianSelected}
          />
          {isChristianSelected && (
            <ChristianFaithInlineDropdown
              values={{
                doctrine: (answers.doctrine as string) ?? "",
                maturityLevels: (answers.maturityLevels as number[]) ?? [],
                preferredBibleVersion: (answers.preferredBibleVersion as string) ?? "",
                readingStyle: (answers.readingStyle as string) ?? "",
                bibleFamiliarity: answers.bibleFamiliarity as number | undefined,
              }}
              onChange={(field, value) => onSetAnswer(field, value)}
            />
          )}
          {isChristianSelected && (
            <button
              type="button"
              className="text-xs text-muted-foreground underline-offset-2 hover:text-primary hover:underline"
              onClick={() =>
                onSetAnswers((prev) => clearChristianFaithAnswers({ ...prev, spiritualBackground: "" }))
              }
            >
              Change spiritual background
            </button>
          )}
        </div>
      );
    }

    case "slider": {
      const sliderVal = (val as number) ?? 5;
      return (
        <RegistrationSlider
          stepKey={key}
          value={sliderVal}
          onChange={(n) => onSetAnswer(key, n)}
          min={stepConfig.sliderMin ?? 1}
          max={stepConfig.sliderMax ?? 10}
        />
      );
    }

    case "checkbox":
      return (
        <motion.div
          whileTap={reducedMotion ? undefined : { scale: 0.99 }}
          className={cn(
            "flex items-start gap-3 p-5 rounded-2xl border cursor-pointer transition-all duration-200",
            Boolean(val)
              ? "border-primary/35 bg-primary/5 shadow-sm ring-1 ring-primary/15"
              : "border-border/50 bg-card/40 hover:border-primary/25 hover:bg-card/70 hover:shadow-sm"
          )}
          onClick={() => onSetAnswer(key, !val)}
        >
          <Checkbox checked={Boolean(val)} />
          <div>
            <p className={cn("text-sm leading-relaxed", val && "text-primary font-medium")}>
              Yes, I&apos;m comfortable with personalized coaching insights from my journal and chat.
            </p>
            {Boolean(val) && (
              <p className="text-[10px] font-medium uppercase tracking-wide text-primary/70 mt-2">
                Your answer
              </p>
            )}
          </div>
        </motion.div>
      );

    case "maturity-multi":
      return (
        <MaturityLevelPicker
          value={(val as number[]) ?? []}
          onChange={(levels) => onSetAnswer(key, levels)}
        />
      );

    case "relatives-profile":
      return (
        <RelativesProfileStep
          relativeTypes={(answers.relativeTypes as string[]) ?? []}
          relativesRating={(answers.relativesRating as number) ?? 5}
          onRelativeTypesChange={(types) => onSetAnswer("relativeTypes", types)}
          onRatingChange={(n) => onSetAnswer("relativesRating", n)}
        />
      );

    case "id-upload": {
      const idData = (val as IDVerificationData | undefined) ?? undefined;
      return (
        <IDVerification
          embedded
          value={idData}
          onDataChange={onIdDataChange}
          economicClass={economicClassProps}
        />
      );
    }

    case "parent-id-upload": {
      const parentData = (val as ParentConsentData | undefined) ?? {};
      return (
        <div className="space-y-5">
          <motion.div
            whileTap={reducedMotion ? undefined : { scale: 0.99 }}
            className={cn(
              "flex items-start gap-3 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200",
              "hover:border-primary/40 hover:shadow-md",
              "bg-card/40 backdrop-blur-sm",
              parentData.consent
                ? "border-primary bg-primary/5 ring-2 ring-inset ring-primary/20"
                : "border-border/60"
            )}
            onClick={() =>
              onParentConsentDataChange({
                ...parentData,
                consent: !parentData.consent,
              })
            }
          >
            <Checkbox checked={Boolean(parentData.consent)} />
            <p className="text-sm leading-relaxed">
              I confirm that my parent or guardian has given consent for me to use Life
              Coordination.
            </p>
          </motion.div>

          <IDVerification
            embedded
            mode="parent"
            value={{
              idType1: parentData.idType1,
              file1: parentData.file1,
              idType2: parentData.idType2,
              file2: parentData.file2,
              manualEntry: parentData.manualEntry,
            }}
            economicClass={economicClassProps}
            onDataChange={(data) =>
              onSetAnswers((prev) => ({
                ...prev,
                parentConsentVerification: {
                  ...(prev.parentConsentVerification as ParentConsentData | undefined),
                  ...data,
                },
              }))
            }
          />
        </div>
      );
    }

    default:
      return null;
  }
}

export function getRegistrationContentMaxWidth(stepConfig: RegistrationStep | undefined): string {
  if (
    stepConfig?.type === "card-picker" ||
    stepConfig?.type === "maturity-multi" ||
    stepConfig?.type === "id-upload" ||
    stepConfig?.type === "parent-id-upload" ||
    stepConfig?.type === "relatives-profile"
  ) {
    return "max-w-xl";
  }
  return "max-w-lg";
}
