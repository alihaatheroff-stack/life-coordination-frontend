import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Quote } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { JOURNEY_STEPS, type JourneyStep } from "@/config/journeySteps";
import { SideBySideBlock } from "@/components/journey/SideBySideBlock";

function formatToolsParagraph(step: JourneyStep): string | null {
  if (!step.subCards.length) return null;

  return step.subCards
    .map((card) => {
      const parts = [`${card.title}: ${card.description}`];
      if (card.footnote) parts.push(card.footnote);
      return parts.join(" ");
    })
    .join(" ");
}

function JourneyStepButtons({
  step,
  onNavigate,
  learnMoreLabel = "Learn More",
}: {
  step: JourneyStep;
  onNavigate: (path: string) => void;
  learnMoreLabel?: string;
}) {
  const { isAuthenticated, isGuest } = useAuth();
  const isRegistered = isAuthenticated && !isGuest;
  const learnMorePath = step.learnMoreRoute ?? step.route;

  if (!isRegistered) {
    return (
      <div className="flex flex-wrap gap-2 pt-1">
        <Button onClick={() => onNavigate("/register")} className="gap-2">
          Register
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button variant="outline" onClick={() => onNavigate(learnMorePath)}>
          {learnMoreLabel}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      <Button onClick={() => onNavigate(step.route)} className="gap-2">
        {step.ctaLabel}
        <ArrowRight className="h-4 w-4" />
      </Button>
      <Button variant="outline" onClick={() => onNavigate(learnMorePath)}>
        {learnMoreLabel}
      </Button>
    </div>
  );
}

function StepActions({
  step,
  onNavigate,
}: {
  step: JourneyStep;
  onNavigate: (path: string) => void;
}) {
  return <JourneyStepButtons step={step} onNavigate={onNavigate} />;
}

type JourneyCoreSectionProps = {
  sectionRef?: React.RefObject<HTMLElement | null>;
};

export function JourneyCoreSection({ sectionRef }: JourneyCoreSectionProps) {
  const navigate = useNavigate();

  const handleNavigate = useCallback(
    (path: string) => {
      if (path.includes("/learn-more")) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
      navigate(path);
    },
    [navigate]
  );

  let blockIndex = 0;

  return (
    <section
      ref={sectionRef}
      id="journey-steps"
      className="scroll-mt-20 border-b border-border py-8 md:py-10"
    >
      <div className="container mx-auto w-full px-4">
        <h2
          id="journey-section-header"
          className="pb-6 text-center text-2xl font-bold text-foreground md:pb-8 md:text-3xl"
        >
          YOUR JOURNEY IN FIVE STEPS
        </h2>

        <div className="space-y-8 md:space-y-10">
          {JOURNEY_STEPS.map((step) => {
            const stepBlockIndex = blockIndex++;
            const toolsParagraph = formatToolsParagraph(step);
            const stepTitle = step.subtitle ? `${step.title} — ${step.subtitle}` : step.title;

            return (
              <div key={step.id} className="space-y-10 md:space-y-14">
                <SideBySideBlock
                  image={step.heroImage}
                  imageAlt={step.heroImageAlt}
                  imagePosition={step.heroImagePosition}
                  imageFit={step.heroImageFit}
                  title={stepTitle}
                  imageLeft={stepBlockIndex % 2 === 0}
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Step {step.id} of 5
                  </p>
                  {step.bodyParagraphs?.length ? (
                    <div className="space-y-4">
                      {step.bodyParagraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-sm leading-relaxed text-foreground sm:text-base"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed text-foreground sm:text-base">
                      {step.reason}
                    </p>
                  )}

                  {step.scripture && (
                    <blockquote className="rounded-md border border-border bg-muted/40 p-4">
                      <p className="text-xs font-medium text-muted-foreground">
                        {step.scripture.ref}
                      </p>
                      <p className="mt-1 text-sm italic leading-relaxed text-foreground">
                        <Quote className="mb-0.5 mr-1 inline h-3.5 w-3.5" />
                        {step.scripture.text}
                      </p>
                      {step.scripture.note && (
                        <p className="mt-2 text-sm leading-relaxed text-foreground">
                          {step.scripture.note}
                        </p>
                      )}
                    </blockquote>
                  )}

                  {toolsParagraph && (
                    <p className="text-sm leading-relaxed text-foreground sm:text-base">
                      {toolsParagraph}
                    </p>
                  )}

                  <StepActions step={step} onNavigate={handleNavigate} />
                </SideBySideBlock>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
