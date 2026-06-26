import { api } from "@/lib/axiosClient";

export const journalApi = {
  list: (limit = 20) =>
    api.get("/journal/entries", { params: { page_size: limit } }),
  count: () => api.get("/journal/entries", { params: { page_size: 1 } }),
  create: (body: string, title?: string) =>
    api.post("/journal/entries", { body, ...(title && { title }) }),
  remove: (id: string) => api.delete(`/journal/entries/${id}`),
};
