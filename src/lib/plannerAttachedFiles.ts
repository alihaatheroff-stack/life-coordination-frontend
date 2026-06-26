export type PlannerAttachedFileMeta = {
  id: string;
  name: string;
  size: number;
  mimeType: string;
};

export const PLANNER_ATTACHED_FILE_MAX_BYTES = 25 * 1024 * 1024;

const DB_NAME = "lifecoordination-planner-files";
const DB_VERSION = 1;
const STORE_NAME = "files";

type StoredPlannerFile = PlannerAttachedFileMeta & {
  blob: Blob;
};

const memoryFileCache = new Map<string, StoredPlannerFile>();

export function cachePlannerAttachedFile(meta: PlannerAttachedFileMeta, blob: File | Blob) {
  memoryFileCache.set(meta.id, { ...meta, blob });
}

function readFromMemoryCache(id: string): { meta: PlannerAttachedFileMeta; blob: Blob } | null {
  const record = memoryFileCache.get(id);
  if (!record?.blob) return null;
  const { blob, ...meta } = record;
  return { meta, blob };
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error ?? new Error("Failed to open planner file store"));
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
  });
}

function withStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, mode);
        const store = tx.objectStore(STORE_NAME);
        const request = run(store);
        request.onerror = () =>
          reject(request.error ?? new Error("Planner file store request failed"));
        tx.oncomplete = () => {
          db.close();
          resolve(request.result as T);
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error ?? new Error("Planner file store transaction failed"));
        };
      })
  );
}

export function newPlannerAttachedFileId() {
  return `pfile-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function isPlannerAttachedFileMeta(
  file: PlannerAttachedFileMeta | { name: string; size: number }
): file is PlannerAttachedFileMeta {
  return typeof (file as PlannerAttachedFileMeta).id === "string" && Boolean((file as PlannerAttachedFileMeta).id);
}

export function createPlannerAttachedFileMeta(file: File): PlannerAttachedFileMeta {
  return {
    id: newPlannerAttachedFileId(),
    name: file.name,
    size: file.size,
    mimeType: file.type || "application/octet-stream",
  };
}

export async function storePlannerAttachedFileBlob(
  meta: PlannerAttachedFileMeta,
  file: File | Blob
): Promise<void> {
  const record: StoredPlannerFile = { ...meta, blob: file };
  await withStore("readwrite", (store) => store.put(record));
  cachePlannerAttachedFile(meta, file);
}

export async function preloadPlannerAttachedFiles(ids: string[]): Promise<void> {
  const unique = [...new Set(ids.filter(Boolean))];
  await Promise.all(
    unique.map(async (id) => {
      if (readFromMemoryCache(id)) return;
      try {
        const record = await withStore<StoredPlannerFile | undefined>("readonly", (store) =>
          store.get(id)
        );
        if (record?.blob) {
          memoryFileCache.set(id, record);
        }
      } catch {
        // Ignore preload failures; preview will retry on click.
      }
    })
  );
}

export async function savePlannerAttachedFile(file: File): Promise<PlannerAttachedFileMeta> {
  const meta = createPlannerAttachedFileMeta(file);
  await storePlannerAttachedFileBlob(meta, file);
  return meta;
}

export async function getPlannerAttachedFile(
  id: string
): Promise<{ meta: PlannerAttachedFileMeta; blob: Blob } | null> {
  const cached = readFromMemoryCache(id);
  if (cached) return cached;

  try {
    const record = await withStore<StoredPlannerFile | undefined>("readonly", (store) => store.get(id));
    if (!record?.blob) return null;
    memoryFileCache.set(id, record);
    const { blob, ...meta } = record;
    return { meta, blob };
  } catch {
    return null;
  }
}

export async function deletePlannerAttachedFiles(ids: string[]): Promise<void> {
  const unique = [...new Set(ids.filter(Boolean))];
  if (!unique.length) return;
  for (const id of unique) {
    memoryFileCache.delete(id);
  }
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    for (const id of unique) {
      store.delete(id);
    }
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to delete planner files"));
    };
  });
}

export function openPlannerAttachedBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
  }
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
