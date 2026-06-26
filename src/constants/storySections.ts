export type StorySectionDef = {
  id: string;
  num: number;
  title: string;
  description: string;
  color: string;
};

export const DEFAULT_STORY_SECTIONS: StorySectionDef[] = [
  {
    id: "story",
    num: 1,
    title: "Story",
    description: "Your raw narrative — what happened",
    color: "#f97316",
  },
  {
    id: "bible",
    num: 2,
    title: "Bible (Godly Perspective)",
    description: "Scripture's view on your story",
    color: "#3b82f6",
  },
  {
    id: "boc",
    num: 3,
    title: "Body of Christ Take (BOC)",
    description: "How the Church sees it",
    color: "#8b5cf6",
  },
  {
    id: "good",
    num: 4,
    title: "Good",
    description: "What was good in this season",
    color: "#22c55e",
  },
  {
    id: "ai_take",
    num: 5,
    title: "AI's Take",
    description: "Pattern + perspective from AI",
    color: "#06b6d4",
  },
  {
    id: "bad",
    num: 6,
    title: "Bad",
    description: "What hurt — loss, wrong, confusion",
    color: "#f43f5e",
  },
  {
    id: "readers_take",
    num: 7,
    title: "Reader's Take",
    description: "What someone reading might learn",
    color: "#f59e0b",
  },
  {
    id: "now_what",
    num: 8,
    title: "Now What",
    description: "One step you can take this week",
    color: "#10b981",
  },
  {
    id: "reframe",
    num: 9,
    title: "Re-frame (Me)",
    description: "What you understand now",
    color: "#6366f1",
  },
];
