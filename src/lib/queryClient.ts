import { QueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
});

export function invalidateProfile() {
  return queryClient.invalidateQueries({ queryKey: queryKeys.profile });
}

export function invalidateJournalList() {
  return queryClient.invalidateQueries({ queryKey: ["journal"] });
}

export function invalidateGoalsList() {
  return queryClient.invalidateQueries({ queryKey: queryKeys.goals });
}

export function invalidateNotifications(userId?: string | null) {
  if (userId) {
    return queryClient.invalidateQueries({ queryKey: queryKeys.notifications(userId) });
  }
  return queryClient.invalidateQueries({ queryKey: ["notifications"] });
}
