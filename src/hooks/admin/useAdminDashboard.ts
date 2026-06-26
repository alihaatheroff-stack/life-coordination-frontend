import { useCallback, useEffect, useState } from "react";
import {
  type AuditLogEntry,
  type DashboardStats,
  fetchDashboardData,
} from "@/services/admin/dashboardApi";

export function useAdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    activeUsers: 0,
    pendingVerifications: 0,
    flaggedContent: 0,
  });
  const [recentActivity, setRecentActivity] = useState<AuditLogEntry[]>([]);

  const loadDashboardData = useCallback(async () => {
    try {
      const data = await fetchDashboardData();
      setStats(data.stats);
      setRecentActivity(data.recentActivity);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
  }, []);

  useEffect(() => {
    void loadDashboardData();
  }, [loadDashboardData]);

  return { stats, recentActivity };
}
