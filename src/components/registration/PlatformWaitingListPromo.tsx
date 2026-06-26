import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronUp, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PlatformWaitingListConfig } from "@/constants/platformWaitingLists";
import { isFirstPlatformWaitingListStep } from "@/constants/platformWaitingLists";
import { cn } from "@/lib/utils";

interface PlatformWaitingListPromoProps {
  config: PlatformWaitingListConfig;
}

type PromoPhase = "intro" | "chip" | "expanded";

const AUTO_MINIMIZE_MS = 2800;
const LAYOUT_TRANSITION = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };

function openHref(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}

function getShortLabel(config: PlatformWaitingListConfig): string {
  const part = config.title.split("—")[0]?.trim();
  return part || config.title;
}

function PromoCardBody({
  config,
  size = "compact",
  titleId,
}: {
  config: PlatformWaitingListConfig;
  size?: "intro" | "compact";
  titleId?: string;
}) {
  const isIntro = size === "intro";

  return (
    <>
      <div className="flex items-start gap-3">
        <span
          className={cn("leading-none shrink-0", isIntro ? "text-4xl" : "text-xl")}
          aria-hidden
        >
          {config.emoji}
        </span>
        <div className="min-w-0 space-y-1">
          <p
            id={titleId}
            className={cn(
              "font-display font-semibold leading-snug text-foreground",
              isIntro ? "text-lg sm:text-xl pr-4" : "text-sm"
            )}
          >
            {config.title}
          </p>
          <p
            className={cn(
              "text-muted-foreground leading-relaxed",
              isIntro ? "text-sm" : "text-xs line-clamp-3"
            )}
          >
            {config.description}
          </p>
        </div>
      </div>

      {isIntro && (
        <p className="text-xs text-muted-foreground rounded-lg border border-border/60 bg-muted/30 px-3 py-2">
          Optional — answer the question and continue registration anytime.
        </p>
      )}

      <div className="flex flex-col gap-2">
        <Button
          type="button"
          size={isIntro ? "default" : "sm"}
          className={cn(
            "w-full rounded-xl bg-gradient-to-r from-primary to-[hsl(var(--sanctuary-teal))]",
            isIntro ? "h-11 text-sm" : "h-9 text-xs"
          )}
          onClick={() => openHref(config.primaryHref)}
        >
          {config.primaryLabel}
          <ExternalLink className="ml-2 h-4 w-4 opacity-80" />
        </Button>

        {config.secondaryLabel && config.secondaryHref && (
          <Button
            type="button"
            size={isIntro ? "default" : "sm"}
            variant="outline"
            className={cn("w-full rounded-xl", isIntro ? "h-11 text-sm" : "h-9 text-xs")}
            onClick={() => openHref(config.secondaryHref!)}
          >
            {config.secondaryLabel}
          </Button>
        )}
      </div>
    </>
  );
}

export function PlatformWaitingListPromo({ config }: PlatformWaitingListPromoProps) {
  const reducedMotion = useReducedMotion();
  const emphasized = isFirstPlatformWaitingListStep(config.stepKey);
  const [phase, setPhase] = useState<PromoPhase>(reducedMotion ? "chip" : "intro");
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [chipHighlight, setChipHighlight] = useState(false);

  const layoutId = `platform-waiting-promo-${config.stepKey}`;
  const shortLabel = getShortLabel(config);
  const useLayoutMorph = !reducedMotion;

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setDismissed(false);
    setChipHighlight(false);
    setPhase(reducedMotion ? "chip" : "intro");
  }, [config.stepKey, reducedMotion]);

  useEffect(() => {
    if (phase !== "intro" || reducedMotion) return;
    const timer = window.setTimeout(() => setPhase("chip"), AUTO_MINIMIZE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, config.stepKey, reducedMotion]);

  useEffect(() => {
    if (phase !== "chip") return;
    setChipHighlight(true);
    const timer = window.setTimeout(() => setChipHighlight(false), 2200);
    return () => window.clearTimeout(timer);
  }, [phase, config.stepKey]);

  const minimize = () => setPhase("chip");

  const introPortal =
    mounted
      ? createPortal(
          <AnimatePresence>
            {phase === "intro" && !dismissed && (
              <motion.div
                key="intro-layer"
                className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <motion.button
                  type="button"
                  aria-label="Minimize platform promo"
                  className="absolute inset-0 cursor-default bg-background/75"
                  onClick={minimize}
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={`platform-promo-title-${config.stepKey}`}
                  layoutId={useLayoutMorph ? layoutId : undefined}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                  transition={{
                    opacity: { duration: 0.28 },
                    scale: { duration: 0.28 },
                    layout: LAYOUT_TRANSITION,
                  }}
                  className={cn(
                    "relative z-[1] w-full max-w-sm overflow-hidden",
                    "rounded-2xl border bg-background shadow-2xl p-5 space-y-4",
                    emphasized ? "border-primary/35 ring-1 ring-primary/15" : "border-border/70"
                  )}
                >
                  <button
                    type="button"
                    onClick={minimize}
                    className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    aria-label="Minimize platform promo"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <PromoCardBody
                    config={config}
                    size="intro"
                    titleId={`platform-promo-title-${config.stepKey}`}
                  />

                  <button
                    type="button"
                    onClick={minimize}
                    className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Continue registration
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <LayoutGroup id={layoutId}>
      {introPortal}

      {!dismissed && phase !== "intro" && (
        <div className="mb-4 flex w-full flex-col items-center justify-center gap-2 px-2">
          <AnimatePresence mode="popLayout">
            {phase === "chip" && (
              <motion.div
                key="chip"
                layoutId={useLayoutMorph ? layoutId : undefined}
                initial={reducedMotion ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ layout: LAYOUT_TRANSITION, opacity: { duration: 0.2 } }}
                className={cn(
                  "flex w-full max-w-sm items-center rounded-full border bg-background/95",
                  "px-3 py-1.5 shadow-md mx-auto overflow-hidden",
                  emphasized
                    ? "border-primary/40 shadow-primary/10"
                    : "border-border/60",
                  chipHighlight &&
                    "ring-2 ring-primary/35 shadow-lg shadow-primary/15"
                )}
              >
                <button
                  type="button"
                  onClick={() => setPhase("expanded")}
                  className="flex w-full min-w-0 items-center justify-center gap-2 text-left"
                  aria-expanded={false}
                  aria-label={`${shortLabel} — tap for details`}
                >
                  <span className="text-base leading-none shrink-0" aria-hidden>
                    {config.emoji}
                  </span>
                  <span className="text-xs font-semibold text-foreground truncate">
                    {shortLabel}
                  </span>
                  <ChevronUp className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {phase === "chip" && chipHighlight && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-[11px] text-center text-muted-foreground"
            >
              Platform info moved here — tap to open
            </motion.p>
          )}

          <AnimatePresence mode="wait">
            {phase === "expanded" && (
              <motion.div
                key="expanded"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "w-full max-w-sm rounded-2xl border bg-background shadow-md p-3.5 space-y-2.5 mx-auto",
                  emphasized ? "border-primary/35 ring-1 ring-primary/15" : "border-border/70"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <span className="text-xl leading-none shrink-0" aria-hidden>
                      {config.emoji}
                    </span>
                    <div className="min-w-0">
                      <p
                        id={`platform-promo-title-${config.stepKey}`}
                        className="text-sm font-display font-semibold leading-snug"
                      >
                        {config.title}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-3">
                        {config.description}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDismissed(true)}
                    className="shrink-0 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    aria-label="Dismiss platform promo"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <Button
                  type="button"
                  size="sm"
                  className="w-full h-9 rounded-lg bg-gradient-to-r from-primary to-[hsl(var(--sanctuary-teal))] text-xs"
                  onClick={() => openHref(config.primaryHref)}
                >
                  {config.primaryLabel}
                  <ExternalLink className="ml-1.5 h-3.5 w-3.5 opacity-80" />
                </Button>

                {config.secondaryLabel && config.secondaryHref && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="w-full h-9 rounded-lg text-xs"
                    onClick={() => openHref(config.secondaryHref!)}
                  >
                    {config.secondaryLabel}
                  </Button>
                )}

                <button
                  type="button"
                  onClick={() => setPhase("chip")}
                  className="w-full text-center text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                >
                  Minimize
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </LayoutGroup>
  );
}
