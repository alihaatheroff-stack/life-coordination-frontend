import { api } from "@/lib/axiosClient";

export const dashboardApi = {
  getScores: () => api.get("/dashboard/scores"),
  getMaturity: () => api.get("/dashboard/maturity"),
  getStates: () => api.get("/dashboard/states"),
  getHistory: (category: string, days = 30) =>
    api.get("/dashboard/history", { params: { category, days } }),
  getMetrics: () => api.get("/dashboard-metrics"),
};
