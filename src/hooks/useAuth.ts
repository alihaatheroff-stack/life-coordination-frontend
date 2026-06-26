import { useMemo, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import {
  getAccessToken,
  getStoredUser,
  isAuthenticated,
  isGuestSession,
  signOut,
  AUTH_SESSION_CHANGED,
} from "@/lib/api";

export interface JwtClaims {
  sub: string;
  email?: string;
  roles?: string[];
  email_verified?: boolean;
  is_guest?: boolean;
  exp?: number;
}

export function decodeToken(): JwtClaims | null {
  const token = getAccessToken();
  if (!token) return null;
  try {
    return jwtDecode<JwtClaims>(token);
  } catch {
    return null;
  }
}

export function useAuth() {
  const [sessionVersion, setSessionVersion] = useState(0);

  useEffect(() => {
    const onSessionChanged = () => setSessionVersion((v) => v + 1);
    window.addEventListener(AUTH_SESSION_CHANGED, onSessionChanged);
    return () => window.removeEventListener(AUTH_SESSION_CHANGED, onSessionChanged);
  }, []);

  const claims = useMemo(() => decodeToken(), [sessionVersion]);
  const stored = getStoredUser();

  return {
    isAuthenticated: isAuthenticated(),
    userId: claims?.sub ?? stored?.id ?? null,
    email: claims?.email ?? stored?.email ?? null,
    roles: claims?.roles ?? [],
    isAdmin: (claims?.roles ?? []).includes("admin"),
    isGuest: isGuestSession() || (claims?.is_guest ?? false),
    emailVerified: claims?.email_verified ?? false,
  };
}

export async function logout() {
  await signOut();
  window.location.href = "/";
}
