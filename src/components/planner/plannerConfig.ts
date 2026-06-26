import type { TimeScale } from "@/constants/futurePlanner";

export type PlannerConfig = {
  storagePrefix: "future-planner" | "current-planner";
  defaultTimeScale: TimeScale;
  header: {
    plannerLabel: string | null;
    showGoalTitle: boolean;
    selectedDateFormat: string;
  };
  slots: {
    useWakingDaySlots: boolean;
    dayScaleSectionTitle: string | null;
  };
};

export const FUTURE_PLANNER_CONFIG: PlannerConfig = {
  storagePrefix: "future-planner",
  defaultTimeScale: "hour",
  header: {
    plannerLabel: "Future Planner",
    showGoalTitle: true,
    selectedDateFormat: "EEE, MMM d, yyyy",
  },
  slots: {
    useWakingDaySlots: false,
    dayScaleSectionTitle: null,
  },
};

export const CURRENT_PLANNER_CONFIG: PlannerConfig = {
  storagePrefix: "current-planner",
  defaultTimeScale: "day",
  header: {
    plannerLabel: null,
    showGoalTitle: false,
    selectedDateFormat: "EEEE, MMMM d, yyyy",
  },
  slots: {
    useWakingDaySlots: true,
    dayScaleSectionTitle: "Day · 24 hrs",
  },
};
