import { api } from "@/lib/axiosClient";

export const communityApi = {
  getFeed: (params?: { take?: number; cursor?: string }) =>
    api.get("/community/feed", { params }),

  getStory: (id: string) => api.get(`/community/stories/${id}`),

  createStory: (data: {
    title?: string;
    content?: string;
    body?: string;
    isAnonymous?: boolean;
    doctrine?: string | null;
    chapterNumber?: number;
    reflectionQuestion?: string;
    perspectives?: Record<string, string>;
    wordCount?: number;
  }) =>
    api.post("/community/stories", {
      ...(data.title && { title: data.title }),
      body: data.body ?? data.content ?? "",
    }),

  updateStory: (id: string, data: Record<string, unknown>) => {
    const body: Record<string, unknown> = {};
    if (data.title) body.title = data.title;
    const text = data.body ?? data.content;
    if (text) body.body = text;
    return api.patch(`/community/stories/${id}`, body);
  },

  deleteStory: (id: string) => api.delete(`/community/stories/${id}`),
};

export function normalizeCommunityPost(raw: Record<string, unknown>) {
  return {
    id: String(raw.id ?? ""),
    title: String(raw.title ?? raw.chapter_title ?? ""),
    content: String(raw.body ?? raw.content ?? ""),
    is_anonymous: Boolean(raw.isAnonymous ?? raw.is_anonymous ?? false),
    doctrine: (raw.doctrine as string | null) ?? null,
    created_at: String(
      raw.createdAt ?? raw.created_at ?? new Date().toISOString()
    ),
  };
}
