import { api } from "@/lib/axiosClient";

export const careerApi = {
  create: (data: {
    title: string;
    description?: string;
    role?: string;
    industry?: string;
  }) => api.post("/career", data),
  myProfiles: () => api.get("/career/my-profile"),
  feed: () => api.get("/career/feed"),
  remove: (id: string) => api.delete(`/career/${id}`),
};
