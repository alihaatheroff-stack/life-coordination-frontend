import { useCallback, useEffect, useRef, useState, type MutableRefObject } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { JOURNEY_STEPS } from "@/config/journeySteps";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const SLIDES = JOURNEY_STEPS.map((step) => ({
  image: step.heroImage,
  alt: step.heroImageAlt,
  label: `Step ${step.id} of 5`,
  title: step.subtitle ? `${step.title} — ${step.subtitle}` : step.title,
  objectPosition: step.heroImagePosition ?? "center center",
  objectFit: step.heroImageFit ?? "contain",
}));

const AUTO_PLAY_MS = 5000;

function SlideImage({
  item,
  isActive,
  onOpen,
  className,
}: {
  item: (typeof SLIDES)[number];
  isActive: boolean;
  onOpen?: () => void;
  className?: string;
}) {
  return (
    <img
      src={item.image}
      alt={item.alt}
      onClick={onOpen}
      onKeyDown={
        onOpen
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpen();
              }
            }
          : undefined
      }
      role={onOpen ? "button" : undefined}
      tabIndex={-1}
      className={cn(
        "absolute inset-0 h-full w-full transition-opacity duration-700",
        item.objectFit === "contain" ? "object-contain" : "object-cover",
        isActive ? "opacity-100" : "pointer-events-none opacity-0",
        onOpen && isActive && "cursor-zoom-in",
        className
      )}
      style={{ objectPosition: item.objectPosition }}
    />
  );
}

function SlideNavButtons({
  onPrevious,
  onNext,
  size = "sm",
}: {
  onPrevious: () => void;
  onNext: () => void;
  size?: "sm" | "lg";
}) {
  const buttonClass =
    size === "lg"
      ? "h-11 w-11 sm:h-12 sm:w-12"
      : "h-8 w-8 sm:h-9 sm:w-9";
  const iconClass = size === "lg" ? "h-5 w-5 sm:h-6 sm:w-6" : "h-4 w-4 sm:h-5 sm:w-5";
  const sideClass = size === "lg" ? "left-4 sm:left-6" : "left-2 sm:left-3";
  const sideRightClass = size === "lg" ? "right-4 sm:right-6" : "right-2 sm:right-3";

  return (
    <>
      <button
        type="button"
        onClick={onPrevious}
        className={cn(
          "absolute top-1/2 z-20 flex -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-sm transition-colors hover:bg-black/50",
          buttonClass,
          sideClass
        )}
        aria-label="Previous slide"
      >
        <ChevronLeft className={iconClass} />
      </button>
      <button
        type="button"
        onClick={onNext}
        className={cn(
          "absolute top-1/2 z-20 flex -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-sm transition-colors hover:bg-black/50",
          buttonClass,
          sideRightClass
        )}
        aria-label="Next slide"
      >
        <ChevronRight className={iconClass} />
      </button>
    </>
  );
}

function SlideThumbnails({
  currentIndex,
  onGoTo,
  variant = "light",
  className,
  scrollStripRef,
}: {
  currentIndex: number;
  onGoTo: (index: number) => void;
  variant?: "light" | "dark";
  className?: string;
  scrollStripRef?: MutableRefObject<boolean>;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);
  const isDark = variant === "dark";

  useEffect(() => {
    if (scrollStripRef && !scrollStripRef.current) return;
    if (scrollStripRef) scrollStripRef.current = false;

    const strip = stripRef.current;
    const active = activeRef.current;
    if (!strip || !active) return;

    const targetLeft = active.offsetLeft - (strip.clientWidth - active.clientWidth) / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [currentIndex, scrollStripRef]);

  return (
    <div
      className={cn(
        isDark ? "border-t border-white/10 bg-black/60 px-3 py-3 sm:px-4 sm:py-4" : "mt-3 px-0",
        className
      )}
    >
      <div
        ref={stripRef}
        className="mx-auto flex w-full items-center justify-center gap-2 overflow-x-auto sm:gap-3"
      >
        {SLIDES.map((item, index) => {
          const isActive = index === currentIndex;

          return (
            <button
              key={item.image}
              ref={isActive ? activeRef : undefined}
              type="button"
              onClick={() => onGoTo(index)}
              className={cn(
                "relative aspect-[21/9] h-12 shrink-0 overflow-hidden rounded-md border-2 bg-muted/40 transition-all sm:h-14 md:h-16",
                isActive
                  ? isDark
                    ? "border-white ring-2 ring-white/40"
                    : "border-foreground ring-2 ring-foreground/15"
                  : isDark
                    ? "border-white/20 opacity-70 hover:border-white/50 hover:opacity-100"
                    : "border-border opacity-75 hover:border-foreground/40 hover:opacity-100"
              )}
              aria-label={`View ${item.title}`}
              aria-current={isActive ? "true" : undefined}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-contain"
                style={{ objectPosition: item.objectPosition }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SlideCaption({ slide, className }: { slide: (typeof SLIDES)[number]; className?: string }) {
  return (
    <div className={cn("absolute bottom-0 left-0 right-0 z-10 px-3 py-2.5 sm:px-4 sm:py-3", className)}>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-white/85 sm:text-xs">{slide.label}</p>
      <p className="mt-0.5 line-clamp-1 text-sm font-bold text-white sm:text-base">{slide.title}</p>
    </div>
  );
}

export function JourneyStepsSlideshow({
  className,
  fullWidth = false,
}: {
  className?: string;
  fullWidth?: boolean;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollStripRef = useRef(false);

  const markStripScroll = useCallback(() => {
    scrollStripRef.current = true;
  }, []);

  const goTo = useCallback(
    (index: number) => {
      markStripScroll();
      setCurrentIndex(index);
    },
    [markStripScroll]
  );
  const goPrevious = useCallback(() => {
    markStripScroll();
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, [markStripScroll]);
  const goNext = useCallback(() => {
    markStripScroll();
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, [markStripScroll]);

  useEffect(() => {
    if (isLightboxOpen) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(interval);
  }, [isLightboxOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      const containerFocused = containerRef.current?.contains(document.activeElement);
      const shouldHandle = isLightboxOpen || isHovered || containerFocused;
      if (!shouldHandle) return;

      event.preventDefault();
      if (event.key === "ArrowRight") goNext();
      else goPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious, isHovered, isLightboxOpen]);

  const slide = SLIDES[currentIndex];

  return (
    <>
      <div
        ref={containerRef}
        className={cn("mx-auto flex w-full flex-col", className)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex w-full flex-col">
          <div
            className={cn(
              "relative aspect-[21/9] w-full overflow-hidden bg-muted/40 sm:aspect-[2.4/1]",
              fullWidth
                ? "rounded-none border-y border-border shadow-none"
                : "rounded-xl border border-border shadow-sm"
            )}
          >
            {SLIDES.map((item, index) => (
              <SlideImage
                key={item.image}
                item={item}
                isActive={index === currentIndex}
                onOpen={() => setIsLightboxOpen(true)}
              />
            ))}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/70 via-black/30 to-transparent pt-10" />
            <SlideCaption slide={slide} />
            <SlideNavButtons onPrevious={goPrevious} onNext={goNext} />
          </div>

          <SlideThumbnails
            currentIndex={currentIndex}
            onGoTo={goTo}
            variant="light"
            scrollStripRef={scrollStripRef}
            className={fullWidth ? "px-4 sm:px-6" : undefined}
          />
        </div>
      </div>

      <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogContent className="flex max-h-[96vh] w-[96vw] max-w-5xl flex-col overflow-hidden border-none bg-neutral-950 p-0 shadow-2xl sm:rounded-xl [&>button:last-child]:hidden">
          <DialogTitle className="sr-only">{slide.title}</DialogTitle>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70 sm:right-4 sm:top-4"
            aria-label="Close enlarged image"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative min-h-0 flex-1 p-4 pt-12 sm:p-6 sm:pt-14">
            <div className="relative mx-auto aspect-[16/9] h-full max-h-[58vh] w-full overflow-hidden rounded-lg bg-black/40">
              {SLIDES.map((item, index) => (
                <SlideImage key={item.image} item={item} isActive={index === currentIndex} />
              ))}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-16" />
              <SlideCaption slide={slide} className="pointer-events-none" />
              <SlideNavButtons onPrevious={goPrevious} onNext={goNext} size="lg" />
            </div>
          </div>

          <SlideThumbnails
            currentIndex={currentIndex}
            onGoTo={goTo}
            variant="dark"
            scrollStripRef={scrollStripRef}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
