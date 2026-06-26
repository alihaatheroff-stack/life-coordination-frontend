import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Info } from "lucide-react";
import { JOURNEY_STEPS } from "@/config/journeySteps";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const LANDING_INTRODUCTION_HREF = "/#introduction";

const STEP_NAV_LABELS: Record<string, string> = {
  "story-tell": "Past",
  future: "Future",
  coordinator: "Coordinator",
  connect: "Encounter",
};

const ACCENT = "#3F3697";

function getStepNavLabel(slug: string, isRegistered: boolean) {
  if (slug === "current") return isRegistered ? "Current" : "Present";
  return STEP_NAV_LABELS[slug] ?? JOURNEY_STEPS.find((step) => step.slug === slug)?.shortTitle ?? slug;
}

function scrollToIntroduction() {
  document.getElementById("introduction")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function isJourneyNavItemActive(
  pathname: string,
  featureRoute: string,
  learnMoreRoute: string
) {
  return (
    pathname === featureRoute ||
    pathname === learnMoreRoute ||
    pathname.startsWith(`${featureRoute}/`) ||
    pathname.startsWith(`${learnMoreRoute}/`)
  );
}

export function JourneyTopNav({ plainWhite = false }: { plainWhite?: boolean }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isAuthenticated, isGuest } = useAuth();
  const isRegistered = isAuthenticated && !isGuest;

  const navItems = useMemo(
    () => [
      {
        key: "intro",
        label: "Intro",
        href: LANDING_INTRODUCTION_HREF,
        showInfoIcon: true,
        isActive: pathname === "/",
      },
      ...JOURNEY_STEPS.map((step, index) => ({
        key: step.slug,
        label: `${index + 1}. ${getStepNavLabel(step.slug, isRegistered)}`,
        href: isRegistered ? step.route : (step.learnMoreRoute ?? step.route),
        showInfoIcon: false,
        isActive: isJourneyNavItemActive(
          pathname,
          step.route,
          step.learnMoreRoute ?? step.route
        ),
      })),
    ],
    [isRegistered, pathname]
  );

  const handleNavClick = (href: string) => {
    if (href === LANDING_INTRODUCTION_HREF) {
      if (pathname === "/") {
        scrollToIntroduction();
        window.history.replaceState(null, "", LANDING_INTRODUCTION_HREF);
        return;
      }

      navigate({ pathname: "/", hash: "introduction" });
      return;
    }

    window.scrollTo(0, 0);
    navigate(href);
  };

  return (
    <nav
      aria-label="Journey steps"
      className={cn(
        "w-full shrink-0 border-b border-border",
        plainWhite ? "bg-white" : "bg-muted/30"
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2.5 sm:gap-x-6 sm:px-6 md:justify-between lg:gap-x-8">
        {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleNavClick(item.href)}
              aria-current={item.isActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-normal transition-colors",
                item.isActive
                  ? "font-medium text-white shadow-sm"
                  : "text-foreground/80 hover:text-foreground"
              )}
              style={item.isActive ? { backgroundColor: ACCENT } : undefined}
            >
              {item.showInfoIcon && (
                <Info className="h-3.5 w-3.5 shrink-0 text-foreground/70" aria-hidden />
              )}
              {item.label}
            </button>
          ))}
      </div>
    </nav>
  );
}
