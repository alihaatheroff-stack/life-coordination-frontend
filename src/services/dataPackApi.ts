import { api } from "@/lib/axiosClient";

export const dataPackApi = {
  requestExport: () => api.post("/data-pack/jobs"),
  getStatus: (id: string) => api.get(`/data-pack/jobs/${id}`),
};
