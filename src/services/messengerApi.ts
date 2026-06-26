import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export interface GlobalMessage {
  id: string;
  sender_id: string;
  content: string;
  created_at: string;
}

export { getCurrentUserId };

export async function fetchGlobalMessages(): Promise<GlobalMessage[]> {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: true })
    .limit(100);

  if (error) throw error;
  return data || [];
}

export async function sendGlobalMessage(
  userId: string,
  content: string
): Promise<GlobalMessage> {
  const { data, error } = await supabase
    .from("messages")
    .insert({ sender_id: userId, content })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export function subscribeToGlobalMessages(
  onInsert: (message: GlobalMessage) => void
): () => void {
  const channel = supabase
    .channel("messages")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "messages" },
      (payload) => onInsert(payload.new as GlobalMessage)
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
