import { useCallback, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import {
  deleteNotification as deleteNotificationApi,
  markAllNotificationsRead,
  markNotificationRead,
  type AppNotification,
} from "@/services/notificationsApi";
import {
  useNotificationsQuery,
  type AppNotification as NotificationItem,
} from "@/hooks/queries/useNotificationsQuery";
import { queryKeys } from "@/lib/queryKeys";
import { useAuth } from "@/hooks/useAuth";

export function useNotifications() {
  const { userId } = useAuth();
  const queryClient = useQueryClient();
  const { data: notifications = [], isLoading: loading } = useNotificationsQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const invalidate = useCallback(() => {
    if (!userId) return;
    void queryClient.invalidateQueries({ queryKey: queryKeys.notifications(userId) });
  }, [queryClient, userId]);

  const setNotifications = useCallback(
    (updater: (prev: AppNotification[]) => AppNotification[]) => {
      if (!userId) return;
      queryClient.setQueryData<NotificationItem[]>(
        queryKeys.notifications(userId),
        (prev) => updater(prev ?? [])
      );
    },
    [queryClient, userId]
  );

  const filteredNotifications = useMemo(() => {
    let filtered = [...notifications];

    if (filterType !== "all") {
      filtered = filtered.filter((n) => n.type === filterType);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (n) =>
          n.title?.toLowerCase().includes(query) ||
          n.body?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [notifications, searchQuery, filterType]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.is_read).length,
    [notifications]
  );

  const markAsRead = useCallback(
    async (notificationId: string) => {
      try {
        await markNotificationRead(notificationId);
        setNotifications((prev) =>
          prev.map((n) =>
            n.id === notificationId
              ? { ...n, is_read: true, read_at: new Date().toISOString() }
              : n
          )
        );
        toast({ title: "Notification marked as read" });
      } catch (error) {
        console.error("Error marking notification as read:", error);
        toast({ title: "Failed to mark notification as read", variant: "destructive" });
      }
    },
    [setNotifications]
  );

  const markAllAsRead = useCallback(async () => {
    try {
      const unreadIds = notifications.filter((n) => !n.is_read).map((n) => n.id);

      if (unreadIds.length === 0) {
        toast({ title: "All notifications are already read" });
        return;
      }

      await markAllNotificationsRead(unreadIds);
      setNotifications((prev) =>
        prev.map((n) =>
          !n.is_read
            ? { ...n, is_read: true, read_at: new Date().toISOString() }
            : n
        )
      );
      toast({ title: "All notifications marked as read" });
    } catch (error) {
      console.error("Error marking all as read:", error);
      toast({ title: "Failed to mark all as read", variant: "destructive" });
    }
  }, [notifications, setNotifications]);

  const deleteNotification = useCallback(
    async (notificationId: string) => {
      try {
        await deleteNotificationApi(notificationId);
        setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
        toast({ title: "Notification deleted" });
      } catch (error) {
        console.error("Error deleting notification:", error);
        toast({ title: "Failed to delete notification", variant: "destructive" });
        invalidate();
      }
    },
    [setNotifications, invalidate]
  );

  return {
    notifications,
    filteredNotifications,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    loading,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };
}
