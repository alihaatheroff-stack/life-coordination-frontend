export interface GoalExtra {
  category: string;
  targetDate: string | null;
  whyMatters: string;
  actionSteps: { text: string; done: boolean }[];
  progress: number;
}

const DEFAULTS: GoalExtra = {
  category: "Spiritual",
  targetDate: null,
  whyMatters: "",
  actionSteps: [],
  progress: 0,
};

export function parseGoalBody(raw: string | null): GoalExtra {
  if (!raw) return { ...DEFAULTS };
  try {
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULTS };
  }
}

export function resolveGoalProgressPercent(
  body: string | null,
  status?: string
): number {
  const { progress } = parseGoalBody(body);

  if (typeof progress === "number" && progress > 0) {
    return Math.min(100, Math.max(0, progress));
  }

  if (status === "ACHIEVED") return 100;
  if (status === "ACTIVE") return 50;

  return 0;
}
