import { api } from "@/lib/axiosClient";

export const alignmentApi = {
  analyze: (future_goals: string[], demographic_filters?: Record<string, unknown>) =>
    api.post("/alignment/analyze", { future_goals, demographic_filters: demographic_filters ?? {} }),
  getMatches: () => api.get("/alignment/match"),
  acceptAction: (action: { title: string; rationale: string; granularity: string }) =>
    api.post("/alignment/actions/accept", action),
};
