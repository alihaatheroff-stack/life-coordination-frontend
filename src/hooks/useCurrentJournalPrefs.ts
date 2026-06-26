import { useCallback, useState } from "react";
import {
  CURRENT_DAY_START_TIMES,
  CURRENT_JOURNAL_PREFS_KEY,
} from "@/constants/currentJournalContent";

type DayStartTime = (typeof CURRENT_DAY_START_TIMES)[number];

export type CurrentJournalPrefs = {
  wlbCategory: string | null;
  dayStartTimes: DayStartTime[];
  currentState: string | null;
  maturityScore: number;
  activeLens: string | null;
};

const DEFAULT_PREFS: CurrentJournalPrefs = {
  wlbCategory: null,
  dayStartTimes: [],
  currentState: null,
  maturityScore: 5,
  activeLens: null,
};

function loadPrefs(): CurrentJournalPrefs {
  if (typeof window === "undefined") return { ...DEFAULT_PREFS };
  try {
    const raw = sessionStorage.getItem(CURRENT_JOURNAL_PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs(prefs: CurrentJournalPrefs) {
  try {
    sessionStorage.setItem(CURRENT_JOURNAL_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

export function useCurrentJournalPrefs() {
  const [prefs, setPrefs] = useState<CurrentJournalPrefs>(loadPrefs);

  const updatePrefs = useCallback((patch: Partial<CurrentJournalPrefs>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      savePrefs(next);
      return next;
    });
  }, []);

  const toggleDayStartTime = useCallback((time: DayStartTime) => {
    setPrefs((prev) => {
      const selected = prev.dayStartTimes.includes(time);
      const dayStartTimes = selected
        ? prev.dayStartTimes.filter((t) => t !== time)
        : [...prev.dayStartTimes, time];
      const next = { ...prev, dayStartTimes };
      savePrefs(next);
      return next;
    });
  }, []);

  const toggleWlbCategory = useCallback((key: string) => {
    setPrefs((prev) => {
      const next = {
        ...prev,
        wlbCategory: prev.wlbCategory === key ? null : key,
      };
      savePrefs(next);
      return next;
    });
  }, []);

  const toggleState = useCallback((value: string) => {
    setPrefs((prev) => {
      const next = {
        ...prev,
        currentState: prev.currentState === value ? null : value,
      };
      savePrefs(next);
      return next;
    });
  }, []);

  const toggleLens = useCallback((id: string) => {
    setPrefs((prev) => {
      const next = {
        ...prev,
        activeLens: prev.activeLens === id ? null : id,
      };
      savePrefs(next);
      return next;
    });
  }, []);

  return {
    prefs,
    updatePrefs,
    toggleDayStartTime,
    toggleWlbCategory,
    toggleState,
    toggleLens,
  };
}
