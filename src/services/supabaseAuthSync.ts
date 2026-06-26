import { supabase } from "@/integrations/supabase/client";
import {
  AUTH_SESSION_CHANGED,
  getAccessToken,
  getRefreshToken,
  getStoredUser,
  isAuthenticated,
  isGuestSession,
} from "@/lib/api";

let syncPromise: Promise<boolean> | null = null;
let lastSyncedToken: string | null = null;

/** Bridge platform JWT session into Supabase so RLS auth.uid() matches platform user id. */
export async function syncSupabaseSession(): Promise<boolean> {
  if (!isAuthenticated() || isGuestSession()) {
    lastSyncedToken = null;
    await supabase.auth.signOut();
    return false;
  }

  const accessToken = getAccessToken();
  if (!accessToken) return false;

  if (accessToken === lastSyncedToken) {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token === accessToken) return true;
  }

  if (syncPromise) return syncPromise;

  syncPromise = (async () => {
    try {
      const refreshToken = getRefreshToken() ?? "";
      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });

      if (error) {
        console.warn("[LC Drive] Supabase session sync:", error.message);
        lastSyncedToken = null;
        return false;
      }

      lastSyncedToken = accessToken;
      return true;
    } catch {
      lastSyncedToken = null;
      return false;
    } finally {
      syncPromise = null;
    }
  })();

  return syncPromise;
}

export async function clearSupabaseSession() {
  lastSyncedToken = null;
  await supabase.auth.signOut();
}

export type PlatformUser = { id: string; email: string };

/** Resolve the logged-in platform user and ensure Supabase uses the same session. */
export async function getPlatformUser(): Promise<PlatformUser> {
  if (!isAuthenticated() || isGuestSession()) {
    throw new Error("NOT_AUTHENTICATED");
  }

  const stored = getStoredUser();
  if (!stored?.id || stored.id === "guest") {
    throw new Error("NOT_AUTHENTICATED");
  }

  await syncSupabaseSession();
  return { id: stored.id, email: stored.email ?? "" };
}

export function initSupabaseAuthSync() {
  const run = () => {
    void syncSupabaseSession();
  };

  run();
  window.addEventListener(AUTH_SESSION_CHANGED, run);
  return () => window.removeEventListener(AUTH_SESSION_CHANGED, run);
}
