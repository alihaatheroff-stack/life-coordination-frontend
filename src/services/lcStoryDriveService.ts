import { buildDocContent, buildStoryChapterContent } from "@/services/lcDocsService";
import type { WriterChapter } from "@/services/lcChapterService";
import { createFolder } from "@/services/lcDriveService";
import { createLCDocument, invokeLcOffice, updateLCDocument } from "@/services/lcOfficeService";
import {
  buildPerspectiveHtml,
  perspectiveDocMeta,
  STORY_PERSPECTIVE_DRIVE_FILES,
  type UserStoryPerspectives,
} from "@/services/lcStoryPerspectivesService";
import { supabase } from "@/integrations/supabase/client";

function sanitizeFolderName(title: string) {
  const cleaned = title.replace(/[<>:"/\\|?*]/g, "").trim();
  return cleaned ? `Story — ${cleaned}` : "Story — Untitled Chapter";
}

function chapterIdFromWriterChapter(chapter: WriterChapter): string {
  return String(chapter.id ?? chapter.chapterId ?? chapter.chapter_id ?? crypto.randomUUID());
}

async function listFolderDocuments(
  userId: string,
  folderId: string
): Promise<Array<{ id: string; content: unknown }>> {
  const { data, error } = await supabase
    .from("documents")
    .select("id, content")
    .eq("owner_id", userId)
    .eq("folder_id", folderId);

  if (!error && data) {
    return data;
  }

  const edge = await invokeLcOffice<{ documents: Array<{ id: string; content: unknown }> }>({
    action: "list_folder_documents",
    folder_id: folderId,
  });
  return edge?.documents ?? [];
}

export async function syncStoryChapterToDrive(params: {
  userId: string;
  storyDocId: string;
  chapterTitle: string;
  storyHtml: string;
  writerChapter: WriterChapter;
  userPerspectives: UserStoryPerspectives;
  existingFolderId?: string | null;
}): Promise<{ folderId: string; folderName: string }> {
  const chapterId = chapterIdFromWriterChapter(params.writerChapter);
  let folderId = params.existingFolderId ?? null;

  if (!folderId) {
    const folder = await createFolder(params.userId, sanitizeFolderName(params.chapterTitle), null);
    folderId = folder.id;
  }

  await updateLCDocument(params.storyDocId, {
    title: "01 — My Story (Raw)",
    folder_id: folderId,
    content: buildStoryChapterContent(params.storyHtml, {
      kind: "story_chapter",
      chapterId,
      driveFolderId: folderId,
      writerChapterId: String(params.writerChapter.id ?? params.writerChapter.chapterId ?? ""),
    }),
  });

  const existingDocs = await listFolderDocuments(params.userId, folderId);

  const existingByKey = new Map<string, string>();
  for (const doc of existingDocs) {
    const meta = (doc.content as { meta?: { perspectiveKey?: string } })?.meta;
    if (meta?.perspectiveKey) {
      existingByKey.set(meta.perspectiveKey, doc.id);
    }
  }

  for (const file of STORY_PERSPECTIVE_DRIVE_FILES) {
    const html = buildPerspectiveHtml(file.key, params.writerChapter, params.userPerspectives);
    const content = buildDocContent(html || "<p><em>No content generated yet.</em></p>", {
      ...perspectiveDocMeta(file.key, chapterId, folderId),
    });

    const existingId = existingByKey.get(file.key);
    if (existingId) {
      await updateLCDocument(existingId, { title: file.title, content });
      continue;
    }

    await createLCDocument(file.title, content, folderId);
  }

  return { folderId, folderName: sanitizeFolderName(params.chapterTitle) };
}
