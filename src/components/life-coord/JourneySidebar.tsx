import { Check, Lock, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { JourneySidebarProps } from "./journeySidebarTypes";
import { JOURNEY_STEPS } from "./journeySidebarSteps";
import { isStepUnlocked, isStepCompleted, getStepNumber } from "./journeySidebarUtils";
import { JourneySidebarStepSelect } from "./JourneySidebarStepSelect";

const JourneySidebar = ({
  selections,
  onSelectionChange,
  completedSteps,
}: JourneySidebarProps) => {
  return (
    <>
      <style>{`
        [data-state=checked] .green-checkbox-box {
          background-color: transparent;
        }
      `}</style>
      <div className="w-72 bg-card border-r border-border flex flex-col h-full">
        <div className="p-3 border-b border-border">
          <h2 className="font-semibold text-sm">Journey Steps</h2>
          <Button
            asChild
            variant="link"
            size="sm"
            className="p-0 h-auto text-xs text-primary"
          >
            <Link to="/auth">📝 Register to Memorize & Personalize</Link>
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-3">
            {JOURNEY_STEPS.map((step) => {
              const unlocked = isStepUnlocked(step.id, completedSteps);
              const completed = isStepCompleted(step.id, completedSteps);

              return (
                <div key={step.id} className="space-y-1.5">
                  <div
                    className={cn(
                      "flex items-center gap-2 text-xs",
                      !unlocked && "opacity-50"
                    )}
                  >
                    {!unlocked ? (
                      <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                    ) : completed ? (
                      <Check className="w-3.5 h-3.5 text-primary" />
                    ) : (
                      <span className="text-muted-foreground">{step.icon}</span>
                    )}
                    <span
                      className={cn("font-medium", completed && "text-primary")}
                    >
                      {getStepNumber(step.id)}. {step.title}
                    </span>
                  </div>

                  <div className="pl-5">
                    <JourneySidebarStepSelect
                      step={step}
                      selections={selections}
                      completedSteps={completedSteps}
                      onSelectionChange={onSelectionChange}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>

        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <Sparkles className="w-3 h-3" />
            <span>Complete each step to unlock the next</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default JourneySidebar;
