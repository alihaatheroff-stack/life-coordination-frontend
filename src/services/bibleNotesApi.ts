import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export { getCurrentUserId };

export interface BibleNote {
  id: string;
  verse_reference: string;
  note_text: string;
  highlight_color: string;
}

export async function fetchBibleNotes(
  userId: string,
  verseReference: string
): Promise<BibleNote[]> {
  const { data, error } = await supabase
    .from("bible_notes")
    .select("*")
    .eq("user_id", userId)
    .eq("verse_reference", verseReference);

  if (error) throw error;
  return data || [];
}

export async function updateBibleNote(
  noteId: string,
  noteText: string,
  highlightColor: string
): Promise<void> {
  const { error } = await supabase
    .from("bible_notes")
    .update({ note_text: noteText, highlight_color: highlightColor })
    .eq("id", noteId);

  if (error) throw error;
}

export async function createBibleNote(
  userId: string,
  verseReference: string,
  noteText: string,
  highlightColor: string
): Promise<BibleNote> {
  const { data, error } = await supabase
    .from("bible_notes")
    .insert({
      user_id: userId,
      verse_reference: verseReference,
      note_text: noteText,
      highlight_color: highlightColor,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteBibleNote(noteId: string): Promise<void> {
  const { error } = await supabase
    .from("bible_notes")
    .delete()
    .eq("id", noteId);

  if (error) throw error;
}
