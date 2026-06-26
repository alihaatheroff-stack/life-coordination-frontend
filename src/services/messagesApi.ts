import { getCurrentUserId } from "@/lib/authUserId";
import { supabase } from "@/integrations/supabase/client";

export { getCurrentUserId };

export interface DirectMessage {
  id: string;
  content: string;
  sender_id: string;
  recipient_id: string;
  is_read: boolean;
  created_at: string;
}

export interface MessageThread {
  id: string;
  participant1_id: string;
  participant2_id: string;
  last_message_at: string;
  other_user?: {
    email: string;
  };
  latest_message?: DirectMessage;
}

export async function fetchMessageThreads(userId: string): Promise<MessageThread[]> {
  const { data: threadsData, error } = await supabase
    .from("message_threads")
    .select("*")
    .or(`participant1_id.eq.${userId},participant2_id.eq.${userId}`)
    .order("last_message_at", { ascending: false });

  if (error) throw error;

  return Promise.all((threadsData || []).map(async (thread) => {
    const otherUserId = thread.participant1_id === userId
      ? thread.participant2_id
      : thread.participant1_id;

    const { data: profileData } = await supabase
      .from("profiles")
      .select("email")
      .eq("user_id", otherUserId)
      .single();

    const { data: latestMessage } = await supabase
      .from("direct_messages")
      .select("*")
      .or(`sender_id.eq.${thread.participant1_id},recipient_id.eq.${thread.participant1_id}`)
      .or(`sender_id.eq.${thread.participant2_id},recipient_id.eq.${thread.participant2_id}`)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    return {
      ...thread,
      other_user: profileData ?? undefined,
      latest_message: latestMessage ?? undefined,
    };
  }));
}

export async function fetchThreadMessages(thread: MessageThread): Promise<DirectMessage[]> {
  const { data, error } = await supabase
    .from("direct_messages")
    .select("*")
    .or(`and(sender_id.eq.${thread.participant1_id},recipient_id.eq.${thread.participant2_id}),and(sender_id.eq.${thread.participant2_id},recipient_id.eq.${thread.participant1_id})`)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function markDirectMessagesRead(userId: string): Promise<void> {
  await supabase
    .from("direct_messages")
    .update({ is_read: true, read_at: new Date().toISOString() })
    .eq("recipient_id", userId)
    .eq("is_read", false);
}

export async function sendDirectMessage(
  senderId: string,
  recipientId: string,
  content: string,
  threadId: string
): Promise<void> {
  const { error } = await supabase
    .from("direct_messages")
    .insert({
      sender_id: senderId,
      recipient_id: recipientId,
      content,
    });

  if (error) throw error;

  const { error: threadError } = await supabase
    .from("message_threads")
    .update({ last_message_at: new Date().toISOString() })
    .eq("id", threadId);

  if (threadError) throw threadError;
}

export function subscribeToDirectMessages(
  userId: string,
  selectedThread: MessageThread | null,
  onNewMessage: (message: DirectMessage) => void,
  onThreadsChanged: () => void
) {
  const channel = supabase
    .channel("messages")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "direct_messages",
      },
      (payload) => {
        const message = payload.new as DirectMessage;
        if (
          selectedThread &&
          (message.sender_id === userId || message.recipient_id === userId)
        ) {
          onNewMessage(message);
        }
        onThreadsChanged();
      }
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
