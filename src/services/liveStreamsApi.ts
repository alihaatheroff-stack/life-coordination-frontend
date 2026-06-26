import { supabase } from "@/integrations/supabase/client";

export interface LiveStream {
  id: string;
  title: string;
  description: string;
  thumbnail_url: string | null;
  status: string;
  viewer_count: number;
  started_at: string | null;
  user_id: string;
  profile?: {
    email: string | null;
  };
}

export async function fetchLiveStreams(
  activeTab: string
): Promise<LiveStream[]> {
  let query = supabase.from("live_streams").select("*");

  if (activeTab === "live") {
    query = query.eq("status", "live");
  } else if (activeTab === "upcoming") {
    query = query.eq("status", "idle");
  }

  query = query.order("created_at", { ascending: false });

  const { data, error } = await query;
  if (error) throw error;

  const userIds = [...new Set(data?.map((s) => s.user_id))];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email")
    .in("user_id", userIds);

  const profileMap = new Map(profilesData?.map((p) => [p.user_id, p]) || []);

  return (data || []).map((stream) => ({
    ...stream,
    profile: profileMap.get(stream.user_id),
  }));
}

export function subscribeToLiveStreamChanges(
  onChange: () => void
): () => void {
  const channel = supabase
    .channel("live-streams-changes")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "live_streams",
      },
      () => onChange()
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
