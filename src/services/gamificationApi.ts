import { supabase } from "@/integrations/supabase/client";

export interface UserLevel {
  level: number;
  experience_points: number;
  total_points_earned: number;
  streak_days: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  rarity: string;
  earned_at?: string;
}

export interface ExperienceLog {
  id: string;
  action_type: string;
  points_earned: number;
  description: string;
  created_at: string;
}

export async function fetchOrCreateUserLevel(userId: string): Promise<UserLevel> {
  const { data: levelData, error: levelError } = await supabase
    .from("user_levels")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (levelError && levelError.code !== "PGRST116") throw levelError;

  if (!levelData) {
    const { data: newLevel, error: createError } = await supabase
      .from("user_levels")
      .insert({ user_id: userId })
      .select()
      .single();

    if (createError) throw createError;
    return newLevel;
  }

  return levelData;
}

export async function fetchUserLevel(userId: string): Promise<UserLevel | null> {
  const { data, error } = await supabase
    .from("user_levels")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error && error.code !== "PGRST116") throw error;
  return data ?? null;
}

export async function fetchAllBadges(): Promise<Badge[]> {
  const { data, error } = await supabase
    .from("badges")
    .select("*")
    .order("rarity");

  if (error) throw error;
  return data || [];
}

export async function fetchEarnedBadges(userId: string): Promise<Badge[]> {
  const { data, error } = await supabase
    .from("user_badges")
    .select("badge_id, earned_at, badges(*)")
    .eq("user_id", userId);

  if (error) throw error;

  return (data || []).map((ub) => ({
    ...(ub.badges as Badge),
    earned_at: ub.earned_at,
  }));
}

export async function fetchExperienceLogs(userId: string, limit = 10): Promise<ExperienceLog[]> {
  const { data, error } = await supabase
    .from("experience_logs")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data || [];
}
