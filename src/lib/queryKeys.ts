export const queryKeys = {
  profile: ["profile"] as const,
  journal: (limit = 20) => ["journal", { limit }] as const,
  journalCount: ["journal", "count"] as const,
  goals: ["goals"] as const,
  goalsCount: ["goals", "count"] as const,
  notifications: (userId: string) => ["notifications", userId] as const,
  dashboardMaturity: ["dashboard", "maturity"] as const,
  dashboardStates: ["dashboard", "states"] as const,
  checkInDashboard: ["check-in", "dashboard"] as const,
  coordinatorDashboard: ["coordinator", "dashboard"] as const,
};
