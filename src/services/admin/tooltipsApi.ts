import { supabase } from "@/integrations/supabase/client";

export interface TooltipRow {
  id: string;
  page_key: string;
  field_key: string;
  tooltip_text: string;
  is_active: boolean;
}

export interface NewTooltipInput {
  page_key: string;
  field_key: string;
  tooltip_text: string;
  faq_link?: string | null;
}

export async function fetchTooltips(): Promise<TooltipRow[]> {
  const { data, error } = await supabase
    .from("field_tooltips")
    .select("*")
    .order("page_key")
    .order("field_key");

  if (error) throw error;
  return (data as TooltipRow[]) || [];
}

export async function createTooltip(input: NewTooltipInput): Promise<void> {
  const { error } = await supabase.from("field_tooltips").insert({
    page_key: input.page_key,
    field_key: input.field_key,
    tooltip_text: input.tooltip_text,
    faq_link: input.faq_link || null,
  } as any);

  if (error) throw error;
}

export async function updateTooltipText(
  id: string,
  tooltipText: string
): Promise<void> {
  const { error } = await supabase
    .from("field_tooltips")
    .update({ tooltip_text: tooltipText } as any)
    .eq("id", id);

  if (error) throw error;
}

export async function toggleTooltipActive(
  id: string,
  isActive: boolean
): Promise<void> {
  const { error } = await supabase
    .from("field_tooltips")
    .update({ is_active: !isActive } as any)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteTooltip(id: string): Promise<void> {
  const { error } = await supabase
    .from("field_tooltips")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
