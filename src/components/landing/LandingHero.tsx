import { useNavigate } from "react-router-dom";
import { ChevronRight, Newspaper, Sparkles } from "lucide-react";
import { JourneyStepsSlideshow } from "@/components/journey/JourneyStepsSlideshow";

export function LandingHero() {
  const navigate = useNavigate();

  return (
    <section id="introduction" className="scroll-mt-24 flex flex-col border-b border-border">
      <div className="flex w-full flex-col">
        <JourneyStepsSlideshow fullWidth />

        <div className="mt-3 flex justify-center px-4 pb-4 sm:pb-5">
          <button
            type="button"
            onClick={() => navigate("/news")}
            className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-primary/35 hover:bg-primary/10"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
              <Newspaper className="h-3.5 w-3.5" />
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary/80" />
              Good news, actually — LC updates live here
            </span>
            <ChevronRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
