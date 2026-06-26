import { useEffect, useState, useCallback } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { dashboardApi, checkInApi } from "@/lib/api";
import { CheckInModal } from "@/components/CheckInModal";
import { CalendarCheck, LayoutGrid } from "lucide-react";

// ── Category metadata ────────────────────────────────────────────────────────

const CATEGORIES = [
  { key: "spirit",        label: "Spirit",        emoji: "🙏", description: "Faith, prayer, spiritual connection" },
  { key: "soul",          label: "Soul",           emoji: "🧠", description: "Mental clarity, emotions, purpose" },
  { key: "body",          label: "Body",           emoji: "💪", description: "Exercise, nutrition, physical wellness" },
  { key: "career",        label: "Career",         emoji: "💼", description: "Work, profession, calling" },
  { key: "finance",       label: "Finance",        emoji: "💰", description: "Income, savings, financial peace" },
  { key: "family",        label: "Family",         emoji: "👨‍👩‍👧", description: "Spouse, children, immediate family" },
  { key: "relatives",     label: "Relatives",      emoji: "🤝", description: "Extended family relationships" },
  { key: "acquaintances", label: "Acquaintances",  emoji: "👥", description: "Friends, colleagues, community" },
  { key: "advocate",      label: "Advocate",       emoji: "🕊️", description: "Service, intercession, speaking up" },
  { key: "environment",   label: "Environment",    emoji: "🌿", description: "Home, neighbourhood, surroundings" },
] as const;

// ── Helpers ───────────────────────────────────────────────────────────────────

function scoreToState(score: number): string {
  if (score >= 8) return "THRIVING";
  if (score >= 6) return "PERSEVERING";
  if (score >= 4) return "NEUTRAL";
  return "CHALLENGED";
}

const STATE_STYLES: Record<string, string> = {
  THRIVING:    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  PERSEVERING: "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-400",
  NEUTRAL:     "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  CHALLENGED:  "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400",
};

const BAR_COLORS: Record<string, string> = {
  THRIVING:    "bg-emerald-500",
  PERSEVERING: "bg-sky-500",
  NEUTRAL:     "bg-amber-400",
  CHALLENGED:  "bg-red-500",
};

const CARD_GRADIENTS: Record<string, string> = {
  THRIVING:    "from-emerald-50 to-white dark:from-emerald-950/20 dark:to-gray-900",
  PERSEVERING: "from-sky-50 to-white dark:from-sky-950/20 dark:to-gray-900",
  NEUTRAL:     "from-amber-50 to-white dark:from-amber-950/20 dark:to-gray-900",
  CHALLENGED:  "from-red-50 to-white dark:from-red-950/20 dark:to-gray-900",
};

const CARD_BORDERS: Record<string, string> = {
  THRIVING:    "border-emerald-200 dark:border-emerald-900",
  PERSEVERING: "border-sky-200 dark:border-sky-900",
  NEUTRAL:     "border-amber-200 dark:border-amber-900",
  CHALLENGED:  "border-red-200 dark:border-red-900",
};

// ── Component ─────────────────────────────────────────────────────────────────

const Balance = () => {
  const [loading, setLoading] = useState(true);
  const [overallScore, setOverallScore] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [states, setStates] = useState<Record<string, string>>({});
  const [averages, setAverages] = useState<Record<string, number> | null>(null);
  const [hasCheckInData, setHasCheckInData] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [maturityRes, statesRes, ciDashRes] = await Promise.allSettled([
        dashboardApi.getMaturity(),
        dashboardApi.getStates(),
        checkInApi.getDashboard(),
      ]);

      // Check-in dashboard first — gates everything else
      if (ciDashRes.status === "fulfilled") {
        const count = ciDashRes.value.data?.count ?? 0;
        setHasCheckInData(count > 0);
        if (count > 0 && ciDashRes.value.data?.averages) {
          setAverages(ciDashRes.value.data.averages);
        }
      }

      // Maturity → overall score + per-category scores
      if (maturityRes.status === "fulfilled") {
        setOverallScore(maturityRes.value.data?.overall_maturity ?? 0);
        setScores(maturityRes.value.data?.per_category ?? {});
      }

      // States → per-category state labels
      if (statesRes.status === "fulfilled") {
        setStates(statesRes.value.data ?? {});
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const overallState = scoreToState(overallScore);

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">

        {/* Hero */}
        <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 dark:from-emerald-800 dark:via-emerald-900 dark:to-teal-950">
          <div className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="p-3 bg-white/10 rounded-2xl shrink-0">
                <LayoutGrid className="h-8 w-8 text-white" />
              </div>
              <div>
                <p className="text-emerald-200 text-xs font-medium uppercase tracking-widest mb-1">WLB Scorecards</p>
                <h1 className="text-2xl font-bold text-white">Life Balance</h1>
                <p className="text-emerald-200 text-sm mt-0.5">10 life areas · based on your check-ins</p>
              </div>
            </div>
            <Button
              onClick={() => setCheckInOpen(true)}
              className="bg-white text-emerald-700 hover:bg-emerald-50 font-semibold gap-2 shadow-md shrink-0"
            >
              <CalendarCheck className="h-4 w-4" /> Check In
            </Button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-8">

          {/* Overall Summary Card */}
          {loading ? (
            <div className="h-28 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-xl mb-6" />
          ) : !hasCheckInData ? (
            <Card className="border-sky-100 dark:border-gray-800 shadow-sm mb-6">
              <CardContent className="pt-6 text-center py-10">
                <p className="text-4xl mb-3">📊</p>
                <p className="text-base font-semibold text-foreground mb-1">No scorecard data yet</p>
                <p className="text-sm text-muted-foreground">
                  Submit your first daily check-in to see your WLB scorecards across all 10 life areas.
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border shadow-sm mb-6">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Overall Maturity</p>
                    <div className="flex items-end gap-1.5">
                      <span className="text-5xl font-bold text-foreground tabular-nums">{overallScore}</span>
                      <span className="text-xl text-muted-foreground mb-1">/10</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Average across all 10 life areas</p>
                  </div>
                  <span className={`text-sm font-semibold px-4 py-2 rounded-full ${STATE_STYLES[overallState]}`}>
                    {overallState}
                  </span>
                </div>
                <div className="mt-4 bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${BAR_COLORS[overallState]}`}
                    style={{ width: `${(overallScore / 10) * 100}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* 10 Category Cards Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="h-40 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : !hasCheckInData ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((cat) => (
                <Card key={cat.key} className="border-gray-100 dark:border-gray-800 shadow-sm opacity-40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
                      <span className="text-lg">{cat.emoji}</span>
                      {cat.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-end gap-1 mb-2">
                      <span className="text-3xl font-bold text-muted-foreground">—</span>
                      <span className="text-sm text-muted-foreground mb-1">/10</span>
                    </div>
                    <div className="bg-muted rounded-full h-1.5 mb-2">
                      <div className="h-1.5 rounded-full bg-muted-foreground/20 w-0" />
                    </div>
                    <p className="text-xs text-muted-foreground">{cat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((cat) => {
                const score = scores[cat.key] ?? 0;
                const state = states[cat.key] ?? scoreToState(score);
                const avg = averages ? (averages[cat.key] ?? null) : null;
                const barColor = BAR_COLORS[state];
                const badgeStyle = STATE_STYLES[state];

                const cardBorder = CARD_BORDERS[state];

                return (
                  <Card key={cat.key} className={`shadow-sm hover:shadow-md transition-shadow border ${cardBorder}`}>
                    <div className={`h-1 rounded-t-lg ${barColor}`} />
                    <CardHeader className="pb-2 pt-3">
                      <CardTitle className="text-sm font-medium flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <span className="text-xl">{cat.emoji}</span>
                          <span className="font-semibold">{cat.label}</span>
                        </span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeStyle}`}>
                          {state}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-end gap-1 mb-2">
                        <span className="text-3xl font-bold text-foreground">{score}</span>
                        <span className="text-sm text-muted-foreground mb-1">/10</span>
                      </div>
                      <div className="bg-muted/70 rounded-full h-2 mb-3">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${barColor}`}
                          style={{ width: `${(score / 10) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground leading-snug">{cat.description}</p>
                      {avg !== null && (
                        <p className="text-xs text-muted-foreground mt-1.5">
                          7-day avg: <span className="font-semibold">{avg}/10</span>
                        </p>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

        </div>
      </div>

      <CheckInModal
        open={checkInOpen}
        onOpenChange={setCheckInOpen}
        onSuccess={fetchData}
      />
    </PageLayout>
  );
};

export default Balance;
