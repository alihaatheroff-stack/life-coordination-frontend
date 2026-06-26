import axios from "axios";
import {
  clearGuestSession,
  hasStoredGuestSession,
  isGuestSession,
} from "@/lib/guestSession";
import { TOKEN_KEY, USER_KEY } from "@/lib/storageKeys";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  getStoredUser,
  saveTokens,
} from "@/lib/tokenStorage";

export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "https://api.lifecoordination.com/v1";

/** True when the request URL targets the NestJS gateway (not Supabase etc.) */
export function isGatewayRequest(url: string): boolean {
  return url.startsWith(BASE_URL) || url.startsWith("/");
}

export const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRefreshing = false;
let pendingQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

function drainQueue(error: unknown, token: string | null) {
  pendingQueue.forEach(({ resolve, reject }) => {
    if (token) resolve(token);
    else reject(error);
  });
  pendingQueue = [];
}

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const isAuthEndpoint = original.url?.includes("/auth/");
    if (error.response?.status !== 401 || original._retry || isAuthEndpoint) {
      return Promise.reject(error);
    }

    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      if (isGuestSession() || hasStoredGuestSession()) {
        clearGuestSession();
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      } else {
        clearTokens();
      }
      window.location.href = "/auth";
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        pendingQueue.push({
          resolve: (token) => {
            original.headers.Authorization = `Bearer ${token}`;
            resolve(api(original));
          },
          reject,
        });
      });
    }

    original._retry = true;
    isRefreshing = true;

    try {
      const { data } = await axios.post(`${BASE_URL}/auth/refresh`, {
        refresh_token: refreshToken,
      });
      const existing = getStoredUser();
      saveTokens(
        data.access_token,
        data.refresh_token,
        data.user ?? existing ?? { id: "", email: "" }
      );
      drainQueue(null, data.access_token);
      original.headers.Authorization = `Bearer ${data.access_token}`;
      return api(original);
    } catch (refreshError) {
      drainQueue(refreshError, null);
      clearTokens();
      window.location.href = "/auth";
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);
