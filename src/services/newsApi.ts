import { supabase } from "@/integrations/supabase/client";

export interface NewsCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
}

export interface NewsSubmissionInput {
  title: string;
  summary: string;
  content: string;
  category_id: string;
  visibility: string;
}

export async function fetchNewsCategories(): Promise<NewsCategory[]> {
  const { data, error } = await supabase
    .from("news_categories")
    .select("*")
    .order("name");

  if (error) throw error;
  return data || [];
}

export async function createNewsSubmission(
  userId: string,
  formData: NewsSubmissionInput,
  status: "draft" | "pending"
): Promise<{ id: string }> {
  const { data, error } = await supabase.from("news_submissions").insert({
    user_id: userId,
    title: formData.title,
    summary: formData.summary || null,
    content: formData.content,
    category_id: formData.category_id,
    visibility: formData.visibility as "public" | "jn_community",
    status,
  }).select().single();

  if (error) throw error;
  return { id: data.id };
}
