import { api } from "@/lib/axiosClient";

export const goalsApi = {
  list: () => api.get("/goals", { params: { page_size: 20 } }),
  count: () => api.get("/goals", { params: { page_size: 1 } }),
  create: (title: string, body: string) => api.post("/goals", { title, body }),
  update: (id: string, title: string, body: string) =>
    api.patch(`/goals/${id}`, { title, body }),
  remove: (id: string) => api.delete(`/goals/${id}`),
};
