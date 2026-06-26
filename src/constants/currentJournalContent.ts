export const CURRENT_REMINDERS = [
  "Record today's voice or video check-in.",
  "Reaffirm your active lens before journaling.",
  "Name one thing that was good in today.",
] as const;

export const CURRENT_WLB_CATEGORIES = [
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

export const CURRENT_DAY_START_TIMES = [
  "5 AM",
  "6 AM",
  "7 AM",
  "8 AM",
  "9 AM",
  "10 AM",
] as const;

export const CURRENT_STATE_OPTIONS = [
  { value: "thriving", label: "Thriving", emoji: "🌟" },
  { value: "persevering", label: "Persevering", emoji: "💪" },
  { value: "neutral", label: "Neutral", emoji: "🌱" },
  { value: "challenged", label: "Challenged", emoji: "🙏" },
] as const;

const MATURITY_STAGE_BY_SCORE: Record<number, string> = {
  1: "Seedling",
  2: "Seedling",
  3: "Groundwork",
  4: "Groundwork",
  5: "Rooting",
  6: "Rooting",
  7: "Branching",
  8: "Branching",
  9: "Flourishing",
  10: "Flourishing",
};

export function getMaturityStageLabel(score: number): string {
  const clamped = Math.min(10, Math.max(1, Math.round(score)));
  return MATURITY_STAGE_BY_SCORE[clamped] ?? "Seedling";
}

export const CURRENT_PERSPECTIVE_LENSES = [
  {
    id: "bible",
    label: "Bible",
    emoji: "📖",
    prompt: "Write what Scripture says is true about today.",
  },
  {
    id: "boc",
    label: "BOC",
    emoji: "🏛️",
    prompt: "Write how the Body of Christ might see today.",
  },
  {
    id: "good",
    label: "Good",
    emoji: "✨",
    prompt: "Name what was good in today — even something small.",
  },
  {
    id: "ai_take",
    label: "AI",
    emoji: "🤖",
    prompt: "Let patterns in today surface — what stands out?",
  },
  {
    id: "bad",
    label: "Bad",
    emoji: "⚠️",
    prompt: "Name what hurt or felt hard today — honestly.",
  },
  {
    id: "reframe",
    label: "Reframe",
    emoji: "🔄",
    prompt: "Write what you understand differently about today now.",
  },
] as const;

export function getPerspectivePrompt(lensId: string | null): string {
  if (!lensId) {
    return "Choose a lens to shape how you journal today.";
  }
  return (
    CURRENT_PERSPECTIVE_LENSES.find((lens) => lens.id === lensId)?.prompt ??
    "Choose a lens to shape how you journal today."
  );
}

export const CURRENT_JOURNAL_PREFS_KEY = "current-journal:prefs";
