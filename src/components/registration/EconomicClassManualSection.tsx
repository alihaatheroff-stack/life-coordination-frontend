import { OptionCardPicker } from "@/components/registration/OptionCardPicker";
import { FieldTooltip } from "@/components/ui/field-tooltip";
import { ECONOMIC_CLASS_STEP } from "@/constants/registrationSteps";
import { getRegistrationTooltip, useFieldTooltips } from "@/hooks/useFieldTooltips";

interface EconomicClassManualSectionProps {
  value: string;
  onChange: (value: string) => void;
  fieldTooltips: ReturnType<typeof useFieldTooltips>;
}

export function EconomicClassManualSection({
  value,
  onChange,
  fieldTooltips,
}: EconomicClassManualSectionProps) {
  const economicTooltip = getRegistrationTooltip(fieldTooltips, ECONOMIC_CLASS_STEP.key);

  return (
    <div className="space-y-3 pt-2 border-t border-border/40">
      <h2 className="text-lg font-semibold leading-tight flex items-start gap-1">
        <span>{ECONOMIC_CLASS_STEP.question}</span>
        {economicTooltip && (
          <FieldTooltip text={economicTooltip.text} faqLink={economicTooltip.faqLink} />
        )}
      </h2>
      {ECONOMIC_CLASS_STEP.hint && (
        <p className="text-sm text-muted-foreground leading-relaxed">{ECONOMIC_CLASS_STEP.hint}</p>
      )}
      <OptionCardPicker
        options={ECONOMIC_CLASS_STEP.options ?? []}
        value={value}
        onChange={onChange}
        layout={ECONOMIC_CLASS_STEP.layout ?? "list"}
      />
    </div>
  );
}
