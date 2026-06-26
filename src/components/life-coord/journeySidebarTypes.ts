import type { ReactNode } from "react";

export const ANONYMOUS_SUGGEST_VALUE = "__anonymous_suggest__";

export interface JourneyStep {
  id: number;
  title: string;
  icon: ReactNode;
  options?: { value: string; label: string }[];
  description?: string;
}

export interface JourneySidebarProps {
  selections: { [key: string]: string };
  onSelectionChange: (stepId: number, value: string, subValue?: string) => void;
  completedSteps: number[];
}
