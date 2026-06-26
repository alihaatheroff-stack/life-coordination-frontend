import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { JourneyStep } from "@/config/journeySteps";

type Perspective = NonNullable<JourneyStep["perspectives"]>[number];

type PerspectiveShowcaseProps = {
  step: JourneyStep;
  onNavigate: (path: string) => void;
};

export function PerspectiveShowcase({ step, onNavigate }: PerspectiveShowcaseProps) {
  const perspectives = step.perspectives ?? [];
  const [active, setActive] = useState(0);

  if (!perspectives.length) return null;

  const current = perspectives[active];

  return (
    <div data-perspective-showcase className="scroll-mt-20 rounded-lg border border-border bg-card">
      <div className="border-b border-border px-4 py-3 sm:px-5">
        <h4 className="text-base font-semibold text-foreground">Nine perspective points</h4>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Ways to read each chapter of your story.
        </p>
      </div>

      <div className="flex gap-1 overflow-x-auto border-b border-border p-2">
        {perspectives.map((p, i) => (
          <button
            key={p.num}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              active === i
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted"
            )}
          >
            {p.num}. {p.title}
          </button>
        ))}
      </div>

      <PerspectiveDetail perspective={current} onOpen={() => onNavigate(step.route)} />
    </div>
  );
}

function PerspectiveDetail({
  perspective,
  onOpen,
}: {
  perspective: Perspective;
  onOpen: () => void;
}) {
  const Icon = perspective.icon;

  return (
    <div className="p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
          <Icon className="h-5 w-5 text-foreground" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">
            Perspective {String(perspective.num).padStart(2, "0")} of 09
          </p>
          <h5 className="mt-0.5 text-lg font-semibold text-foreground">{perspective.title}</h5>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {perspective.description}
          </p>
          <Button size="sm" onClick={onOpen} className="mt-4 gap-1.5">
            Write from this perspective
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
