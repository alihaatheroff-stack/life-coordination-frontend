import type { PreciseMomentData } from "@/components/future-planner/PreciseMomentDialog";

const LIST_KEY = "lc-precise-moments";
const ITEM_PREFIX = "lc-precise-moment:";

function itemKey(capturedAt: string) {
  return `${ITEM_PREFIX}${capturedAt}`;
}

export function loadAllPreciseMoments(): PreciseMomentData[] {
  try {
    const raw = localStorage.getItem(LIST_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PreciseMomentData[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.sort((a, b) => b.capturedAt.localeCompare(a.capturedAt));
      }
    }
  } catch {
    /* fall through to legacy scan */
  }

  const legacy: PreciseMomentData[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(ITEM_PREFIX)) continue;
    try {
      const data = JSON.parse(localStorage.getItem(key) ?? "") as PreciseMomentData;
      if (data?.capturedAt) legacy.push(data);
    } catch {
      /* skip */
    }
  }

  const sorted = legacy.sort((a, b) => b.capturedAt.localeCompare(a.capturedAt));
  if (sorted.length > 0) {
    localStorage.setItem(LIST_KEY, JSON.stringify(sorted));
  }
  return sorted;
}

export function savePreciseMomentToStore(data: PreciseMomentData) {
  localStorage.setItem(itemKey(data.capturedAt), JSON.stringify(data));
  const next = loadAllPreciseMoments().filter((m) => m.capturedAt !== data.capturedAt);
  next.unshift(data);
  localStorage.setItem(LIST_KEY, JSON.stringify(next));
}
