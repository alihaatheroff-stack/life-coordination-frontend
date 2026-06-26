import axios from "axios";
import { authApi } from "./authApi";
import { BASE_URL } from "@/lib/axiosClient";
import {
  type GuestState,
  guestLogoutPreserveSession,
  isGuestSession,
  loadGuest,
  parseGuestAuthResponse,
  persistGuestState,
} from "@/lib/guestSession";
import { notifyAuthSessionChanged } from "@/lib/authEvents";
import {
  clearTokens,
  getRefreshToken,
  getStoredUser,
  saveTokens,
} from "@/lib/tokenStorage";

/** Reuse valid guest session or create one via API (Rule 1). */
export async function ensureGuestSession(): Promise<{
  session: GuestState;
  created: boolean;
}> {
  const existing = loadGuest();
  if (existing) {
    persistGuestState(existing);
    notifyAuthSessionChanged();
    return { session: existing, created: false };
  }

  const { data: raw } = await authApi.guest();
  const parsed = parseGuestAuthResponse(raw as Record<string, unknown>);
  if (!parsed.access_token) {
    throw new Error("Invalid guest session response");
  }

  const state: GuestState = {
    access_token: parsed.access_token,
    guest_session_id: parsed.guestSessionId,
    trials_remaining: parsed.trialsRemaining,
    expires_at: parsed.expiresAt,
  };
  persistGuestState(state);
  notifyAuthSessionChanged();
  return { session: state, created: true };
}

export async function signOut() {
  const guest = isGuestSession();
  const refresh = getRefreshToken();
  if (refresh) {
    try {
      await authApi.logout(refresh);
    } catch {
      /* ignore */
    }
  }
  if (guest) {
    guestLogoutPreserveSession();
  } else {
    clearTokens();
  }
}

export async function refreshSession(): Promise<void> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return;

  const { data } = await axios.post(`${BASE_URL}/auth/refresh`, {
    refresh_token: refreshToken,
  });
  const existing = getStoredUser();
  saveTokens(
    data.access_token,
    data.refresh_token,
    data.user ?? existing ?? { id: "", email: "" }
  );
  notifyAuthSessionChanged();
}
