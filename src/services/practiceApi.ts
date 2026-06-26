import { api } from "@/lib/axiosClient";

export const practiceApi = {
  getSuggestions: () =>
    api.get("/practice/suggestions", { params: { page_size: 6 } }),
  dismiss: (id: string) => api.patch(`/practice/suggestions/${id}/dismiss`),
};
