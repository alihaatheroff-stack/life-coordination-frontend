import { supabase } from "@/integrations/supabase/client";

export interface ChatSession {
  id: string;
  user1_id: string;
  user2_id: string;
  mode: string;
  is_active: boolean;
}

export interface ChatMessage {
  id: string;
  session_id: string;
  sender_id: string;
  message: string;
  created_at?: string;
}

export interface SmartMatchResult {
  match: string | null;
  reasons: string[];
}

export async function fetchBlockedUserIds(blockerId: string): Promise<string[]> {
  const { data: blockedUsers } = await supabase
    .from("blocked_users")
    .select("blocked_id")
    .eq("blocker_id", blockerId);

  return blockedUsers?.map((b) => b.blocked_id) || [];
}

export async function invokeSmartMatch(blockedIds: string[]): Promise<SmartMatchResult> {
  const { data: smartMatchResult, error: smartMatchError } = await supabase.functions.invoke(
    "smart-match",
    {
      body: { blockedIds, devMode: false, devUserId: null },
    }
  );

  if (!smartMatchError && smartMatchResult?.match) {
    return {
      match: smartMatchResult.match,
      reasons: smartMatchResult.reasons || [],
    };
  }

  return { match: null, reasons: [] };
}

export async function fetchAvailableProfileUserIds(
  excludeUserId: string
): Promise<string[]> {
  const { data: availableUsers } = await supabase
    .from("profiles")
    .select("user_id")
    .neq("user_id", excludeUserId);

  return availableUsers?.map((u) => u.user_id) || [];
}

export async function createChatSession(
  userId: string,
  matchedUserId: string,
  mode: string
): Promise<ChatSession> {
  const { data: session, error } = await supabase
    .from("chat_sessions")
    .insert([
      {
        user1_id: userId,
        user2_id: matchedUserId,
        mode: mode as "video" | "text",
        is_active: true,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return session;
}

export async function endChatSession(sessionId: string): Promise<void> {
  await supabase
    .from("chat_sessions")
    .update({
      is_active: false,
      ended_at: new Date().toISOString(),
    })
    .eq("id", sessionId);
}

export async function createChatReport(params: {
  reporterId: string;
  reportedId: string;
  sessionId: string;
  reason: string;
  description: string;
}): Promise<{ error: Error | null }> {
  const { error } = await supabase.from("chat_reports").insert({
    reporter_id: params.reporterId,
    reported_id: params.reportedId,
    session_id: params.sessionId,
    reason: params.reason,
    description: params.description,
  });

  return { error: error as Error | null };
}

export async function blockUserDuringChat(params: {
  blockerId: string;
  blockedId: string;
}): Promise<{ error: Error | null }> {
  const { error } = await supabase.from("blocked_users").insert({
    blocker_id: params.blockerId,
    blocked_id: params.blockedId,
    reason: "Blocked during chat",
  });

  return { error: error as Error | null };
}

export async function sendChatMessage(params: {
  sessionId: string;
  senderId: string;
  message: string;
}): Promise<{ error: Error | null }> {
  const { error } = await supabase.from("chat_messages").insert({
    session_id: params.sessionId,
    sender_id: params.senderId,
    message: params.message,
  });

  return { error: error as Error | null };
}

export function subscribeToChatMessages(
  sessionId: string,
  onMessage: (message: ChatMessage) => void
): () => void {
  const channel = supabase
    .channel(`chat-${sessionId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "chat_messages",
        filter: `session_id=eq.${sessionId}`,
      },
      (payload) => {
        onMessage(payload.new as ChatMessage);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
