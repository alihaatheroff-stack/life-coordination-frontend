import { supabase } from "@/integrations/supabase/client";
import { getPlatformUser } from "@/services/supabaseAuthSync";

export interface SpreadsheetCell {
  value: string;
  formula?: string;
}

export interface SpreadsheetData {
  title: string;
  cells: Record<string, SpreadsheetCell>;
}

export async function fetchSpreadsheet(id: string): Promise<SpreadsheetData> {
  const { data, error } = await supabase
    .from("spreadsheets")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  const sheetData = data.data as { cells?: Record<string, SpreadsheetCell> } | null;
  return {
    title: data.title,
    cells: sheetData?.cells || {},
  };
}

export async function updateSpreadsheet(
  id: string,
  title: string,
  cells: Record<string, SpreadsheetCell>
): Promise<void> {
  let editorId: string | undefined;
  try {
    const user = await getPlatformUser();
    editorId = user.id;
  } catch {
    editorId = undefined;
  }

  const { error } = await supabase
    .from("spreadsheets")
    .update({
      title,
      data: { cells },
      last_edited_by: editorId,
    })
    .eq("id", id);

  if (error) throw error;
}
