import { useNavigate } from "react-router-dom";
import { Target, Users, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const bodyTextClass =
  "text-justify text-sm leading-relaxed text-muted-foreground sm:text-base";
const bodyTextSmallClass = "text-justify text-xs italic leading-relaxed text-muted-foreground/90";

const CONNECTION_CARDS = [
  {
    icon: Video,
    title: "Random Chat — Meet New People",
    description:
      "Omegle-style video connection with verified believers. DeepSeek AI matches you with similar profiles based on demographics, interests, and spiritual journey.",
    footnote:
      "Iron sharpens iron. A stranger today can become your accountability partner tomorrow.",
  },
  {
    icon: Target,
    title: "Purpose Match — JetSi",
    description:
      "Goal-driven 1-on-1 video sessions. Share your mission, match with someone pursuing aligned purpose, and build intentional relationships.",
    footnote:
      "Two are better than one — if they fall, one lifts the other up (Ecclesiastes 4:9-10).",
    footnotePrefix: "| ",
  },
] as const;

function ConnectionCard({
  icon: Icon,
  title,
  description,
  footnote,
  footnotePrefix = "",
}: {
  icon: typeof Video;
  title: string;
  description: string;
  footnote: string;
  footnotePrefix?: string;
}) {
  return (
    <div className="rounded-xl border border-border/50 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100">
        <Icon className="h-4 w-4 text-[#3F3697]" strokeWidth={2} />
      </div>
      <h3 className="text-base font-bold text-foreground sm:text-lg">{title}</h3>
      <p className={cn("mt-2", bodyTextClass)}>{description}</p>
      <p className={cn("mt-3", bodyTextSmallClass)}>
        {footnotePrefix}
        {footnote}
      </p>
    </div>
  );
}

export function EncounterPlanner() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-w-0 px-4 py-8 sm:px-6 lg:px-8 xl:px-10 lg:py-10">
      <header className="mb-8">
        <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
          Step 5
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Connect
        </h1>
        <p className={cn("mt-3", bodyTextClass)}>
          <span className="font-semibold text-foreground">Reason: </span>
          Faith grows in community. The network pairs you with believers who share your journey,
          your wounds, and your calling — so no one walks alone.
        </p>
      </header>

      <section className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {CONNECTION_CARDS.map((card) => (
          <ConnectionCard
            key={card.title}
            icon={card.icon}
            title={card.title}
            description={card.description}
            footnote={card.footnote}
            footnotePrefix={"footnotePrefix" in card ? card.footnotePrefix : ""}
          />
        ))}
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-rose-100 bg-rose-50/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-100">
              <Users className="h-4 w-4 text-rose-600" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-foreground">Start Connecting Now</h2>
              <p className={cn("mt-1", bodyTextClass)}>
                Choose your connection style — spontaneous random chat or purposeful goal-matched
                conversation.
              </p>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button
            onClick={() => navigate("/random-chat/live?mode=video")}
            className="gap-2 rounded-lg border-0 bg-gradient-to-r from-orange-500 to-rose-500 px-5 font-semibold text-white shadow-sm hover:from-orange-600 hover:to-rose-600"
          >
            <Video className="h-4 w-4" />
            Random Chat
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/jetsi")}
            className="gap-2 rounded-lg border-border/70 bg-white px-5 font-semibold shadow-sm"
          >
            <Target className="h-4 w-4" />
            Purpose Match
          </Button>
        </div>
      </section>
    </div>
  );
}
