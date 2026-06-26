import { supabase } from "@/integrations/supabase/client";

export type TimeRange = "7d" | "30d" | "90d" | "1y";

export interface AnalyticsData {
  totalUsers: number;
  activeUsers: number;
  totalPosts: number;
  totalVideos: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  userGrowth: { created_at: string }[];
}

export async function fetchAnalytics(timeRange: TimeRange): Promise<AnalyticsData> {
  const daysAgo =
    timeRange === "7d"
      ? 7
      : timeRange === "30d"
        ? 30
        : timeRange === "90d"
          ? 90
          : 365;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - daysAgo);

  const [
    { count: totalUsers },
    { count: activeUsers },
    { count: totalPosts },
    { count: totalVideos },
    { count: totalViews },
    { data: likesData },
    { data: commentsData },
    { data: recentUsers },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .gte("last_activity", startDate.toISOString()),
    supabase.from("social_posts").select("*", { count: "exact", head: true }),
    supabase.from("videos").select("*", { count: "exact", head: true }),
    supabase.from("video_views").select("*", { count: "exact", head: true }),
    supabase.from("social_posts").select("like_count"),
    supabase.from("social_posts").select("comment_count"),
    supabase
      .from("profiles")
      .select("created_at")
      .order("created_at", { ascending: false })
      .limit(100),
  ]);

  const totalLikesSum =
    likesData?.reduce((sum, post) => sum + (post.like_count || 0), 0) || 0;
  const totalCommentsSum =
    commentsData?.reduce((sum, post) => sum + (post.comment_count || 0), 0) ||
    0;

  return {
    totalUsers: totalUsers || 0,
    activeUsers: activeUsers || 0,
    totalPosts: totalPosts || 0,
    totalVideos: totalVideos || 0,
    totalViews: totalViews || 0,
    totalLikes: totalLikesSum,
    totalComments: totalCommentsSum,
    userGrowth: recentUsers || [],
  };
}
