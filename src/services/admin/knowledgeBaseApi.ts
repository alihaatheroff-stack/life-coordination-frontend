import { supabase } from "@/integrations/supabase/client";

export interface KnowledgeChunk {
  id: string;
  title: string;
  content: string;
  category: string | null;
  keywords: string[] | null;
  section_order: number;
  word_count: number;
  created_at: string;
  is_enabled: boolean;
  priority: number;
}

export interface ChunkInput {
  title: string;
  content: string;
  category: string | null;
  keywords: string[] | null;
}

export async function fetchKnowledgeChunks(): Promise<KnowledgeChunk[]> {
  const { data, error } = await supabase
    .from("knowledge_base_chunks")
    .select("*")
    .order("section_order", { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function updateKnowledgeChunk(
  id: string,
  input: ChunkInput
): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base_chunks")
    .update({
      title: input.title,
      content: input.content,
      category: input.category,
      keywords: input.keywords,
    })
    .eq("id", id);

  if (error) throw error;
}

export async function createKnowledgeChunk(
  input: ChunkInput,
  sectionOrder: number
): Promise<void> {
  const { error } = await supabase.from("knowledge_base_chunks").insert({
    title: input.title,
    content: input.content,
    category: input.category,
    keywords: input.keywords,
    section_order: sectionOrder,
  });

  if (error) throw error;
}

export async function deleteKnowledgeChunk(id: string): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base_chunks")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function deleteKnowledgeChunks(ids: string[]): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base_chunks")
    .delete()
    .in("id", ids);

  if (error) throw error;
}

export async function deleteAllKnowledgeChunks(): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base_chunks")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");

  if (error) throw error;
}

export async function bulkInsertKnowledgeChunks(
  sections: { title: string; content: string; section_order: number }[]
): Promise<number> {
  let imported = 0;
  for (const section of sections) {
    const { error } = await supabase.from("knowledge_base_chunks").insert({
      title: section.title,
      content: section.content,
      section_order: section.section_order,
    });
    if (!error) imported++;
  }
  return imported;
}

export async function toggleKnowledgeChunkEnabled(
  id: string,
  isEnabled: boolean
): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base_chunks")
    .update({ is_enabled: !isEnabled })
    .eq("id", id);

  if (error) throw error;
}

export async function updateKnowledgeChunkPriority(
  id: string,
  priority: number
): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base_chunks")
    .update({ priority })
    .eq("id", id);

  if (error) throw error;
}

export async function swapKnowledgeChunkOrder(
  draggedId: string,
  draggedOrder: number,
  targetId: string,
  targetOrder: number
): Promise<void> {
  await Promise.all([
    supabase
      .from("knowledge_base_chunks")
      .update({ section_order: targetOrder })
      .eq("id", draggedId),
    supabase
      .from("knowledge_base_chunks")
      .update({ section_order: draggedOrder })
      .eq("id", targetId),
  ]);
}

export async function bulkUpdateKnowledgeChunksEnabled(
  ids: string[],
  enabled: boolean
): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base_chunks")
    .update({ is_enabled: enabled })
    .in("id", ids);

  if (error) throw error;
}

export async function bulkUpdateKnowledgeChunksPriority(
  ids: string[],
  priority: number
): Promise<void> {
  const { error } = await supabase
    .from("knowledge_base_chunks")
    .update({ priority })
    .in("id", ids);

  if (error) throw error;
}

export async function processKnowledgeFile(
  file: File
): Promise<{ success: boolean; chunks?: number; error?: string }> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/parse-pdf`,
    {
      method: "POST",
      body: formData,
    }
  );

  return response.json();
}
