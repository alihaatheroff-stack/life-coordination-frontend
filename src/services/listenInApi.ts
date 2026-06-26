import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export { getCurrentUserId };

export interface ListenInSettings {
  enabled: boolean;
  analyze_messages: boolean;
  analyze_posts: boolean;
  analyze_comments: boolean;
  receive_check_ins: boolean;
  notify_on_positive: boolean;
  intervention_frequency_hours: number;
}

export interface EmotionalEvent {
  id: string;
  detected_emotion: string;
  content_preview: string;
  severity: string;
  created_at: string;
}

export async function fetchListenInSettings(
  userId: string
): Promise<ListenInSettings | null> {
  const { data, error } = await supabase
    .from("listen_in_settings")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error && error.code !== "PGRST116") throw error;
  if (!data) return null;

  return {
    enabled: data.enabled,
    analyze_messages: data.analyze_messages,
    analyze_posts: data.analyze_posts,
    analyze_comments: data.analyze_comments,
    receive_check_ins: data.receive_check_ins,
    notify_on_positive: data.notify_on_positive,
    intervention_frequency_hours: data.intervention_frequency_hours,
  };
}

export async function fetchEmotionalEvents(
  userId: string
): Promise<EmotionalEvent[]> {
  const { data, error } = await supabase
    .from("emotional_events")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) throw error;
  return data || [];
}

export async function saveListenInSettings(
  userId: string,
  settings: ListenInSettings
): Promise<void> {
  const { error } = await supabase
    .from("listen_in_settings")
    .upsert({ user_id: userId, ...settings });

  if (error) throw error;
}
