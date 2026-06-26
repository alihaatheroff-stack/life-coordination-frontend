import { useCallback, useState } from "react";
import {
  Activity,
  BookOpen,
  Bot,
  Brain,
  Compass,
  Loader2,
  Network,
  Pencil,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  alignmentApi,
} from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import {
  formatGrowthStage,
  useCoordinatorSnapshot,
} from "@/hooks/queries/useCoordinatorSnapshot";

const ACCENT = "#3F3697";

const bodyTextClass =
  "text-justify text-sm leading-relaxed text-muted-foreground sm:text-base";
const bodyTextSmallClass = "text-justify text-xs leading-relaxed text-muted-foreground/90";

const WLB_CATEGORIES = [
  { key: "spirit", label: "Spirit", emoji: "🕊️", highlight: true },
  { key: "soul", label: "Soul", emoji: "💖", highlight: true },
  { key: "body", label: "Body", emoji: "💪", highlight: true },
  { key: "career", label: "Career", emoji: "💼", highlight: false },
  { key: "finance", label: "Finance", emoji: "💰", highlight: false },
  { key: "family", label: "Family", emoji: "👨‍👩‍👧", highlight: false },
  { key: "relatives", label: "Relatives", emoji: "👥", highlight: false },
  { key: "acquaintances", label: "Acquaintances", emoji: "🤝", highlight: false },
  { key: "advocate", label: "Advocate", emoji: "📢", highlight: false },
  { key: "environment", label: "Environment", emoji: "🌍", highlight: false },
] as const;

const FEATURE_CARDS = [
  {
    icon: BookOpen,
    title: "Aligns Your Past",
    description: "Your raw story. Your wounds. Your victories. Your testimony.",
    footnote: "Your past contains clues to your present struggles AND your future calling.",
  },
  {
    icon: Pencil,
    title: "Connects Your Present",
    description: "Today's journal weaves into past and future. Daily check-ins.",
    footnote: "Today's journal entry is tomorrow's testimony.",
  },
  {
    icon: Compass,
    title: "Aligns Your Future",
    description: "Your goals. Your dreams. Your \"what I want to become.\"",
    footnote: "Nothing wasted. Nothing forgotten.",
  },
  {
    icon: Network,
    title: "Aligns Your Convos",
    description: "Purposeful. Directional. Toward your goal.",
    footnote: null,
  },
  {
    icon: Bot,
    title: "What I'll Work On",
    description:
      "AI ensures follow-through, alerts your accountability partner, and gently persists.",
    footnote: null,
    wide: true,
  },
] as const;

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/40 bg-white px-4 py-3 shadow-sm">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-xl font-bold tracking-tight text-foreground">{value}</p>
    </div>
  );
}

function CategoryCard({
  emoji,
  label,
  count,
  highlight,
}: {
  emoji: string;
  label: string;
  count: number;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border bg-white px-2 py-4 shadow-sm",
        highlight ? "border-orange-200/80 bg-orange-50/40" : "border-border/40"
      )}
    >
      <span className="text-2xl" aria-hidden>
        {emoji}
      </span>
      <p className="mt-2 text-xs font-medium text-foreground">{label}</p>
      <p className="mt-0.5 text-lg font-bold tabular-nums text-foreground">{count}</p>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  footnote,
  wide,
}: {
  icon: typeof BookOpen;
  title: string;
  description: string;
  footnote: string | null;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border/50 bg-white p-5 shadow-sm",
        wide && "md:col-span-2"
      )}
    >
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100">
        <Icon className="h-4 w-4 text-[#3F3697]" strokeWidth={2} />
      </div>
      <h3 className="text-base font-bold text-foreground">{title}</h3>
      <p className={cn("mt-2", bodyTextClass)}>{description}</p>
      {footnote && (
        <p className={cn("mt-2 italic", bodyTextSmallClass)}>{footnote}</p>
      )}
    </div>
  );
}

export function CoordinatorPlanner() {
  const { toast } = useToast();
  const [generating, setGenerating] = useState(false);
  const [brainReading, setBrainReading] = useState<string[]>([]);

  const {
    loading,
    totalEntries,
    stateLabel,
    maturityScore,
    growthStage,
    nudgeCount,
    categoryCounts,
    countsLoading,
  } = useCoordinatorSnapshot();

  const handleGenerate = useCallback(async () => {
    setGenerating(true);
    try {
      const { data } = await alignmentApi.getMatches();
      const lines: string[] = [];
      if (data?.icebreakers?.length) {
        lines.push(...data.icebreakers.slice(0, 3));
      }
      if (data?.summary) {
        lines.unshift(data.summary);
      }
      if (lines.length === 0) {
        lines.push(
          "Your journey is just beginning. Start with a journal entry or daily check-in to unlock personalized nudges.",
          "Spirit, Soul, and Body are your foundation — give them attention this week.",
          "Set one small goal that connects your past story to who you want to become."
        );
      }
      setBrainReading(lines);
    } catch {
      toast({
        title: "Could not generate reading",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setGenerating(false);
    }
  }, [toast]);

  return (
    <div className="w-full min-w-0 px-4 py-8 sm:px-6 lg:px-8 xl:px-10 lg:py-10">
      {/* Step header */}
      <header className="mb-8">
        <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
          Step 4
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Coordinator
        </h1>
        <p className={cn("mt-3", bodyTextClass)}>
          <span className="font-semibold text-foreground">Reason: </span>
          Most people&apos;s past, present and future live in separate boxes. The Coordinator nails
          them together into one unified journey.
        </p>
      </header>

      {/* Live journey snapshot */}
      <section className="mb-8 rounded-2xl border border-violet-100 bg-violet-50/60 p-5 sm:p-6">
        <div className="mb-5">
          <div className="flex items-start gap-2.5">
            <Activity className="mt-0.5 h-5 w-5 shrink-0 text-[#3F3697]" strokeWidth={2.25} />
            <h2 className="text-lg font-bold text-foreground">Your live journey snapshot</h2>
          </div>
          <p className={cn("mt-1 pl-7", bodyTextClass)}>
            Drawn directly from your stories, journals, goals, devotionals, and voice/video notes
            — tagged by WLB category.
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-[280px] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#3F3697]" />
          </div>
        ) : (
          <>
            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <MetricCard
                label="Total Entries"
                value={countsLoading ? "…" : String(totalEntries)}
              />
              <MetricCard label="State" value={stateLabel} />
              <MetricCard
                label={`Maturity (${formatGrowthStage(growthStage)})`}
                value={`${maturityScore}/10`}
              />
              <MetricCard label="Nudge Categories" value={String(nudgeCount)} />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {WLB_CATEGORIES.map((cat) => (
                <CategoryCard
                  key={cat.key}
                  emoji={cat.emoji}
                  label={cat.label}
                  count={categoryCounts[cat.key] ?? 0}
                  highlight={cat.highlight}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Coordinator brain */}
      <section className="mb-8 flex flex-col gap-4 rounded-2xl border border-violet-100 bg-violet-50/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5">
            <Brain className="h-5 w-5 shrink-0 text-[#3F3697]" strokeWidth={2.25} />
            <h2 className="text-lg font-bold text-[#3F3697]">Coordinator brain</h2>
          </div>
          <p className={cn("mt-2 pl-7", bodyTextClass)}>
            reads your WLB balance, state, maturity, and recent voice/video notes — returns weighted
            nudges, next steps, and the perspective you most need right now.
          </p>
          <p className={cn("mt-1 pl-7 text-muted-foreground/80", bodyTextSmallClass)}>
            Press Generate for a fresh reading.
          </p>
        </div>
        <Button
          onClick={() => void handleGenerate()}
          disabled={generating}
          className="shrink-0 gap-2 rounded-lg px-6 font-semibold text-white shadow-sm"
          style={{ backgroundColor: ACCENT }}
        >
          {generating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          Generate
        </Button>
      </section>

      {brainReading.length > 0 && (
        <section className="mb-8 space-y-2.5 rounded-2xl border border-violet-100 bg-white p-5">
          {brainReading.map((line, i) => (
            <p
              key={i}
              className="rounded-xl border border-violet-100 bg-violet-50/40 px-4 py-3 text-justify text-sm leading-relaxed text-foreground"
            >
              {line}
            </p>
          ))}
        </section>
      )}

      {/* Feature cards */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {FEATURE_CARDS.map((card) => (
          <FeatureCard
            key={card.title}
            icon={card.icon}
            title={card.title}
            description={card.description}
            footnote={card.footnote}
            wide={"wide" in card ? card.wide : false}
          />
        ))}
      </section>
    </div>
  );
}
