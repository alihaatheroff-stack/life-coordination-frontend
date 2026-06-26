export type StoredDocument = {
  id: string;
  title: string;
  content: { html?: string; text?: string };
  owner_id: string;
  folder_id: string | null;
  created_at: string;
  updated_at: string;
};

const PREFIX = "lc_office_docs_";

function storageKey(userId: string) {
  return `${PREFIX}${userId}`;
}

function readAll(userId: string): StoredDocument[] {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredDocument[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(userId: string, docs: StoredDocument[]) {
  localStorage.setItem(storageKey(userId), JSON.stringify(docs));
}

export function isLocalDocId(id: string | undefined): boolean {
  return !!id?.startsWith("local-");
}

export function listLocalDocuments(userId: string): StoredDocument[] {
  return readAll(userId).sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
  );
}

export function getLocalDocument(userId: string, id: string): StoredDocument | null {
  return readAll(userId).find((doc) => doc.id === id) ?? null;
}

export function createLocalDocument(
  userId: string,
  title: string,
  content: { html?: string; text?: string },
  folderId: string | null = null
): StoredDocument {
  const now = new Date().toISOString();
  const doc: StoredDocument = {
    id: `local-${crypto.randomUUID()}`,
    title,
    content,
    owner_id: userId,
    folder_id: folderId,
    created_at: now,
    updated_at: now,
  };
  const docs = readAll(userId);
  docs.unshift(doc);
  writeAll(userId, docs);
  return doc;
}

export function updateLocalDocument(
  userId: string,
  id: string,
  patch: Partial<Pick<StoredDocument, "title" | "content" | "folder_id">>
): StoredDocument | null {
  const docs = readAll(userId);
  const index = docs.findIndex((doc) => doc.id === id);
  if (index === -1) return null;

  docs[index] = {
    ...docs[index],
    ...patch,
    updated_at: new Date().toISOString(),
  };
  writeAll(userId, docs);
  return docs[index];
}

export function deleteLocalDocument(userId: string, id: string): boolean {
  const docs = readAll(userId);
  const next = docs.filter((doc) => doc.id !== id);
  if (next.length === docs.length) return false;
  writeAll(userId, next);
  return true;
}
