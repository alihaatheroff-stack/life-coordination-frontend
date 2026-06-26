import { api } from "@/lib/axiosClient";

export const sphereApi = {
  get: () => api.get("/sphere"),
  save: (graph: { nodes: unknown[]; edges: unknown[] }) =>
    api.put("/sphere", { graph }),
};
