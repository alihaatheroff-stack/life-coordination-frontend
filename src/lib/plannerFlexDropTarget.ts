import { getInputCaretOffset, getTextareaCaretOffset } from "@/lib/plannerTextCaret";

function hideDraggingTool(excludeToolId: string | null | undefined, fn: () => { segmentId: string; pos: number } | null) {
  const dragging =
    excludeToolId ?
      document.querySelector<HTMLElement>(`[data-segment-id="${excludeToolId}"]`)
    : null;
  const prevVisibility = dragging?.style.visibility;
  if (dragging) dragging.style.visibility = "hidden";
  try {
    return fn();
  } finally {
    if (dragging) {
      if (prevVisibility) dragging.style.visibility = prevVisibility;
      else dragging.style.removeProperty("visibility");
    }
  }
}

function nearestFlexTextTarget(
  fieldRefs: Record<string, HTMLInputElement | HTMLTextAreaElement | null>,
  clientX: number,
  clientY: number
): { segmentId: string; pos: number } | null {
  let best: { segmentId: string; pos: number; score: number } | null = null;

  for (const [segmentId, el] of Object.entries(fieldRefs)) {
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    const insideY = clientY >= rect.top - 6 && clientY <= rect.bottom + 6;
    const insideX = clientX >= rect.left - 16 && clientX <= rect.right + 16;
    if (!insideY) continue;

    const pos =
      el instanceof HTMLTextAreaElement ?
        getTextareaCaretOffset(el, clientX, clientY)
      : getInputCaretOffset(el, clientX, clientY);
    const anchorX = insideX ? clientX : clientX < rect.left ? rect.left : rect.right;
    const anchorY = rect.top + rect.height / 2;
    const score = Math.abs(clientY - anchorY) * 1000 + Math.abs(clientX - anchorX);

    if (!best || score < best.score) {
      best = { segmentId, pos, score };
    }
  }

  return best ? { segmentId: best.segmentId, pos: best.pos } : null;
}

export function resolveFlexTextDropTarget(
  fieldRefs: Record<string, HTMLInputElement | HTMLTextAreaElement | null>,
  clientX: number,
  clientY: number,
  excludeToolId?: string | null
): { segmentId: string; pos: number } | null {
  return hideDraggingTool(excludeToolId, () => {
    const hits =
      typeof document.elementsFromPoint === "function"
        ? document.elementsFromPoint(clientX, clientY)
        : [document.elementFromPoint(clientX, clientY)].filter(Boolean);

    for (const hit of hits) {
      if (!(hit instanceof Node)) continue;
      for (const [segmentId, el] of Object.entries(fieldRefs)) {
        if (!el) continue;
        if (el !== hit && !el.contains(hit)) continue;
        if (el instanceof HTMLTextAreaElement) {
          return { segmentId, pos: getTextareaCaretOffset(el, clientX, clientY) };
        }
        if (el instanceof HTMLInputElement) {
          return { segmentId, pos: getInputCaretOffset(el, clientX, clientY) };
        }
      }
    }

    return nearestFlexTextTarget(fieldRefs, clientX, clientY);
  });
}
