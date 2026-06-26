import { useEffect, useRef } from "react";
import { FaithBundleProgress } from "@/components/registration/FaithBundleProgress";
import { FieldTooltip } from "@/components/ui/field-tooltip";
import { cn } from "@/lib/utils";

export const FAITH_BUNDLE_SECTION_COUNT = 4;

/** Measured stack height (top bar + faith header), set at runtime. */
export const FAITH_BUNDLE_HEADER_STACK_CSS_VAR = "--faith-header-stack-height";

/** Fallback until JS measures the fixed header stack. */
const FAITH_HEADER_STACK_FALLBACK = "15rem";

export const FAITH_BUNDLE_SCROLL_MT =
  "scroll-mt-[var(--faith-header-stack-height,15rem)]";

export const FAITH_BUNDLE_SECTION_STICKY_TOP =
  "top-[var(--faith-header-stack-height,15rem)]";

export const FAITH_BUNDLE_MAIN_PT =
  "pt-[var(--faith-header-stack-height,15rem)]";

/** Matches the fixed Life Coordination bar above the faith header. */
const TOP_BAR_OFFSET_REM = 4.25;

function syncFaithHeaderStackHeight(headerEl: HTMLElement) {
  const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const topBarPx = TOP_BAR_OFFSET_REM * rootFontSize;
  const totalPx = topBarPx + headerEl.offsetHeight;
  document.documentElement.style.setProperty(
    FAITH_BUNDLE_HEADER_STACK_CSS_VAR,
    `${totalPx}px`
  );
}

export function getFaithBundleCompletedCount(answers: {
  doctrine?: unknown;
  maturityLevels?: unknown;
  preferredBibleVersion?: unknown;
  readingStyle?: unknown;
  bibleFamiliarity?: unknown;
}): number {
  let count = 0;
  if (answers.doctrine) count++;
  if (Array.isArray(answers.maturityLevels) && answers.maturityLevels.length > 0) count++;
  if (answers.preferredBibleVersion) count++;
  if (answers.readingStyle) count++;
  return count;
}

interface FaithBundleStickyHeaderProps {
  title: string;
  hint?: string;
  tooltip?: { text: string; faqLink?: string };
  completed: number;
  className?: string;
}

export function FaithBundleStickyHeader({
  title,
  hint,
  tooltip,
  completed,
  className,
}: FaithBundleStickyHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const update = () => syncFaithHeaderStackHeight(headerEl);

    update();

    const observer = new ResizeObserver(update);
    observer.observe(headerEl);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      document.documentElement.style.removeProperty(FAITH_BUNDLE_HEADER_STACK_CSS_VAR);
    };
  }, [title, hint, completed]);

  return (
    <div
      ref={headerRef}
      className={cn(
        "fixed top-[4.25rem] inset-x-0 z-30",
        "border-b border-border/40",
        "bg-background shadow-sm",
        className
      )}
    >
      <div className="mx-auto w-full max-w-xl px-4 md:px-6 py-3 md:py-4">
        <div className="space-y-1.5 mb-3">
          <h1 className="text-2xl md:text-3xl font-display font-semibold leading-snug tracking-tight text-foreground flex items-center gap-1.5">
            <span>{title}</span>
            {tooltip && (
              <FieldTooltip text={tooltip.text} faqLink={tooltip.faqLink} />
            )}
          </h1>
          {hint && (
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-lg">
              {hint}
            </p>
          )}
        </div>
        <FaithBundleProgress completed={completed} total={FAITH_BUNDLE_SECTION_COUNT} />
      </div>
    </div>
  );
}
