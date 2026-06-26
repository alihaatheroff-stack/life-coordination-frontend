import { useQuery } from "@tanstack/react-query";
import { fetchAnalytics, type TimeRange } from "@/services/admin/analyticsApi";

export function useAdminAnalytics(timeRange: TimeRange) {
  return useQuery({
    queryKey: ["admin-analytics", timeRange],
    queryFn: () => fetchAnalytics(timeRange),
  });
}

export type { TimeRange };
