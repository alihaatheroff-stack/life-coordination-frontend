import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { GreenCheckboxSelectItem } from "./GreenCheckboxSelectItem";
import { ANONYMOUS_SUGGEST_VALUE, type JourneyStep } from "./journeySidebarTypes";
import { getAZTopics, getSubCategories } from "./journeySidebarTopics";
import { isStepUnlocked, isStepCompleted } from "./journeySidebarUtils";

interface JourneySidebarStepSelectProps {
  step: JourneyStep;
  selections: { [key: string]: string };
  completedSteps: number[];
  onSelectionChange: (stepId: number, value: string, subValue?: string) => void;
}

export function JourneySidebarStepSelect({
  step,
  selections,
  completedSteps,
  onSelectionChange,
}: JourneySidebarStepSelectProps) {
      const unlocked = isStepUnlocked(step.id, completedSteps);
      const completed = isStepCompleted(step.id, completedSteps);
  
      // Dynamic options for A-Z topics (grouped by first letter)
      if (step.id === 3) {
        if (!selections["2"]) return null;
        const topics = getAZTopics(selections["2"]);
        const byLetter = topics.reduce<
          Record<string, { value: string; label: string }[]>
        >((acc, option) => {
          const letter = option.label.charAt(0).toUpperCase();
          if (!acc[letter]) acc[letter] = [];
          acc[letter].push(option);
          return acc;
        }, {});
        const letters = Object.keys(byLetter).sort();
        const isAnonymousSuggest = selections["3"] === ANONYMOUS_SUGGEST_VALUE;
        return (
          <div className="space-y-2">
            <Select
              value={selections["3"] || ""}
              onValueChange={(value) => onSelectionChange(3, value)}
              disabled={!unlocked}
            >
              <SelectTrigger
                className={cn(
                  "w-full h-9 text-xs bg-background border",
                  !unlocked && "opacity-50"
                )}
              >
                <div className="flex items-center gap-2 flex-1">
                  {selections["3"] && (
                    <div className="h-3.5 w-3.5 rounded-none border-2 border-primary bg-transparent flex items-center justify-center flex-shrink-0">
                      <Check className="h-2.5 w-2.5 text-primary" />
                    </div>
                  )}
                  <SelectValue placeholder="Select topic..." />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-popover border z-50 max-h-48">
                {letters.map((letter) => (
                  <SelectGroup key={letter}>
                    <SelectLabel className="pl-2 pr-2 py-1 text-xs font-semibold text-muted-foreground">
                      {letter}
                    </SelectLabel>
                    {byLetter[letter].map((option) => (
                      <GreenCheckboxSelectItem
                        key={option.value}
                        value={option.value}
                        className="text-xs ml-4"
                      >
                        {option.label}
                      </GreenCheckboxSelectItem>
                    ))}
                    <GreenCheckboxSelectItem
                      value={ANONYMOUS_SUGGEST_VALUE}
                      className="text-xs ml-4"
                    >
                      Submit your Anonymous Suggestion
                    </GreenCheckboxSelectItem>
                  </SelectGroup>
                ))}
              </SelectContent>
            </Select>
            {isAnonymousSuggest && (
              <Input
                placeholder="Enter your suggestion..."
                value={selections["3_suggestion"] ?? ""}
                onChange={(e) =>
                  onSelectionChange(3, ANONYMOUS_SUGGEST_VALUE, e.target.value)
                }
                className="h-9 text-xs"
              />
            )}
          </div>
        );
      }
  
      // Dynamic options for sub-categories (hidden when anonymous suggestion is selected)
      if (step.id === 4) {
        if (!selections["3"] || selections["3"] === ANONYMOUS_SUGGEST_VALUE)
          return null;
        const subCats = getSubCategories(selections["3"]);
        return (
          <Select
            value={selections["4"] || ""}
            onValueChange={(value) => onSelectionChange(4, value)}
            disabled={!unlocked}
          >
            <SelectTrigger
              className={cn(
                "w-full h-9 text-xs bg-background border",
                !unlocked && "opacity-50"
              )}
            >
              <div className="flex items-center gap-2 flex-1">
                {selections["4"] && (
                  <div className="h-3.5 w-3.5 rounded-[2px] border-2 border-black bg-transparent flex items-center justify-center flex-shrink-0">
                    <Check className="h-2.5 w-2.5 text-black" />
                  </div>
                )}
                <SelectValue placeholder="Select sub-category..." />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-popover border z-50 max-h-48">
              {subCats.map((option) => (
                <GreenCheckboxSelectItem
                  key={option.value}
                  value={option.value}
                  className="text-xs"
                >
                  {option.label}
                </GreenCheckboxSelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      }
  
      // Static options
      if (step.options) {
        // Default to "present" for "When did it happen?" step (id: 30)
        const currentValue =
          step.id === 30
            ? selections[step.id.toString()] || "present"
            : selections[step.id.toString()] || "";
        const hasValue = currentValue !== "";
  
        return (
          <Select
            value={currentValue}
            onValueChange={(value) => onSelectionChange(step.id, value)}
            disabled={!unlocked}
          >
            <SelectTrigger
              className={cn(
                "w-full h-9 text-xs bg-background border",
                !unlocked && "opacity-50"
              )}
            >
              <div className="flex items-center gap-2 flex-1">
                {hasValue && (
                  <div className="h-3.5 w-3.5 rounded-[2px] border-2 border-black bg-transparent flex items-center justify-center flex-shrink-0">
                    <Check className="h-2.5 w-2.5 text-black" />
                  </div>
                )}
                <SelectValue placeholder="Select..." />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-popover border z-50 max-h-48">
              {step.options.map((option) => (
                <GreenCheckboxSelectItem
                  key={option.value}
                  value={option.value}
                  className="text-xs"
                >
                  {option.label}
                </GreenCheckboxSelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      }
  
      // Description-only steps (links to features)
      if (step.description) {
        return (
          <p className="text-[10px] text-muted-foreground pl-1">
            {step.description}
          </p>
        );
      }
  
      return null;
}
