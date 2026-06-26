export type TimeScale =
  | "precise"
  | "minute"
  | "hour"
  | "half-day"
  | "day"
  | "week"
  | "month"
  | "quarter"
  | "year"
  | "2.5yr"
  | "5yr"
  | "10yr"
  | "15yr"
  | "20yr"
  | "25yr"
  | "50yr";

export interface TimeScaleOption {
  id: TimeScale;
  label: string;
  sectionTitle: string;
  sectionSubtitle: string;
}

export const TIME_SCALE_OPTIONS: TimeScaleOption[] = [
  { id: "precise", label: "Precise", sectionTitle: "Precise", sectionSubtitle: "by second" },
  { id: "minute", label: "Minute", sectionTitle: "Minute", sectionSubtitle: "by second" },
  { id: "hour", label: "Hour", sectionTitle: "Hour", sectionSubtitle: "by minute" },
  { id: "half-day", label: "½ Day", sectionTitle: "Half Day", sectionSubtitle: "by hour" },
  { id: "day", label: "Day", sectionTitle: "Day", sectionSubtitle: "by hour" },
  { id: "week", label: "Week", sectionTitle: "Week", sectionSubtitle: "by day" },
  { id: "month", label: "Month", sectionTitle: "Month", sectionSubtitle: "by day" },
  { id: "quarter", label: "Quarter", sectionTitle: "Quarter", sectionSubtitle: "by week" },
  { id: "year", label: "Year", sectionTitle: "Year", sectionSubtitle: "by month" },
  { id: "2.5yr", label: "2.5 yr", sectionTitle: "2.5 Years", sectionSubtitle: "by quarter" },
  { id: "5yr", label: "5 yr", sectionTitle: "5 Years", sectionSubtitle: "by quarter" },
  { id: "10yr", label: "10 yr", sectionTitle: "10 Years", sectionSubtitle: "by year" },
  { id: "15yr", label: "15 yr", sectionTitle: "15 Years", sectionSubtitle: "by year" },
  { id: "20yr", label: "20 yr", sectionTitle: "20 Years", sectionSubtitle: "by year" },
  { id: "25yr", label: "25 yr", sectionTitle: "25 Years", sectionSubtitle: "by year" },
  { id: "50yr", label: "50 yr", sectionTitle: "50 Years", sectionSubtitle: "by year" },
];

export const PLANNER_STORAGE_KEY = "lc-future-planner";

export type QuickToolType =
  | "alarm"
  | "stopwatch"
  | "countdown"
  | "voice-note"
  | "video-note"
  | "attach-file";
