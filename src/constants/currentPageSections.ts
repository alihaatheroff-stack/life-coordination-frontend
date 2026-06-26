export type CurrentPageSectionId =
  | "step-header"
  | "reminders"
  | "wlb"
  | "day-start"
  | "state-maturity"
  | "check-in"
  | "perspective-lens"
  | "journal-notes";

export type CurrentPageSectionDef = {
  id: CurrentPageSectionId;
  label: string;
};

export const CURRENT_PAGE_SECTIONS: CurrentPageSectionDef[] = [
  { id: "step-header", label: "Step header" },
  { id: "reminders", label: "Reminders" },
  { id: "wlb", label: "How is your work-life balance currently?" },
  { id: "day-start", label: "What time does your day start?" },
  { id: "state-maturity", label: "Where you are today (State + Maturity)" },
  { id: "check-in", label: "Today's check-in (voice/video)" },
  { id: "perspective-lens", label: "Which lens (Perspective tabs)" },
  { id: "journal-notes", label: "Timestamped journal notes" },
];

/** All toggleable page sections — the timestamped planner below stays on screen. */
export const CURRENT_HIDE_ALL_SECTIONS = CURRENT_PAGE_SECTIONS;

export const CURRENT_SECTION_VISIBILITY_KEY = "current-journal:section-visibility";

export const DEFAULT_CURRENT_SECTION_VISIBILITY: Record<CurrentPageSectionId, boolean> = {
  "step-header": false,
  reminders: false,
  wlb: false,
  "day-start": false,
  "state-maturity": false,
  "check-in": false,
  "perspective-lens": false,
  "journal-notes": false,
};

/** Planner is always on screen; this section is the write-a-note card only. */
export const CURRENT_PLANNER_ANCHOR_ID = "current-journal-planner";
