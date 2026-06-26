import { api } from "@/lib/axiosClient";

export const authApi = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),

  register: (email: string, password: string) =>
    api.post("/auth/register", { email, password }),

  logout: (refreshToken: string) =>
    api.post("/auth/logout", { refresh_token: refreshToken }),

  forgotPassword: (email: string) =>
    api.post("/auth/forgot-password", { email }),

  resetPassword: (token: string, newPassword: string) =>
    api.post("/auth/reset-password", { token, new_password: newPassword }),

  requestEmailVerification: () =>
    api.post("/auth/verify-email/request"),

  confirmEmailVerification: (token: string) =>
    api.post("/auth/verify-email/confirm", { token }),

  guest: () => api.post("/auth/guest"),

  google: (idToken: string) =>
    api.post("/auth/google", { id_token: idToken }),
};
