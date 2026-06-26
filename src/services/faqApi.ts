import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export { getCurrentUserId };

export interface QaItem {
  id: string;
  slug: string;
  question: string;
  answer: string;
  priority: number | null;
}

export async function fetchFaqItems(): Promise<QaItem[]> {
  const { data } = await supabase
    .from("faq_items")
    .select("id, slug, question, answer, priority")
    .eq("is_active", true)
    .order("question");

  return (data as QaItem[]) || [];
}

export async function checkIsAdmin(userId: string): Promise<boolean> {
  const { data } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });
  return data === true;
}

export async function updateFaqPriority(
  slug: string,
  priority: number
): Promise<void> {
  const { error } = await supabase
    .from("faq_items")
    .update({ priority } as { priority: number })
    .eq("slug", slug);

  if (error) throw error;
}

export async function setFaqItemPriority(
  id: string,
  priority: number | null
): Promise<void> {
  const { error } = await supabase
    .from("faq_items")
    .update({ priority } as { priority: number | null })
    .eq("id", id);

  if (error) throw error;
}

export async function renumberFaqPriorities(orderedSlugs: string[]): Promise<void> {
  const updates = orderedSlugs.map((slug, idx) =>
    supabase
      .from("faq_items")
      .update({ priority: idx + 1 } as { priority: number })
      .eq("slug", slug)
  );
  await Promise.all(updates);
}
