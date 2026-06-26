import { jwtDecode } from "jwt-decode";
import {
  GUEST_KEY,
  GUEST_TRIALS_KEY,
  REFRESH_KEY,
  TOKEN_KEY,
  USER_KEY,
} from "@/lib/storageKeys";
import { getAccessToken, getStoredUser } from "@/lib/tokenStorage";
import { notifyAuthSessionChanged } from "@/lib/authEvents";

export type GuestState = {
  access_token: string;
  guest_session_id?: string;
  trials_remaining: number;
  expires_at?: string;
};

export type GuestAuthResponse = {
  access_token: string;
  trialsRemaining: number;
  guestSessionId?: string;
  expiresAt?: string;
};

function normalizeGuestState(raw: Partial<GuestState>): GuestState | null {
  if (typeof raw.access_token !== "string" || !raw.access_token) return null;
  const trials =
    typeof raw.trials_remaining === "number"
      ? raw.trials_remaining
      : Number(raw.trials_remaining);
  if (!Number.isFinite(trials)) return null;
  return {
    access_token: raw.access_token,
    guest_session_id: raw.guest_session_id,
    trials_remaining: trials,
    expires_at: raw.expires_at,
  };
}

function isGuestStateValid(state: GuestState): boolean {
  if (state.expires_at && new Date(state.expires_at) <= new Date()) {
    return false;
  }
  try {
    const claims = jwtDecode<{ exp?: number }>(state.access_token);
    if (claims.exp && claims.exp * 1000 <= Date.now()) {
      return false;
    }
  } catch {
    return false;
  }
  return true;
}

function persistGuestState(state: GuestState) {
  localStorage.setItem(
    GUEST_KEY,
    JSON.stringify({
      access_token: state.access_token,
      guest_session_id: state.guest_session_id,
      trials_remaining: state.trials_remaining,
      expires_at: state.expires_at,
    })
  );
  localStorage.setItem(TOKEN_KEY, state.access_token);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.setItem(USER_KEY, JSON.stringify({ id: "guest", email: "" }));
  localStorage.setItem(GUEST_TRIALS_KEY, String(state.trials_remaining));
}

/** Load a valid stored guest session without activating it in memory. */
export function loadGuest(): GuestState | null {
  const raw = localStorage.getItem(GUEST_KEY);
  if (raw) {
    try {
      const parsed = normalizeGuestState(JSON.parse(raw) as Partial<GuestState>);
      if (parsed && isGuestStateValid(parsed)) {
        return parsed;
      }
      clearGuestSession();
    } catch {
      clearGuestSession();
    }
  }

  const token = localStorage.getItem(TOKEN_KEY);
  const user = getStoredUser();
  const trialsRaw = localStorage.getItem(GUEST_TRIALS_KEY);
  if (token && user?.id === "guest" && trialsRaw) {
    const legacy = normalizeGuestState({
      access_token: token,
      trials_remaining: Number(trialsRaw),
    });
    if (legacy && isGuestStateValid(legacy)) {
      persistGuestState(legacy);
      return legacy;
    }
  }

  return null;
}

export function clearGuestTrials() {
  localStorage.removeItem(GUEST_TRIALS_KEY);
}

export function clearGuestSession() {
  localStorage.removeItem(GUEST_KEY);
  clearGuestTrials();
}

export function saveGuestSession(
  accessToken: string,
  trialsRemaining: number | null | undefined
) {
  const state = normalizeGuestState({
    access_token: accessToken,
    trials_remaining: trialsRemaining ?? 0,
  });
  if (!state) return;
  persistGuestState(state);
  notifyAuthSessionChanged();
}

export function getGuestTrialsRemaining(): number | null {
  const stored = loadGuest();
  if (stored) return stored.trials_remaining;

  const raw = localStorage.getItem(GUEST_TRIALS_KEY);
  if (!raw || raw === "undefined" || raw === "null") return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

/** Sign out guest but keep stored session + trials for resume (Rule 2). */
export function guestLogoutPreserveSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
  notifyAuthSessionChanged();
}

export function isGuestSession(): boolean {
  try {
    const token = getAccessToken();
    if (token) {
      const claims = jwtDecode<{ is_guest?: boolean }>(token);
      if (claims.is_guest) return true;
    }
  } catch {
    /* ignore */
  }
  return getStoredUser()?.id === "guest";
}

export function hasStoredGuestSession(): boolean {
  return loadGuest() !== null;
}

/** Normalize guest auth payload (API uses snake_case; legacy code used camelCase). */
export function parseGuestAuthResponse(
  data: Record<string, unknown>
): GuestAuthResponse {
  const accessToken =
    typeof data.access_token === "string"
      ? data.access_token
      : typeof data.accessToken === "string"
        ? data.accessToken
        : "";

  const rawTrials = data.trialsRemaining ?? data.trials_remaining;
  const parsedTrials =
    typeof rawTrials === "number" ? rawTrials : Number(rawTrials);

  const guestSessionId =
    typeof data.guest_session_id === "string"
      ? data.guest_session_id
      : typeof data.guestSessionId === "string"
        ? data.guestSessionId
        : undefined;

  const expiresAt =
    typeof data.expires_at === "string"
      ? data.expires_at
      : typeof data.expiresAt === "string"
        ? data.expiresAt
        : undefined;

  return {
    access_token: accessToken,
    trialsRemaining: Number.isFinite(parsedTrials) ? parsedTrials : 0,
    guestSessionId,
    expiresAt,
  };
}

export { persistGuestState };
