import { supabase } from "@/integrations/supabase/client";
import { buildDocContent } from "@/services/lcDocsService";
import { createLCDocument, deleteLCDocument, invokeLcOffice, updateLCDocument } from "@/services/lcOfficeService";
import { isLocalDocId, listLocalDocuments } from "@/lib/lcofficeLocal";
import { getPlatformUser, type PlatformUser } from "@/services/supabaseAuthSync";

export const LC_DRIVE_BUCKET = "lc-drive";

export type DriveItemType = "folder" | "document" | "spreadsheet" | "presentation" | "file";

export type DriveView = "my-drive" | "recent";

export interface DriveItem {
  id: string;
  name: string;
  type: DriveItemType;
  updated_at: string;
  created_at: string;
  folder_id: string | null;
  file_size?: number;
  file_type?: string;
  file_path?: string;
}

export interface DriveFolderPath {
  id: string;
  name: string;
}

async function applyFolderScope<T extends { eq: Function; is: Function }>(
  query: T,
  column: string,
  folderId: string | null
) {
  if (folderId) {
    return query.eq(column, folderId);
  }
  return query.is(column, null);
}

export async function fetchDriveItems(
  userId: string,
  folderId: string | null,
  view: DriveView = "my-drive"
): Promise<DriveItem[]> {
  if (view === "recent") {
    return fetchRecentItems(userId);
  }

  const [foldersRes, docsRes, sheetsRes, presRes, filesRes] = await Promise.all([
    applyFolderScope(
      supabase
        .from("folders")
        .select("id, name, parent_folder_id, updated_at, created_at")
        .eq("user_id", userId),
      "parent_folder_id",
      folderId
    ).order("name"),
    applyFolderScope(
      supabase
        .from("documents")
        .select("id, title, folder_id, updated_at, created_at")
        .eq("owner_id", userId),
      "folder_id",
      folderId
    ).order("updated_at", { ascending: false }),
    applyFolderScope(
      supabase
        .from("spreadsheets")
        .select("id, title, folder_id, updated_at, created_at")
        .eq("owner_id", userId),
      "folder_id",
      folderId
    ).order("updated_at", { ascending: false }),
    applyFolderScope(
      supabase
        .from("presentations")
        .select("id, title, folder_id, updated_at, created_at")
        .eq("owner_id", userId),
      "folder_id",
      folderId
    ).order("updated_at", { ascending: false }),
    applyFolderScope(
      supabase
        .from("drive_files")
        .select("id, name, folder_id, file_type, file_size, file_path, updated_at, created_at")
        .eq("owner_id", userId),
      "folder_id",
      folderId
    ).order("updated_at", { ascending: false }),
  ]);

  const items: DriveItem[] = [];

  for (const folder of foldersRes.data ?? []) {
    items.push({
      id: folder.id,
      name: folder.name,
      type: "folder",
      updated_at: folder.updated_at,
      created_at: folder.created_at,
      folder_id: folder.parent_folder_id,
    });
  }

  for (const doc of docsRes.data ?? []) {
    items.push({
      id: doc.id,
      name: doc.title,
      type: "document",
      updated_at: doc.updated_at,
      created_at: doc.created_at,
      folder_id: doc.folder_id,
    });
  }

  for (const sheet of sheetsRes.data ?? []) {
    items.push({
      id: sheet.id,
      name: sheet.title,
      type: "spreadsheet",
      updated_at: sheet.updated_at,
      created_at: sheet.created_at,
      folder_id: sheet.folder_id,
    });
  }

  for (const pres of presRes.data ?? []) {
    items.push({
      id: pres.id,
      name: pres.title,
      type: "presentation",
      updated_at: pres.updated_at,
      created_at: pres.created_at,
      folder_id: pres.folder_id,
    });
  }

  for (const file of filesRes.data ?? []) {
    items.push({
      id: file.id,
      name: file.name,
      type: "file",
      updated_at: file.updated_at,
      created_at: file.created_at,
      folder_id: file.folder_id,
      file_size: file.file_size,
      file_type: file.file_type,
      file_path: file.file_path,
    });
  }

  items.sort((a, b) => {
    if (a.type === "folder" && b.type !== "folder") return -1;
    if (a.type !== "folder" && b.type === "folder") return 1;
    return a.name.localeCompare(b.name);
  });

  return mergeLocalDocuments(userId, folderId, items);
}

function mergeLocalDocuments(
  userId: string,
  folderId: string | null,
  items: DriveItem[]
): DriveItem[] {
  const existingIds = new Set(items.map((item) => item.id));
  const localDocs = listLocalDocuments(userId).filter((doc) => {
    if (folderId) return doc.folder_id === folderId;
    return doc.folder_id == null;
  });

  for (const doc of localDocs) {
    if (existingIds.has(doc.id)) continue;
    items.push({
      id: doc.id,
      name: doc.title,
      type: "document",
      updated_at: doc.updated_at,
      created_at: doc.created_at,
      folder_id: doc.folder_id,
    });
  }

  items.sort((a, b) => {
    if (a.type === "folder" && b.type !== "folder") return -1;
    if (a.type !== "folder" && b.type === "folder") return 1;
    return a.name.localeCompare(b.name);
  });

  return items;
}

export async function requireUser(): Promise<PlatformUser> {
  return getPlatformUser();
}

export function getItemRoute(item: DriveItem): string | null {
  switch (item.type) {
    case "document":
      return `/document/${item.id}`;
    case "spreadsheet":
      return `/spreadsheet/${item.id}`;
    case "presentation":
      return `/presentation/${item.id}`;
    default:
      return null;
  }
}

export function formatFileSize(bytes?: number): string {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

export function formatDriveDate(date: string): string {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  if (diffDays < 7) {
    return d.toLocaleDateString("en-US", { weekday: "short" });
  }
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: d.getFullYear() !== now.getFullYear() ? "numeric" : undefined });
}

async function fetchRecentItems(userId: string): Promise<DriveItem[]> {
  const [docsRes, sheetsRes, presRes, filesRes] = await Promise.all([
    supabase
      .from("documents")
      .select("id, title, folder_id, updated_at, created_at")
      .eq("owner_id", userId)
      .order("updated_at", { ascending: false })
      .limit(20),
    supabase
      .from("spreadsheets")
      .select("id, title, folder_id, updated_at, created_at")
      .eq("owner_id", userId)
      .order("updated_at", { ascending: false })
      .limit(20),
    supabase
      .from("presentations")
      .select("id, title, folder_id, updated_at, created_at")
      .eq("owner_id", userId)
      .order("updated_at", { ascending: false })
      .limit(20),
    supabase
      .from("drive_files")
      .select("id, name, folder_id, file_type, file_size, file_path, updated_at, created_at")
      .eq("owner_id", userId)
      .order("updated_at", { ascending: false })
      .limit(20),
  ]);

  const items: DriveItem[] = [
    ...(docsRes.data ?? []).map((doc) => ({
      id: doc.id,
      name: doc.title,
      type: "document" as const,
      updated_at: doc.updated_at,
      created_at: doc.created_at,
      folder_id: doc.folder_id,
    })),
    ...(sheetsRes.data ?? []).map((sheet) => ({
      id: sheet.id,
      name: sheet.title,
      type: "spreadsheet" as const,
      updated_at: sheet.updated_at,
      created_at: sheet.created_at,
      folder_id: sheet.folder_id,
    })),
    ...(presRes.data ?? []).map((pres) => ({
      id: pres.id,
      name: pres.title,
      type: "presentation" as const,
      updated_at: pres.updated_at,
      created_at: pres.created_at,
      folder_id: pres.folder_id,
    })),
    ...(filesRes.data ?? []).map((file) => ({
      id: file.id,
      name: file.name,
      type: "file" as const,
      updated_at: file.updated_at,
      created_at: file.created_at,
      folder_id: file.folder_id,
      file_size: file.file_size,
      file_type: file.file_type,
      file_path: file.file_path,
    })),
  ];

  return appendLocalRecent(userId, items);
}

async function appendLocalRecent(userId: string, items: DriveItem[]): Promise<DriveItem[]> {
  const existingIds = new Set(items.map((item) => item.id));
  for (const doc of listLocalDocuments(userId)) {
    if (existingIds.has(doc.id)) continue;
    items.push({
      id: doc.id,
      name: doc.title,
      type: "document",
      updated_at: doc.updated_at,
      created_at: doc.created_at,
      folder_id: doc.folder_id,
    });
  }
  return items.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()).slice(0, 30);
}

export async function fetchFolderPath(folderId: string | null): Promise<DriveFolderPath[]> {
  if (!folderId) return [];

  const path: DriveFolderPath[] = [];
  let currentId: string | null = folderId;

  while (currentId) {
    const { data, error } = await supabase
      .from("folders")
      .select("id, name, parent_folder_id")
      .eq("id", currentId)
      .single();

    if (error || !data) break;
    path.unshift({ id: data.id, name: data.name });
    currentId = data.parent_folder_id;
  }

  return path;
}

export async function createFolder(userId: string, name: string, parentFolderId: string | null) {
  await getPlatformUser();

  const { data, error } = await supabase
    .from("folders")
    .insert({ name, user_id: userId, parent_folder_id: parentFolderId })
    .select("id")
    .single();

  if (!error && data) {
    return data;
  }

  const edge = await invokeLcOffice<{ folder: { id: string } }>({
    action: "create_folder",
    name,
    parent_folder_id: parentFolderId,
  });
  if (edge?.folder?.id) {
    return edge.folder;
  }

  throw error ?? new Error("Failed to create folder");
}

export async function createDocument(userId: string, folderId: string | null, title = "Untitled Document") {
  const doc = await createLCDocument(title, buildDocContent(""), folderId);
  return { id: doc.id };
}

export async function createSpreadsheet(userId: string, folderId: string | null, title = "Untitled Spreadsheet") {
  const { data, error } = await supabase
    .from("spreadsheets")
    .insert({
      title,
      data: { cells: {} },
      owner_id: userId,
      folder_id: folderId,
    })
    .select("id")
    .single();

  if (error) throw error;
  return data;
}

export async function createPresentation(userId: string, folderId: string | null, title = "Untitled Presentation") {
  const { data, error } = await supabase
    .from("presentations")
    .insert({
      title,
      slides: [{ id: "1", title: "Slide 1", content: "" }],
      owner_id: userId,
      folder_id: folderId,
    })
    .select("id")
    .single();

  if (error) throw error;
  return data;
}

export async function uploadDriveFiles(userId: string, files: File[], folderId: string | null) {
  const results: DriveItem[] = [];

  for (const file of files) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filePath = `${userId}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage.from(LC_DRIVE_BUCKET).upload(filePath, file, {
      upsert: false,
      contentType: file.type || "application/octet-stream",
    });

    if (uploadError) throw uploadError;

    const { data, error } = await supabase
      .from("drive_files")
      .insert({
        name: file.name,
        file_path: filePath,
        file_type: file.type || "application/octet-stream",
        file_size: file.size,
        folder_id: folderId,
        owner_id: userId,
      })
      .select("id, name, folder_id, file_type, file_size, file_path, updated_at, created_at")
      .single();

    if (error) throw error;

    results.push({
      id: data.id,
      name: data.name,
      type: "file",
      updated_at: data.updated_at,
      created_at: data.created_at,
      folder_id: data.folder_id,
      file_size: data.file_size,
      file_type: data.file_type,
      file_path: data.file_path,
    });
  }

  return results;
}

export async function renameDriveItem(item: DriveItem, newName: string) {
  switch (item.type) {
    case "folder":
      return supabase.from("folders").update({ name: newName }).eq("id", item.id);
    case "document":
      if (isLocalDocId(item.id)) {
        const updated = await updateLCDocument(item.id, { title: newName });
        return { error: updated ? null : { message: "Failed to rename" } };
      }
      return supabase.from("documents").update({ title: newName }).eq("id", item.id);
    case "spreadsheet":
      return supabase.from("spreadsheets").update({ title: newName }).eq("id", item.id);
    case "presentation":
      return supabase.from("presentations").update({ title: newName }).eq("id", item.id);
    case "file":
      return supabase.from("drive_files").update({ name: newName }).eq("id", item.id);
  }
}

export async function deleteDriveItem(item: DriveItem) {
  if (item.type === "file" && item.file_path) {
    await supabase.storage.from(LC_DRIVE_BUCKET).remove([item.file_path]);
    return supabase.from("drive_files").delete().eq("id", item.id);
  }

  switch (item.type) {
    case "folder":
      return supabase.from("folders").delete().eq("id", item.id);
    case "document": {
      if (isLocalDocId(item.id)) {
        const ok = await deleteLCDocument(item.id);
        return { error: ok ? null : { message: "Failed to delete" } };
      }
      return supabase.from("documents").delete().eq("id", item.id);
    }
    case "spreadsheet":
      return supabase.from("spreadsheets").delete().eq("id", item.id);
    case "presentation":
      return supabase.from("presentations").delete().eq("id", item.id);
    default:
      return { error: null };
  }
}

export async function downloadDriveFile(item: DriveItem) {
  if (item.type !== "file" || !item.file_path) return;

  const { data, error } = await supabase.storage.from(LC_DRIVE_BUCKET).download(item.file_path);
  if (error || !data) throw error;

  const url = URL.createObjectURL(data);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = item.name;
  anchor.click();
  URL.revokeObjectURL(url);
}

export async function moveDriveItem(item: DriveItem, targetFolderId: string | null) {
  switch (item.type) {
    case "folder":
      return supabase.from("folders").update({ parent_folder_id: targetFolderId }).eq("id", item.id);
    case "document":
      return supabase.from("documents").update({ folder_id: targetFolderId }).eq("id", item.id);
    case "spreadsheet":
      return supabase.from("spreadsheets").update({ folder_id: targetFolderId }).eq("id", item.id);
    case "presentation":
      return supabase.from("presentations").update({ folder_id: targetFolderId }).eq("id", item.id);
    case "file":
      return supabase.from("drive_files").update({ folder_id: targetFolderId }).eq("id", item.id);
  }
}
