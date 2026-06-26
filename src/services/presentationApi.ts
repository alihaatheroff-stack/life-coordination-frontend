import { supabase } from "@/integrations/supabase/client";
import { getPlatformUser } from "@/services/supabaseAuthSync";

export interface PresentationSlide {
  id: string;
  title: string;
  content: string;
}

export interface PresentationData {
  title: string;
  slides: PresentationSlide[];
}

export async function fetchPresentation(id: string): Promise<PresentationData> {
  const { data, error } = await supabase
    .from("presentations")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  const slidesData = data.slides as PresentationSlide[] | null;
  return {
    title: data.title,
    slides:
      slidesData && Array.isArray(slidesData) && slidesData.length > 0
        ? slidesData
        : [{ id: "1", title: "Slide 1", content: "" }],
  };
}

export async function updatePresentation(
  id: string,
  title: string,
  slides: PresentationSlide[]
): Promise<void> {
  let editorId: string | undefined;
  try {
    const user = await getPlatformUser();
    editorId = user.id;
  } catch {
    editorId = undefined;
  }

  const { error } = await supabase
    .from("presentations")
    .update({
      title,
      slides,
      last_edited_by: editorId,
    })
    .eq("id", id);

  if (error) throw error;
}
