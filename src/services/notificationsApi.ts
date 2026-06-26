import { supabase } from "@/integrations/supabase/client";

export interface AppNotification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string | null;
  action_url: string | null;
  is_read: boolean;
  created_at: string;
  read_at: string | null;
}

export async function fetchNotifications(userId: string): Promise<AppNotification[]> {
  const { data, error } = await (supabase as any)
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    if (error.code === "42P01" || error.message.includes("does not exist")) {
      return [];
    }
    throw error;
  }

  return (data as AppNotification[]) || [];
}

export async function markNotificationRead(notificationId: string): Promise<void> {
  const { error } = await (supabase as any)
    .from("notifications")
    .update({
      is_read: true,
      read_at: new Date().toISOString(),
    })
    .eq("id", notificationId);

  if (error) throw error;
}

export async function markAllNotificationsRead(notificationIds: string[]): Promise<void> {
  const { error } = await (supabase as any)
    .from("notifications")
    .update({
      is_read: true,
      read_at: new Date().toISOString(),
    })
    .in("id", notificationIds);

  if (error) throw error;
}

export async function deleteNotification(notificationId: string): Promise<void> {
  const { error } = await (supabase as any)
    .from("notifications")
    .delete()
    .eq("id", notificationId);

  if (error) throw error;
}

export function subscribeToNotifications(userId: string, onChanged: () => void) {
  const channel = supabase
    .channel("notifications")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "notifications",
        filter: `user_id=eq.${userId}`,
      },
      () => onChanged()
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
