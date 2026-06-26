import type { TimeScale } from "@/constants/futurePlanner";
import type { SlotTasksMap } from "@/lib/plannerSlotTasks";
import {
  addDays,
  addMonths,
  addQuarters,
  addYears,
  format,
  getDaysInMonth,
  startOfMonth,
} from "date-fns";

export interface PlannerSlot {
  id: string;
  label: string;
  sublabel: string;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function hourSublabel(minute: number, total: number): string {
  if (minute === 0) return "END OF HOUR";
  if (minute === total) return "START OF HOUR";
  const left = total - minute;
  return left === 1 ? "1 MINUTE LEFT" : `${left} MINUTES LEFT`;
}

export type SlotGenerationOptions = {
  useWakingDaySlots?: boolean;
  use12Hour?: boolean;
};

function formatHourLabel(hour24: number, use12Hour: boolean): string {
  const date = new Date();
  date.setHours(hour24, 0, 0, 0);
  return use12Hour ? format(date, "h:mm a") : format(date, "HH:mm");
}

/** Current journal day view — waking hours (7 AM–10 PM) in 12h, or full 24h day */
export function generateCurrentDaySlots(use12Hour: boolean): PlannerSlot[] {
  if (use12Hour) {
    return Array.from({ length: 16 }, (_, i) => {
      const hour24 = i + 7;
      return {
        id: `day-hour-${hour24}`,
        label: formatHourLabel(hour24, true),
        sublabel:
          hour24 === 7 ? "START OF DAY" : hour24 === 22 ? "END OF DAY" : `${22 - hour24}h LEFT`,
      };
    });
  }

  return Array.from({ length: 24 }, (_, hour24) => ({
    id: `day-hour-${hour24}`,
    label: formatHourLabel(hour24, false),
    sublabel:
      hour24 === 0 ? "MIDNIGHT" : hour24 === 12 ? "NOON" : hour24 === 23 ? "END OF DAY" : `${23 - hour24}h LEFT`,
  }));
}

export function generateSlots(
  scale: TimeScale,
  anchorDate: Date,
  options?: SlotGenerationOptions
): PlannerSlot[] {
  const use12Hour = options?.use12Hour ?? true;

  if (options?.useWakingDaySlots && scale === "day") {
    return generateCurrentDaySlots(use12Hour);
  }

  switch (scale) {
    case "precise":
      return Array.from({ length: 10 }, (_, i) => ({
        id: `precise-${i}`,
        label: `0.${i}`,
        sublabel: i === 0 ? "START" : `${i * 100}ms`,
      }));

    case "minute":
      return Array.from({ length: 60 }, (_, i) => ({
        id: `sec-${i}`,
        label: `00:${pad2(i)}`,
        sublabel: i === 0 ? "START OF MINUTE" : i === 59 ? "END OF MINUTE" : `${60 - i}s LEFT`,
      }));

    case "hour":
      return Array.from({ length: 61 }, (_, i) => ({
        id: `min-${i}`,
        label: `${pad2(Math.floor(i / 60))}:${pad2(i % 60)}`,
        sublabel: hourSublabel(i, 60),
      }));

    case "half-day":
      return Array.from({ length: 12 }, (_, i) => {
        const hour = i * 2;
        return {
          id: `half-${i}`,
          label: `${pad2(hour)}:00`,
          sublabel: i === 0 ? "START OF HALF DAY" : i === 11 ? "END OF HALF DAY" : `+${i * 2}h`,
        };
      });

    case "day":
      return Array.from({ length: 24 }, (_, i) => ({
        id: `hour-${i}`,
        label: `${pad2(i)}:00`,
        sublabel: i === 0 ? "MIDNIGHT" : i === 12 ? "NOON" : i === 23 ? "END OF DAY" : `${24 - i}h LEFT`,
      }));

    case "week": {
      const start = addDays(anchorDate, -anchorDate.getDay());
      return Array.from({ length: 7 }, (_, i) => {
        const d = addDays(start, i);
        return {
          id: `day-${i}`,
          label: format(d, "EEE"),
          sublabel: format(d, "MMM d"),
        };
      });
    }

    case "month": {
      const days = getDaysInMonth(anchorDate);
      const monthStart = startOfMonth(anchorDate);
      return Array.from({ length: days }, (_, i) => {
        const d = addDays(monthStart, i);
        return {
          id: `dom-${i}`,
          label: format(d, "d"),
          sublabel: format(d, "EEE"),
        };
      });
    }

    case "quarter":
      return Array.from({ length: 13 }, (_, i) => {
        const d = addDays(anchorDate, i * 7);
        return {
          id: `wk-${i}`,
          label: `Wk ${i + 1}`,
          sublabel: format(d, "MMM d"),
        };
      });

    case "year":
      return Array.from({ length: 12 }, (_, i) => {
        const d = addMonths(startOfMonth(anchorDate), i);
        return {
          id: `mon-${i}`,
          label: format(d, "MMM"),
          sublabel: format(d, "yyyy"),
        };
      });

    case "2.5yr":
      return Array.from({ length: 10 }, (_, i) => {
        const d = addQuarters(anchorDate, i);
        return {
          id: `q25-${i}`,
          label: `Q${(d.getMonth() / 3 + 1) | 0}`,
          sublabel: format(d, "yyyy"),
        };
      });

    case "5yr":
      return Array.from({ length: 20 }, (_, i) => {
        const d = addQuarters(anchorDate, i);
        return {
          id: `q5-${i}`,
          label: `Q${(d.getMonth() / 3 + 1) | 0}`,
          sublabel: format(d, "yyyy"),
        };
      });

    case "10yr":
    case "15yr":
    case "20yr":
    case "25yr":
    case "50yr": {
      const years = scale === "10yr" ? 10 : scale === "15yr" ? 15 : scale === "20yr" ? 20 : scale === "25yr" ? 25 : 50;
      return Array.from({ length: years }, (_, i) => {
        const d = addYears(anchorDate, i);
        return {
          id: `yr-${i}`,
          label: format(d, "yyyy"),
          sublabel: i === 0 ? "START" : i === years - 1 ? "END" : `Year ${i + 1}`,
        };
      });
    }

    default:
      return [];
  }
}

export function getScaleMeta(scale: TimeScale, anchorDate: Date) {
  const slots = generateSlots(scale, anchorDate);
  return { slots, count: slots.length };
}

export function getScaleSectionTitle(
  scale: TimeScale,
  dayScaleSectionTitle: string | null = null
): string {
  if (dayScaleSectionTitle && scale === "day") {
    return dayScaleSectionTitle;
  }
  const meta = TIME_SCALE_META[scale];
  return `${meta.title} · ${meta.granularity}`;
}

export function storageKey(
  date: Date,
  scale: TimeScale,
  storagePrefix: "future-planner" | "current-planner",
  userId?: string | null
) {
  const userPart = userId ? `user:${userId}:` : "";
  return `${userPart}${storagePrefix}:${format(date, "yyyy-MM-dd")}:${scale}`;
}

const RESTORE_HISTORY_LIMIT = 8;
export const CURRENT_RESTORE_HISTORY_KEY = "current-planner:restore-history";

export function restoreHistoryKey(userId?: string | null) {
  return userId
    ? `current-planner:user:${userId}:restore-history`
    : CURRENT_RESTORE_HISTORY_KEY;
}

export function pushRestoreSnapshot(
  storagePrefix: "future-planner" | "current-planner",
  persistKey: string,
  values: SlotTasksMap,
  userId?: string | null
) {
  if (storagePrefix !== "current-planner") return;
  try {
    const raw = localStorage.getItem(restoreHistoryKey(userId));
    const history: { key: string; values: SlotTasksMap; savedAt: string }[] = raw
      ? JSON.parse(raw)
      : [];
    const next = [
      { key: persistKey, values, savedAt: new Date().toISOString() },
      ...history.filter((entry) => entry.key !== persistKey),
    ].slice(0, RESTORE_HISTORY_LIMIT);
    localStorage.setItem(restoreHistoryKey(userId), JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

export function loadRestoreSnapshots(
  storagePrefix: "future-planner" | "current-planner",
  userId?: string | null
) {
  if (storagePrefix !== "current-planner") return [];
  try {
    const raw = localStorage.getItem(restoreHistoryKey(userId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const TIME_SCALE_META: Record<TimeScale, { title: string; granularity: string }> = {
  precise: { title: "Precise", granularity: "by second" },
  minute: { title: "Minute", granularity: "by second" },
  hour: { title: "Hour", granularity: "by minute" },
  "half-day": { title: "½ Day", granularity: "by hour" },
  day: { title: "Day", granularity: "by hour" },
  week: { title: "Week", granularity: "by day" },
  month: { title: "Month", granularity: "by day" },
  quarter: { title: "Quarter", granularity: "by week" },
  year: { title: "Year", granularity: "by month" },
  "2.5yr": { title: "2.5 yr", granularity: "by quarter" },
  "5yr": { title: "5 yr", granularity: "by quarter" },
  "10yr": { title: "10 yr", granularity: "by year" },
  "15yr": { title: "15 yr", granularity: "by year" },
  "20yr": { title: "20 yr", granularity: "by year" },
  "25yr": { title: "25 yr", granularity: "by year" },
  "50yr": { title: "50 yr", granularity: "by year" },
};
