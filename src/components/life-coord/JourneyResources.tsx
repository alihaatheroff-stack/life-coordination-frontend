import JourneyDashboard from "./JourneyDashboard";
import { JourneyResourcesIntro } from "./JourneyResourcesIntro";
import { useJourneyResources } from "@/hooks/useJourneyResources";

interface JourneyResourcesProps {
  selections: { [key: string]: string };
  completedSteps: number[];
}

const JourneyResources = ({
  selections,
  completedSteps,
}: JourneyResourcesProps) => {
  const {
    hasMinimumSelections,
    triggerLeadingIconClass,
    isCompleting,
    handleHideInfoBox,
    handleCompleteRegistration,
  } = useJourneyResources(selections);

  if (!hasMinimumSelections) {
    return (
      <JourneyResourcesIntro
        triggerLeadingIconClass={triggerLeadingIconClass}
        onHideInfoBox={handleHideInfoBox}
        onCompleteRegistration={handleCompleteRegistration}
        isCompleting={isCompleting}
      />
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <JourneyDashboard
        selections={selections}
        completedSteps={completedSteps}
      />
    </div>
  );
};

export default JourneyResources;
