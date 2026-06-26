import { PlannerShell } from "@/components/planner/PlannerShell";
import { CURRENT_PLANNER_CONFIG } from "@/components/planner/plannerConfig";

export function CurrentPlanner() {
  return <PlannerShell config={CURRENT_PLANNER_CONFIG} />;
}
