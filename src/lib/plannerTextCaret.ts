import type { TaskSegment } from "@/lib/plannerSlotTasks";
import { PLANNER_TEXT_SEGMENT_ATTR, getPlainOffsetInElement, plainTextLength } from "@/lib/plannerRichText";

/** MIME type for dragging inline planner tools (alarm, etc.) within a task line. */
export const PLANNER_TOOL_DRAG_MIME = "application/x-lifecoord-planner-tool";

type TextSegment = Extract<TaskSegment, { type: "text" }>;

function textSegmentsFrom(segments: TaskSegment[]): TextSegment[] {
  return segments.filter((s): s is TextSegment => s.type === "text");
}

function caretRangeAtPoint(clientX: number, clientY: number): Range | null {
  const doc = document as Document & {
    caretRangeFromPoint?: (x: number, y: number) => Range | null;
    caretPositionFromPoint?: (
      x: number,
      y: number
    ) => { offsetNode: Node; offset: number } | null;
  };

  if (doc.caretRangeFromPoint) {
    return doc.caretRangeFromPoint(clientX, clientY);
  }

  const pos = doc.caretPositionFromPoint?.(clientX, clientY);
  if (!pos) return null;

  const range = document.createRange();
  range.setStart(pos.offsetNode, pos.offset);
  range.collapse(true);
  return range;
}

function placeRangeAtPlainOffset(range: Range, wrapper: HTMLElement, offset: number) {
  const textLen = wrapper.textContent?.length ?? 0;
  const safeOffset = Math.max(0, Math.min(offset, textLen));
  let count = 0;
  let placed = false;
  const walker = document.createTreeWalker(wrapper, NodeFilter.SHOW_TEXT);
  let textNode = walker.nextNode() as Text | null;

  while (textNode) {
    const len = textNode.textContent?.length ?? 0;
    if (count + len >= safeOffset) {
      range.setStart(textNode, safeOffset - count);
      placed = true;
      break;
    }
    count += len;
    textNode = walker.nextNode() as Text | null;
  }

  if (!placed) {
    range.selectNodeContents(wrapper);
    range.collapse(false);
  } else {
    range.collapse(true);
  }
}

/** Nearest plain-text offset inside a wrapped text span from screen coordinates. */
function nearestPlainOffsetInWrapper(
  wrapper: HTMLElement,
  clientX: number,
  clientY: number
): number {
  const textLen = wrapper.textContent?.length ?? 0;
  if (!textLen) return 0;

  const range = document.createRange();
  let bestPos = 0;
  let bestScore = Infinity;
  const step = textLen > 160 ? Math.max(1, Math.floor(textLen / 80)) : 1;

  const scorePosition = (pos: number) => {
    placeRangeAtPlainOffset(range, wrapper, pos);
    const rects = range.getClientRects();
    const rect = rects.length > 0 ? rects[rects.length - 1]! : range.getBoundingClientRect();
    const anchorX = pos < textLen ? rect.left : rect.right;
    const anchorY = rect.top + rect.height / 2;
    return Math.abs(clientY - anchorY) * 1000 + Math.abs(clientX - anchorX);
  };

  for (let pos = 0; pos <= textLen; pos += step) {
    const score = scorePosition(pos);
    if (score < bestScore) {
      bestScore = score;
      bestPos = pos;
    }
  }

  if (step > 1) {
    const refineStart = Math.max(0, bestPos - step);
    const refineEnd = Math.min(textLen, bestPos + step);
    for (let pos = refineStart; pos <= refineEnd; pos++) {
      const score = scorePosition(pos);
      if (score < bestScore) {
        bestScore = score;
        bestPos = pos;
      }
    }
  }

  return bestPos;
}

function withExcludedToolHidden(
  root: HTMLElement,
  excludeToolId: string | null | undefined,
  fn: () => { textSegmentId: string; pos: number } | null
): { textSegmentId: string; pos: number } | null {
  const dragging =
    excludeToolId ?
      root.querySelector<HTMLElement>(`[data-segment-id="${excludeToolId}"]`)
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

function findNearestDropTargetInEditor(
  root: HTMLElement,
  clientX: number,
  clientY: number,
  segments: TaskSegment[]
): { textSegmentId: string; pos: number } | null {
  const textSegments = textSegmentsFrom(segments);
  if (!textSegments.length) return null;

  const rootRect = root.getBoundingClientRect();
  const insideEditor =
    clientY >= rootRect.top - 4 &&
    clientY <= rootRect.bottom + 4 &&
    clientX >= rootRect.left - 12 &&
    clientX <= rootRect.right + 12;

  if (!insideEditor) return null;

  let bestSegmentId = textSegments[0]!.id;
  let bestPos = 0;
  let bestScore = Infinity;

  for (const seg of textSegments) {
    const wrapper = root.querySelector<HTMLElement>(
      `[${PLANNER_TEXT_SEGMENT_ATTR}="${seg.id}"]`
    );
    if (!wrapper) continue;

    const textLen = wrapper.textContent?.length ?? 0;
    if (!textLen) {
      const rect = wrapper.getBoundingClientRect();
      const score =
        Math.abs(clientY - (rect.top + rect.height / 2)) * 1000 + Math.abs(clientX - rect.left);
      if (score < bestScore) {
        bestScore = score;
        bestSegmentId = seg.id;
        bestPos = 0;
      }
      continue;
    }

    const nearestPos = nearestPlainOffsetInWrapper(wrapper, clientX, clientY);
    const range = document.createRange();
    placeRangeAtPlainOffset(range, wrapper, nearestPos);
    const rects = range.getClientRects();
    const rect = rects.length > 0 ? rects[rects.length - 1]! : range.getBoundingClientRect();
    const anchorX = nearestPos < textLen ? rect.left : rect.right;
    const anchorY = rect.top + rect.height / 2;
    const score = Math.abs(clientY - anchorY) * 1000 + Math.abs(clientX - anchorX);
    if (score < bestScore) {
      bestScore = score;
      bestSegmentId = seg.id;
      bestPos = nearestPos;
    }
  }

  return { textSegmentId: bestSegmentId, pos: bestPos };
}

/** Screen rect for a text position inside a flow editor (drop caret indicator). */
export function getFlowEditorDropCaretRect(
  root: HTMLElement,
  textSegmentId: string,
  pos: number
): DOMRect | null {
  const wrapper = root.querySelector<HTMLElement>(
    `[${PLANNER_TEXT_SEGMENT_ATTR}="${textSegmentId}"]`
  );
  if (!wrapper) return null;
  const range = document.createRange();
  placeRangeAtPlainOffset(range, wrapper, pos);
  const rects = range.getClientRects();
  const rect = rects.length > 0 ? rects[rects.length - 1]! : range.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return null;
  return rect;
}

function resolveAdjacentTextPosition(
  segments: TaskSegment[],
  toolSegmentId: string,
  placeAfter: boolean
): { segmentId: string; cursorPos: number } | null {
  const idx = segments.findIndex((s) => s.id === toolSegmentId);
  if (idx === -1) return null;

  const textSegments = textSegmentsFrom(segments);
  if (!textSegments.length) return null;

  if (placeAfter) {
    for (let i = idx + 1; i < segments.length; i++) {
      const seg = segments[i];
      if (seg.type === "text") {
        return { segmentId: seg.id, cursorPos: 0 };
      }
    }
    const lastText = textSegments[textSegments.length - 1];
    return { segmentId: lastText.id, cursorPos: plainTextLength(lastText.content) };
  }

  for (let i = idx - 1; i >= 0; i--) {
    const seg = segments[i];
    if (seg.type === "text") {
      return { segmentId: seg.id, cursorPos: plainTextLength(seg.content) };
    }
  }
  const firstText = textSegments[0];
  return { segmentId: firstText.id, cursorPos: 0 };
}

function resolveHitAtPoint(
  root: HTMLElement,
  clientX: number,
  clientY: number,
  segments: TaskSegment[],
  excludeToolId?: string | null
): { segmentId: string; cursorPos: number } | null {
  const hits =
    typeof document.elementsFromPoint === "function"
      ? document.elementsFromPoint(clientX, clientY)
      : [document.elementFromPoint(clientX, clientY)].filter(Boolean);

  for (const hit of hits) {
    if (!(hit instanceof HTMLElement) || !root.contains(hit)) continue;

    if (excludeToolId) {
      const draggingHolder = hit.closest(`[data-segment-id="${excludeToolId}"]`);
      if (draggingHolder && root.contains(draggingHolder)) continue;
    }

    const textWrapper = hit.closest<HTMLElement>(`[${PLANNER_TEXT_SEGMENT_ATTR}]`);
    if (textWrapper && root.contains(textWrapper)) {
      const mapped = mapPointToTextWrapper(textWrapper, clientX, clientY);
      if (mapped) return mapped;
    }

    const toolHolder = hit.closest<HTMLElement>("[data-segment-type]");
    if (toolHolder && root.contains(toolHolder)) {
      const toolId = toolHolder.dataset.segmentId;
      if (toolId && toolId !== excludeToolId) {
        const rect = toolHolder.getBoundingClientRect();
        const placeAfter = clientX > rect.left + rect.width / 2;
        return resolveAdjacentTextPosition(segments, toolId, placeAfter);
      }
    }
  }

  return null;
}

function mapPointToTextWrapper(
  wrapper: HTMLElement,
  clientX: number,
  clientY: number
): { segmentId: string; cursorPos: number } | null {
  const segId = wrapper.getAttribute(PLANNER_TEXT_SEGMENT_ATTR);
  if (!segId) return null;

  const pointRange = caretRangeAtPoint(clientX, clientY);
  if (pointRange && wrapper.contains(pointRange.startContainer)) {
    return { segmentId: segId, cursorPos: getPlainOffsetInElement(wrapper, pointRange) };
  }

  if (!(wrapper.textContent?.length ?? 0)) {
    return { segmentId: segId, cursorPos: 0 };
  }

  return {
    segmentId: segId,
    cursorPos: nearestPlainOffsetInWrapper(wrapper, clientX, clientY),
  };
}

function mapRangeToTextSegment(
  root: HTMLElement,
  range: Range,
  segments: TaskSegment[],
  clientX?: number,
  clientY?: number
): { segmentId: string; cursorPos: number } | null {
  const textSegments = textSegmentsFrom(segments);
  if (!textSegments.length) return null;

  if (clientX !== undefined && clientY !== undefined) {
    for (const seg of textSegments) {
      const wrapper = root.querySelector<HTMLElement>(
        `[${PLANNER_TEXT_SEGMENT_ATTR}="${seg.id}"]`
      );
      if (!wrapper) continue;
      const rect = wrapper.getBoundingClientRect();
      if (
        clientY >= rect.top &&
        clientY <= rect.bottom &&
        clientX >= rect.left - 4 &&
        clientX <= rect.right + 4
      ) {
        return mapPointToTextWrapper(wrapper, clientX, clientY);
      }
    }
  }

  for (const seg of textSegments) {
    const wrapper = root.querySelector<HTMLElement>(
      `[${PLANNER_TEXT_SEGMENT_ATTR}="${seg.id}"]`
    );
    if (!wrapper) continue;
    if (wrapper === range.startContainer || wrapper.contains(range.startContainer)) {
      return { segmentId: seg.id, cursorPos: getPlainOffsetInElement(wrapper, range) };
    }
  }

  let textNodeIndex = 0;
  for (const child of Array.from(root.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) {
      const textNode = child as Text;
      const isInside =
        textNode === range.startContainer ||
        textNode.contains(range.startContainer);
      if (isInside) {
        const seg = textSegments[textNodeIndex];
        if (!seg) return null;
        if (range.startContainer === textNode) {
          return { segmentId: seg.id, cursorPos: range.startOffset };
        }
        return { segmentId: seg.id, cursorPos: textNode.textContent?.length ?? 0 };
      }
      textNodeIndex += 1;
      continue;
    }

    if (!(child instanceof HTMLElement)) continue;

    const textSegId = child.getAttribute(PLANNER_TEXT_SEGMENT_ATTR);
    if (textSegId) {
      if (child === range.startContainer || child.contains(range.startContainer)) {
        return { segmentId: textSegId, cursorPos: getPlainOffsetInElement(child, range) };
      }
      textNodeIndex += 1;
      continue;
    }

    if (child.dataset.segmentType) {
      if (child === range.startContainer || child.contains(range.startContainer)) {
        const rect = child.getBoundingClientRect();
        const placeAfter =
          clientX !== undefined ? clientX > rect.left + rect.width / 2 : true;
        if (placeAfter) {
          const nextText = textSegments[textNodeIndex];
          if (nextText) return { segmentId: nextText.id, cursorPos: 0 };
        }
        const prevText = textSegments[textNodeIndex - 1];
        if (prevText) {
          return { segmentId: prevText.id, cursorPos: plainTextLength(prevText.content) };
        }
      }
      continue;
    }
  }

  if (range.startContainer === root) {
    const child = root.childNodes[range.startOffset] as ChildNode | undefined;
    if (child instanceof HTMLElement) {
      const textSegId = child.getAttribute(PLANNER_TEXT_SEGMENT_ATTR);
      if (textSegId) {
        if (clientX !== undefined && clientY !== undefined) {
          return mapPointToTextWrapper(child, clientX, clientY);
        }
        return { segmentId: textSegId, cursorPos: 0 };
      }
    }
    if (child?.nodeType === Node.TEXT_NODE) {
      const seg = textSegments[textNodeIndex];
      if (seg) return { segmentId: seg.id, cursorPos: 0 };
    }
    const prevText = textSegments[textNodeIndex - 1];
    if (prevText) {
      return { segmentId: prevText.id, cursorPos: plainTextLength(prevText.content) };
    }
  }

  if (clientX !== undefined && clientY !== undefined) {
    for (const seg of textSegments) {
      const wrapper = root.querySelector<HTMLElement>(
        `[${PLANNER_TEXT_SEGMENT_ATTR}="${seg.id}"]`
      );
      if (!wrapper) continue;
      return {
        segmentId: seg.id,
        cursorPos: nearestPlainOffsetInWrapper(wrapper, clientX, clientY),
      };
    }
  }

  return null;
}

/** Convert a text-segment cursor position to a global plain-text offset (tools excluded). */
export function textSegmentPosToGlobalOffset(
  segments: TaskSegment[],
  textSegmentId: string,
  pos: number
): number {
  let offset = 0;
  for (const seg of segments) {
    if (seg.type === "text") {
      if (seg.id === textSegmentId) {
        return offset + Math.max(0, Math.min(pos, plainTextLength(seg.content)));
      }
      offset += plainTextLength(seg.content);
    }
  }
  return offset;
}

/** Map the current selection inside a flow editor to a text segment + offset. */
export function captureFlowEditorSelection(
  root: HTMLElement,
  segments: TaskSegment[]
): { segmentId: string; cursorPos: number } | null {
  const sel = window.getSelection();
  if (!sel?.rangeCount) return null;
  const anchor = sel.anchorNode;
  if (!anchor || !root.contains(anchor)) return null;
  return mapRangeToTextSegment(root, sel.getRangeAt(0), segments);
}

function copyTextareaStyleToMirror(textarea: HTMLTextAreaElement, mirror: HTMLDivElement) {
  const style = window.getComputedStyle(textarea);
  const props = [
    "fontFamily",
    "fontSize",
    "fontWeight",
    "fontStyle",
    "letterSpacing",
    "textTransform",
    "wordSpacing",
    "textIndent",
    "boxSizing",
    "borderLeftWidth",
    "borderRightWidth",
    "paddingLeft",
    "paddingRight",
    "paddingTop",
    "lineHeight",
    "width",
  ] as const;

  mirror.style.position = "absolute";
  mirror.style.visibility = "hidden";
  mirror.style.whiteSpace = "pre-wrap";
  mirror.style.wordWrap = "break-word";
  mirror.style.overflowWrap = "anywhere";
  mirror.style.top = "0";
  mirror.style.left = "-9999px";
  for (const prop of props) {
    mirror.style[prop] = style[prop];
  }
  mirror.style.width = `${textarea.clientWidth}px`;
}

/** Map a screen point inside a flow editor to a text segment + offset (for drag-drop). */
export function getFlowEditorDropTarget(
  root: HTMLElement,
  clientX: number,
  clientY: number,
  segments: TaskSegment[],
  options?: { excludeToolId?: string | null }
): { textSegmentId: string; pos: number } | null {
  const excludeToolId = options?.excludeToolId ?? null;

  return withExcludedToolHidden(root, excludeToolId, () => {
    const hitMapped = resolveHitAtPoint(root, clientX, clientY, segments, excludeToolId);
    if (hitMapped) {
      return { textSegmentId: hitMapped.segmentId, pos: hitMapped.cursorPos };
    }

    const range = caretRangeAtPoint(clientX, clientY);
    if (range && root.contains(range.startContainer)) {
      const mapped = mapRangeToTextSegment(root, range, segments, clientX, clientY);
      if (mapped) {
        return { textSegmentId: mapped.segmentId, pos: mapped.cursorPos };
      }
    }

    const textSegments = textSegmentsFrom(segments);
    for (const seg of textSegments) {
      const wrapper = root.querySelector<HTMLElement>(
        `[${PLANNER_TEXT_SEGMENT_ATTR}="${seg.id}"]`
      );
      if (!wrapper) continue;
      const rect = wrapper.getBoundingClientRect();
      if (
        clientY >= rect.top - 2 &&
        clientY <= rect.bottom + 2 &&
        clientX >= rect.left - 12 &&
        clientX <= rect.right + 12
      ) {
        const mapped = mapPointToTextWrapper(wrapper, clientX, clientY);
        if (mapped) {
          return { textSegmentId: mapped.segmentId, pos: mapped.cursorPos };
        }
      }
    }

    const nearest = findNearestDropTargetInEditor(root, clientX, clientY, segments);
    if (nearest) return nearest;

    if (textSegments.length) {
      return { textSegmentId: textSegments[0].id, pos: 0 };
    }

    return null;
  });
}

/**
 * Approximate caret offset inside a textarea from screen coordinates.
 * Good enough for drag-and-drop repositioning of inline tools.
 */
export function getTextareaCaretOffset(
  textarea: HTMLTextAreaElement,
  clientX: number,
  clientY: number
): number {
  const value = textarea.value;
  if (!value.length) return 0;

  const rect = textarea.getBoundingClientRect();
  const style = window.getComputedStyle(textarea);
  const paddingLeft = parseFloat(style.paddingLeft) || 0;
  const paddingTop = parseFloat(style.paddingTop) || 0;
  const relativeX = Math.max(0, clientX - rect.left - paddingLeft + textarea.scrollLeft);
  const relativeY = Math.max(0, clientY - rect.top - paddingTop + textarea.scrollTop);

  const mirror = document.createElement("div");
  copyTextareaStyleToMirror(textarea, mirror);
  document.body.appendChild(mirror);

  let low = 0;
  let high = value.length;
  let best = value.length;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    mirror.textContent = value.slice(0, mid);

    const marker = document.createElement("span");
    marker.textContent = value[mid] || ".";
    mirror.appendChild(marker);

    const markerTop = marker.offsetTop;
    const markerLeft = marker.offsetLeft;
    mirror.removeChild(marker);

    if (markerTop > relativeY || (markerTop === relativeY && markerLeft > relativeX)) {
      best = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  document.body.removeChild(mirror);
  return best;
}

/** Screen rect for a caret offset inside a textarea (drop indicator). */
export function getTextareaCaretRect(
  textarea: HTMLTextAreaElement,
  pos: number
): DOMRect | null {
  const value = textarea.value;
  const safePos = Math.max(0, Math.min(pos, value.length));

  const mirror = document.createElement("div");
  copyTextareaStyleToMirror(textarea, mirror);
  mirror.textContent = value.slice(0, safePos);
  const marker = document.createElement("span");
  marker.textContent = value[safePos] || ".";
  mirror.appendChild(marker);
  document.body.appendChild(mirror);

  const textareaRect = textarea.getBoundingClientRect();
  const markerRect = marker.getBoundingClientRect();
  document.body.removeChild(mirror);

  if (markerRect.width === 0 && markerRect.height === 0) {
    return new DOMRect(textareaRect.left, textareaRect.top, 0, textareaRect.height || 20);
  }

  return markerRect;
}

export function getInputCaretOffset(
  input: HTMLInputElement,
  clientX: number,
  _clientY: number
): number {
  const value = input.value;
  if (!value.length) return 0;

  const rect = input.getBoundingClientRect();
  const style = window.getComputedStyle(input);
  const paddingLeft = parseFloat(style.paddingLeft) || 0;
  const relativeX = Math.max(0, clientX - rect.left - paddingLeft);

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return value.length;

  ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

  let charIndex = 0;
  let width = 0;
  for (; charIndex < value.length; charIndex++) {
    const charWidth = ctx.measureText(value[charIndex]).width;
    if (width + charWidth / 2 >= relativeX) break;
    width += charWidth;
  }

  return charIndex;
}
