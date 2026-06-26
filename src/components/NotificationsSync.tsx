import { useNotificationsRealtime } from "@/hooks/queries/useNotificationsQuery";

/** Subscribes to notification changes once for the whole app. */
export function NotificationsSync() {
  useNotificationsRealtime();
  return null;
}
