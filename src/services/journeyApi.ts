import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export { getCurrentUserId };

export interface UserJourney {
  user_id: string;
  current_step: number;
  responses: Record<string, string>;
  is_complete: boolean;
}

export interface JourneyProgress {
  journey_progress: number[];
  streak_count: number;
}

export async function fetchUserJourney(userId: string): Promise<UserJourney | null> {
  const { data, error } = await supabase
    .from("user_journey")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  return data as UserJourney | null;
}

export async function createUserJourney(userId: string): Promise<void> {
  const { error } = await supabase
    .from("user_journey")
    .insert({ user_id: userId, current_step: 1 });

  if (error) throw error;
}

export async function upsertUserJourney(
  userId: string,
  responses: Record<string, string>,
  currentStep: number,
  isComplete: boolean
): Promise<void> {
  const { error } = await supabase.from("user_journey").upsert(
    {
      user_id: userId,
      responses,
      current_step: currentStep,
      is_complete: isComplete,
    },
    { onConflict: "user_id" }
  );

  if (error) throw error;
}

export async function fetchJourneyProgress(userId: string): Promise<JourneyProgress> {
  const { data } = await supabase
    .from("profiles")
    .select("journey_progress, streak_count")
    .eq("user_id", userId)
    .single();

  return {
    journey_progress: data?.journey_progress || [],
    streak_count: data?.streak_count || 0,
  };
}
