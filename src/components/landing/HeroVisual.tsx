import { JOURNEY_STEPS } from "@/config/journeySteps";

export function HeroVisual() {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <p className="mb-4 text-sm text-muted-foreground">Your 5-step journey</p>
      <ol className="space-y-2">
        {JOURNEY_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <li key={step.id} className="flex items-center gap-3 rounded-md border border-border bg-background px-3 py-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                {step.id}
              </span>
              <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">{step.shortTitle}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
