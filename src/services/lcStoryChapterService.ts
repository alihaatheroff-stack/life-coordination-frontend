import {
  buildStoryChapterContent,
  isStoryChapterContent,
  LC_DOC_TEMPLATES,
} from "@/services/lcDocsService";
import { createLCDocument, getLCDocument, listLCDocuments } from "@/services/lcOfficeService";

export async function findStoryChapterDocuments() {
  const docs = await listLCDocuments();
  return docs.filter((doc) => isStoryChapterContent(doc.content));
}

export async function createNewStoryChapterDoc(title?: string) {
  const template = LC_DOC_TEMPLATES.find((item) => item.id === "story") ?? LC_DOC_TEMPLATES[0];
  const docTitle =
    title?.trim() ||
    (template.title === "Untitled Story Chapter" ? "Chapter 1" : template.title);
  return createLCDocument(docTitle, buildStoryChapterContent(template.html));
}

export async function findOrCreateStoryChapterDoc(preferredId?: string) {
  if (preferredId) {
    const doc = await getLCDocument(preferredId);
    if (doc && isStoryChapterContent(doc.content)) {
      return doc;
    }
  }

  const existing = await findStoryChapterDocuments();
  if (existing.length > 0) {
    return existing[0];
  }

  const template = LC_DOC_TEMPLATES.find((item) => item.id === "story") ?? LC_DOC_TEMPLATES[0];
  return createLCDocument(
    template.title === "Untitled Story Chapter" ? "Chapter 1" : template.title,
    buildStoryChapterContent(template.html)
  );
}
