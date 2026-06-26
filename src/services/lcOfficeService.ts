import { supabase } from "@/integrations/supabase/client";
import { getAccessToken } from "@/lib/api";
import { getPlatformUser } from "@/services/supabaseAuthSync";
import {
  createLocalDocument,
  deleteLocalDocument,
  getLocalDocument,
  isLocalDocId,
  listLocalDocuments,
  updateLocalDocument,
  type StoredDocument,
} from "@/lib/lcofficeLocal";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;

import type { LCDocContent } from "@/services/lcDocsService";

export type LCDocumentRecord = StoredDocument & { content: LCDocContent };

export async function invokeLcOffice<T>(body: Record<string, unknown>): Promise<T | null> {
  const token = getAccessToken();
  if (!token) return null;

  try {
    const { data, error } = await supabase.functions.invoke("lc-documents", {
      body,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (error) {
      console.warn("[lc-documents]", error);
      return null;
    }

    if (data && typeof data === "object" && "error" in data && (data as { error?: string }).error) {
      console.warn("[lc-documents]", (data as { error: string }).error);
      return null;
    }

    return data as T;
  } catch (err) {
    console.warn("[lc-documents]", err);
    return null;
  }
}

export async function listLCDocuments(): Promise<LCDocumentRecord[]> {
  const user = await getPlatformUser();

  const { data, error } = await supabase
    .from("documents")
    .select("id, title, content, updated_at, created_at, folder_id, owner_id")
    .eq("owner_id", user.id)
    .order("updated_at", { ascending: false });

  if (!error && data) {
    return data as LCDocumentRecord[];
  }

  const edge = await invokeLcOffice<{ documents: LCDocumentRecord[] }>({
    action: "list_documents",
  });
  if (edge?.documents) {
    return edge.documents;
  }

  return listLocalDocuments(user.id);
}

export async function getLCDocument(id: string): Promise<LCDocumentRecord | null> {
  const user = await getPlatformUser();

  if (isLocalDocId(id)) {
    return getLocalDocument(user.id, id);
  }

  const { data, error } = await supabase.from("documents").select("*").eq("id", id).eq("owner_id", user.id).single();
  if (!error && data) {
    return data as LCDocumentRecord;
  }

  const edge = await invokeLcOffice<{ document: LCDocumentRecord }>({
    action: "get_document",
    id,
  });
  if (edge?.document) {
    return edge.document;
  }

  return getLocalDocument(user.id, id);
}

export async function createLCDocument(
  title: string,
  content: LCDocContent,
  folderId: string | null = null
): Promise<LCDocumentRecord> {
  const user = await getPlatformUser();

  const { data, error } = await supabase
    .from("documents")
    .insert({
      title,
      content,
      owner_id: user.id,
      folder_id: folderId,
    })
    .select("id, title, content, updated_at, created_at, folder_id, owner_id")
    .single();

  if (!error && data) {
    return data as LCDocumentRecord;
  }

  const edge = await invokeLcOffice<{ document: LCDocumentRecord }>({
    action: "create_document",
    title,
    content,
    folder_id: folderId,
  });
  if (edge?.document) {
    return edge.document;
  }

  return createLocalDocument(user.id, title, content, folderId);
}

export async function updateLCDocument(
  id: string,
  patch: { title?: string; content?: LCDocContent; folder_id?: string | null }
): Promise<LCDocumentRecord | null> {
  const user = await getPlatformUser();

  if (isLocalDocId(id)) {
    return updateLocalDocument(user.id, id, patch);
  }

  const { data, error } = await supabase
    .from("documents")
    .update({
      ...(patch.title !== undefined ? { title: patch.title } : {}),
      ...(patch.content !== undefined ? { content: patch.content } : {}),
      ...(patch.folder_id !== undefined ? { folder_id: patch.folder_id } : {}),
      last_edited_by: user.id,
    })
    .eq("id", id)
    .eq("owner_id", user.id)
    .select("id, title, content, updated_at, created_at, folder_id, owner_id")
    .single();

  if (!error && data) {
    return data as LCDocumentRecord;
  }

  const edge = await invokeLcOffice<{ document: LCDocumentRecord }>({
    action: "update_document",
    id,
    ...patch,
  });
  if (edge?.document) {
    return edge.document;
  }

  return updateLocalDocument(user.id, id, patch);
}

export function subscribeToDocumentChanges(
  documentId: string,
  onUpdate: (payload: { title: string; content?: { html?: string } }) => void
): () => void {
  const channel = supabase
    .channel(`document-${documentId}`)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "documents",
        filter: `id=eq.${documentId}`,
      },
      (payload) => {
        const updated = payload.new as { title: string; content?: { html?: string } };
        onUpdate(updated);
      }
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}

export async function deleteLCDocument(id: string): Promise<boolean> {
  const user = await getPlatformUser();

  if (isLocalDocId(id)) {
    return deleteLocalDocument(user.id, id);
  }

  const { error } = await supabase.from("documents").delete().eq("id", id).eq("owner_id", user.id);
  if (!error) return true;

  const edge = await invokeLcOffice<{ ok: boolean }>({ action: "delete_document", id });
  if (edge?.ok) return true;

  return deleteLocalDocument(user.id, id);
}
