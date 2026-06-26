import { supabase } from "@/integrations/supabase/client";

export interface FaqRow {
  id: string;
  slug: string;
  question: string;
  answer: string;
  sort_order: number;
  is_active: boolean;
  priority: number | null;
}

export interface NewFaqInput {
  slug: string;
  question: string;
  answer: string;
  sort_order: number;
}

export async function fetchFaqItems(): Promise<FaqRow[]> {
  const { data, error } = await supabase
    .from("faq_items")
    .select("*")
    .order("sort_order");

  if (error) throw error;
  return (data as FaqRow[]) || [];
}

export async function createFaqItem(input: NewFaqInput): Promise<void> {
  const { error } = await supabase.from("faq_items").insert({
    slug: input.slug,
    question: input.question,
    answer: input.answer,
    sort_order: input.sort_order,
  } as any);

  if (error) throw error;
}

export async function updateFaqItem(
  id: string,
  question: string,
  answer: string
): Promise<void> {
  const { error } = await supabase
    .from("faq_items")
    .update({ question, answer } as any)
    .eq("id", id);

  if (error) throw error;
}

export async function toggleFaqActive(
  id: string,
  isActive: boolean
): Promise<void> {
  const { error } = await supabase
    .from("faq_items")
    .update({ is_active: !isActive } as any)
    .eq("id", id);

  if (error) throw error;
}

export async function setFaqPriority(
  id: string,
  priority: number | null
): Promise<void> {
  const { error } = await supabase
    .from("faq_items")
    .update({ priority } as any)
    .eq("id", id);

  if (error) throw error;
}

export async function renumberFaqPriorities(
  items: FaqRow[],
  excludeId?: string
): Promise<void> {
  const remaining = items
    .filter((i) => i.priority !== null && i.id !== excludeId)
    .sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));

  const updates = remaining.map((item, idx) =>
    supabase
      .from("faq_items")
      .update({ priority: idx + 1 } as any)
      .eq("id", item.id)
  );

  await Promise.all(updates);
}

export async function deleteFaqItem(id: string): Promise<void> {
  const { error } = await supabase.from("faq_items").delete().eq("id", id);
  if (error) throw error;
}
