import { cn } from "@/lib/utils";
import { useCurrentSectionVisibility } from "@/components/current-planner/CurrentSectionVisibilityContext";
import {
  CurrentCheckInSection,
  CurrentDayStartSection,
  CurrentJournalNoteSection,
  CurrentPerspectiveLensSection,
  CurrentRemindersSection,
  CurrentStateMaturitySection,
  CurrentWlbSection,
} from "@/components/current-planner/CurrentJournalSections";
import type { CurrentPageSectionId } from "@/constants/currentPageSections";
import type { ReactNode } from "react";

function CurrentSectionBlock({
  id,
  children,
  className,
}: {
  id: CurrentPageSectionId;
  children: ReactNode;
  className?: string;
}) {
  const { isVisible, sectionRefs } = useCurrentSectionVisibility();
  if (!isVisible(id)) return null;

  return (
    <section
      ref={sectionRefs[id]}
      id={`current-section-${id}`}
      data-current-section={id}
      className={cn(className)}
    >
      {children}
    </section>
  );
}

export function CurrentStepHeaderSection() {
  return (
    <CurrentSectionBlock id="step-header" className="border-b border-border/60 bg-white px-4 py-6 sm:px-6">
      <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
        Step 2
      </span>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Current (Journal)
      </h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        <span className="font-semibold text-foreground">Reason: </span>
        Your present reality is the bridge between past story and future purpose. You cannot cross
        what you refuse to name.
      </p>
    </CurrentSectionBlock>
  );
}

export function CurrentPageSections() {
  return (
    <>
      <CurrentStepHeaderSection />
      <CurrentSectionBlock id="reminders" className="border-b border-border/40 bg-white px-4 py-5 sm:px-6">
        <CurrentRemindersSection />
      </CurrentSectionBlock>
      <CurrentSectionBlock id="wlb" className="border-b border-border/40 bg-white px-4 py-5 sm:px-6">
        <CurrentWlbSection />
      </CurrentSectionBlock>
      <CurrentSectionBlock id="day-start" className="border-b border-border/40 bg-white px-4 py-5 sm:px-6">
        <CurrentDayStartSection />
      </CurrentSectionBlock>
      <CurrentSectionBlock id="state-maturity" className="border-b border-border/40 bg-white px-4 py-5 sm:px-6">
        <CurrentStateMaturitySection />
      </CurrentSectionBlock>
      <CurrentSectionBlock id="check-in" className="border-b border-border/40 bg-white px-4 py-5 sm:px-6">
        <CurrentCheckInSection />
      </CurrentSectionBlock>
      <CurrentSectionBlock id="perspective-lens" className="border-b border-border/40 bg-white px-4 py-8 sm:px-6 sm:py-10">
        <CurrentPerspectiveLensSection />
      </CurrentSectionBlock>
      <CurrentSectionBlock id="journal-notes" className="border-b border-border/40 bg-white px-4 py-5 sm:px-6">
        <CurrentJournalNoteSection />
      </CurrentSectionBlock>
    </>
  );
}
