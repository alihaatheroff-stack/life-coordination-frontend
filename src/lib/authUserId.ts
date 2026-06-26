import { jwtDecode } from "jwt-decode";
import { getAccessToken, getStoredUser } from "@/lib/tokenStorage";
import { supabase } from "@/integrations/supabase/client";

/** Synchronous user id from JWT / stored session (no network). */
export function getAuthUserIdSync(): string | null {
  const token = getAccessToken();
  if (token) {
    try {
      const claims = jwtDecode<{ sub?: string }>(token);
      if (claims.sub) return claims.sub;
    } catch {
      /* invalid token */
    }
  }
  return getStoredUser()?.id ?? null;
}

/** Cached auth user id; falls back to Supabase only when local session is empty. */
export async function getCurrentUserId(): Promise<string | null> {
  const sync = getAuthUserIdSync();
  if (sync) return sync;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.id ?? null;
}
