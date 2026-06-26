import { useEffect, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryKeys } from "@/lib/queryKeys";
import {
  fetchNotifications,
  subscribeToNotifications,
  type AppNotification,
} from "@/services/notificationsApi";

export function useNotificationsQuery() {
  const { userId } = useAuth();

  return useQuery({
    queryKey: queryKeys.notifications(userId ?? ""),
    queryFn: () => fetchNotifications(userId!),
    enabled: !!userId,
  });
}

export function useNotificationUnreadCount() {
  const { data } = useNotificationsQuery();
  return useMemo(
    () => (data ?? []).filter((n) => !n.is_read).length,
    [data]
  );
}

/** Keeps notification cache fresh via Supabase realtime (mount once in app shell). */
export function useNotificationsRealtime() {
  const { userId } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!userId) return;

    return subscribeToNotifications(userId, () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.notifications(userId) });
    });
  }, [userId, queryClient]);
}

export type { AppNotification };
