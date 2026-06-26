import { useQuery } from "@tanstack/react-query";
import { isAuthenticated, goalsApi } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";

export function useGoalsListQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.goals,
    queryFn: async () => {
      const { data } = await goalsApi.list();
      return data as { items?: unknown[] };
    },
    enabled: enabled && isAuthenticated(),
  });
}
