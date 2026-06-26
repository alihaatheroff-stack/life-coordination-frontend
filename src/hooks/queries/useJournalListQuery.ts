import { useQuery } from "@tanstack/react-query";
import { isAuthenticated, journalApi } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";

export function useJournalListQuery(limit = 20, enabled = true) {
  return useQuery({
    queryKey: queryKeys.journal(limit),
    queryFn: async () => {
      const { data } = await journalApi.list(limit);
      return data as { items?: unknown[]; count?: number };
    },
    enabled: enabled && isAuthenticated(),
  });
}
