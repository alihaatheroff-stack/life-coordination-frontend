import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export { getCurrentUserId };

export interface LifeCoordChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function invokeLifeCoordChat(
  messages: LifeCoordChatMessage[],
  userId: string
): Promise<string> {
  const { data, error } = await supabase.functions.invoke("life-coord-chat", {
    body: { messages, userId },
  });

  if (error) throw error;
  return data.generatedText as string;
}
