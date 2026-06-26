import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Globe } from "lucide-react";
import { CoordinatorLayout } from "@/components/coordinator/CoordinatorLayout";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const bodyTextClass =
  "text-left text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8";

export function ContentSection({
  id,
  title,
  children,
  className,
}: {
  id?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24", className)}>
      <h2 className="mb-3 text-left text-xl font-bold tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
      <div className={cn("space-y-4", bodyTextClass)}>{children}</div>
    </section>
  );
}

export function FeatureBlock({
  index,
  title,
  paragraphs,
  bullets,
  reason,
}: {
  index?: number;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  reason?: string;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-left text-base font-bold text-foreground sm:text-lg">
        {index !== undefined ? (
          <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-primary">
            {String(index).padStart(2, "0")}
          </span>
        ) : null}
        {title}
      </h3>

      {paragraphs?.map((paragraph) => (
        <p key={paragraph} className={bodyTextClass}>
          {paragraph}
        </p>
      ))}

      {bullets && bullets.length > 0 && (
        <ul className={cn("list-disc space-y-2 pl-5", bodyTextClass)}>
          {bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {reason && (
        <p className={cn("italic text-foreground/90", bodyTextClass)}>
          <span className="font-semibold not-italic text-foreground">Why this matters: </span>
          {reason}
        </p>
      )}
    </div>
  );
}

export type JourneyLearnMoreLayoutProps = {
  stepLabel: string;
  title: string;
  tagline?: string;
  intro?: string[];
  actionRoute: string;
  actionLabel: string;
  reviewSectionId?: string;
  children: ReactNode;
};

export function JourneyLearnMoreLayout({
  stepLabel,
  title,
  tagline,
  intro,
  actionRoute,
  actionLabel,
  reviewSectionId = "overview",
  children,
}: JourneyLearnMoreLayoutProps) {
  const navigate = useNavigate();
  const { isAuthenticated, isGuest } = useAuth();
  const isRegistered = isAuthenticated && !isGuest;

  const handlePrimaryAction = () => {
    if (isRegistered) {
      navigate(actionRoute);
      return;
    }
    navigate("/register");
  };

  return (
    <CoordinatorLayout plainWhiteBackground>
      <article className="mx-auto w-full max-w-3xl bg-white px-4 py-10 sm:px-6 sm:py-14">
        <header className="mb-10 text-left sm:mb-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {stepLabel}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
          {tagline && (
            <p className="mt-4 max-w-2xl text-lg italic leading-relaxed text-foreground/90">
              {tagline}
            </p>
          )}
        </header>

        <div className={cn("space-y-8 sm:space-y-10", bodyTextClass)}>
          {intro?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

          {children}

          <section className="space-y-4 pt-4">
            <h2 className="text-left text-xl font-bold text-foreground sm:text-2xl">Take Action</h2>
            <p>
              {isRegistered
                ? "Ready to continue? Open this step in Life Coordination or review the details above."
                : "Create a free account to save your progress, or review the details above before you begin."}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button onClick={handlePrimaryAction} size="lg" className="gap-2">
                {isRegistered ? actionLabel : "Register"}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  document.getElementById(reviewSectionId)?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Review Details
              </Button>
            </div>
          </section>
        </div>

        <footer className="mt-14 border-t border-border pt-10 text-left">
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <a
              href="https://www.lifecoordination.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 font-medium text-[#30288a] transition-colors hover:text-[#4938b8] hover:underline"
            >
              <Globe className="h-4 w-4" />
              www.LifeCoordination.com
            </a>
            <a
              href="mailto:support@lifecoordination.com"
              className="inline-flex w-fit items-center gap-2 font-medium text-[#30288a] transition-colors hover:text-[#4938b8] hover:underline"
            >
              <Mail className="h-4 w-4" />
              support@lifecoordination.com
            </a>
          </div>
          <p className="mt-8 text-sm italic text-foreground/80">
            Soli Deo Gloria. His church. His people.
          </p>
        </footer>
      </article>
    </CoordinatorLayout>
  );
}
