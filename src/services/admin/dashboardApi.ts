import { supabase } from "@/integrations/supabase/client";

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  pendingVerifications: number;
  flaggedContent: number;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  created_at: string;
}

export async function fetchDashboardData(): Promise<{
  stats: DashboardStats;
  recentActivity: AuditLogEntry[];
}> {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [
    { count: totalUsers },
    { count: activeUsers },
    { count: pendingVerifications },
    { count: flaggedContent },
    { data: logs },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .gte("last_activity", thirtyDaysAgo.toISOString()),
    supabase
      .from("id_verifications" as any)
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("content_reports" as any)
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("admin_audit_log" as any)
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  return {
    stats: {
      totalUsers: totalUsers || 0,
      activeUsers: activeUsers || 0,
      pendingVerifications: pendingVerifications || 0,
      flaggedContent: flaggedContent || 0,
    },
    recentActivity: (logs as AuditLogEntry[]) || [],
  };
}
