import { ArrowRight, CircleHelp } from "lucide-react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { cn } from "@/lib/utils";

interface FieldTooltipProps {
  text: string;
  faqLink?: string;
}

export const FieldTooltip = ({ text, faqLink }: FieldTooltipProps) => {
  if (!text) return null;

  const normalizedText = text.replace(/\s+/g, " ").trim();

  const handleReadMore = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const slug = faqLink || "what-is-life-coordination";
    window.open(`/faq#question-${slug}`, "_blank", "noopener,noreferrer");
  };

  return (
    <HoverCard openDelay={180} closeDelay={120}>
      <HoverCardTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex items-center justify-center ml-0.5 shrink-0",
            "h-6 w-6 rounded-full text-primary/80",
            "bg-primary/8 ring-1 ring-primary/20",
            "transition-all duration-200",
            "hover:bg-primary/12 hover:ring-primary/30 hover:text-primary",
            "data-[state=open]:bg-primary/15 data-[state=open]:ring-primary/35 data-[state=open]:text-primary"
          )}
          aria-label="Why we ask this"
        >
          <CircleHelp className="h-3.5 w-3.5" strokeWidth={2.25} />
        </button>
      </HoverCardTrigger>
      <HoverCardContent
        side="bottom"
        align="start"
        sideOffset={10}
        collisionPadding={20}
        className={cn(
          "w-[min(20rem,calc(100vw-2rem))] p-4",
          "rounded-2xl border-0",
          "bg-[hsl(245_60%_26%)] text-primary-foreground",
          "shadow-2xl shadow-[hsl(245_60%_20%)]/35 ring-1 ring-white/10",
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          "data-[side=bottom]:slide-in-from-top-2"
        )}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10 ring-1 ring-primary-foreground/20">
              <CircleHelp className="h-4 w-4 text-primary-foreground/90" strokeWidth={2.25} />
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/85">
              Why we ask
            </p>
          </div>

          <p className="text-[15px] font-normal leading-7 text-primary-foreground/95">
            {normalizedText}
          </p>

          {faqLink && (
            <button
              type="button"
              onClick={handleReadMore}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg",
                "bg-primary-foreground/10 px-3 py-2 text-xs font-semibold text-primary-foreground",
                "ring-1 ring-primary-foreground/25 transition-colors",
                "hover:bg-primary-foreground/15 hover:ring-primary-foreground/35"
              )}
            >
              Read more
              <ArrowRight className="h-3.5 w-3.5 opacity-90" />
            </button>
          )}
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};
