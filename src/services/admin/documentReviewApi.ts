import { supabase } from "@/integrations/supabase/client";

export interface PendingDocument {
  id: string;
  user_id: string;
  document_type: string;
  file_path: string;
  bucket_name: string;
  original_filename: string | null;
  uploaded_at: string;
}

export async function fetchPendingDocuments(): Promise<PendingDocument[]> {
  const { data, error } = await supabase
    .from("user_documents")
    .select(
      "id, user_id, document_type, file_path, bucket_name, original_filename, uploaded_at"
    )
    .eq("status", "pending")
    .order("uploaded_at", { ascending: true });

  if (error) throw error;
  return data || [];
}

export function getDocumentPublicUrl(
  bucketName: string,
  filePath: string
): string {
  const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);
  return data.publicUrl;
}

export async function approveDocument(
  docId: string,
  reviewerId: string | undefined
): Promise<void> {
  const { error } = await supabase
    .from("user_documents")
    .update({
      status: "approved",
      reviewed_at: new Date().toISOString(),
      reviewed_by: reviewerId,
    })
    .eq("id", docId);

  if (error) throw error;
}

export async function rejectDocument(
  docId: string,
  reviewerId: string | undefined
): Promise<void> {
  const { error } = await supabase
    .from("user_documents")
    .update({
      status: "rejected",
      reviewed_at: new Date().toISOString(),
      reviewed_by: reviewerId,
    })
    .eq("id", docId);

  if (error) throw error;
}
