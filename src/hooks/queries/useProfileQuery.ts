import { useQuery } from "@tanstack/react-query";
import { isAuthenticated, profileApi } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";

export function useProfileQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: async () => {
      const { data } = await profileApi.get();
      return data as Record<string, unknown>;
    },
    enabled: enabled && isAuthenticated(),
  });
}
