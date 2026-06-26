import { api } from "@/lib/axiosClient";

export const checkInApi = {
  getHistory: () => api.get("/check-in/history"),
  getDashboard: () => api.get("/check-in/dashboard"),
  create: (data: {
    mood: number;
    energy: number;
    workHoursToday: number;
    personalHoursToday: number;
    spiritScore?: number;
    soulScore?: number;
    bodyScore?: number;
    careerScore?: number;
    financeScore?: number;
    familyScore?: number;
    relativesScore?: number;
    acquaintancesScore?: number;
    advocateScore?: number;
    environmentScore?: number;
    prayed?: boolean;
    readBible?: boolean;
    note?: string;
  }) => api.post("/check-in", data),
};
