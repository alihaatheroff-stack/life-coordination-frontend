import { api } from "@/lib/axiosClient";

export const remindersApi = {
  list: (page = 1) => api.get("/reminders", { params: { page, page_size: 20 } }),
  create: (data: { title: string; note?: string; dueAt?: string }) =>
    api.post("/reminders", data),
  update: (id: string, data: Record<string, unknown>) =>
    api.patch(`/reminders/${id}`, data),
  remove: (id: string) => api.delete(`/reminders/${id}`),
};
