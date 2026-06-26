import { supabase } from "@/integrations/supabase/client";

export interface AIChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function invokeDeepseekChat(
  message: string,
  conversationHistory: AIChatMessage[]
): Promise<string> {
  const { data, error } = await supabase.functions.invoke("deepseek-chat", {
    body: { message, conversationHistory },
  });

  if (error) throw error;
  return data.reply as string;
}
