import { GUEST_KEY, GUEST_TRIALS_KEY, REFRESH_KEY, TOKEN_KEY, USER_KEY } from "@/lib/storageKeys";
import { notifyAuthSessionChanged } from "@/lib/authEvents";

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_KEY);
}

export function getStoredUser(): { id: string; email: string } | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return !!getAccessToken();
}

export function saveTokens(
  accessToken: string,
  refreshToken: string,
  user: { id: string; email: string }
) {
  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_KEY, refreshToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.removeItem(GUEST_KEY);
  localStorage.removeItem(GUEST_TRIALS_KEY);
  notifyAuthSessionChanged();
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(GUEST_KEY);
  localStorage.removeItem(GUEST_TRIALS_KEY);
  notifyAuthSessionChanged();
}
