import { PlannerShell } from "@/components/planner/PlannerShell";
import { FUTURE_PLANNER_CONFIG } from "@/components/planner/plannerConfig";

export function FuturePlanner() {
  return <PlannerShell config={FUTURE_PLANNER_CONFIG} />;
}
