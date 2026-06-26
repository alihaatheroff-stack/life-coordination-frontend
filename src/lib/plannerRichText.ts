/** Plain text helpers for planner segments that may store lightweight HTML. */

export function plainTextFromHtml(html: string): string {
  if (!html) return "";
  if (!/[<&]/.test(html)) return html;
  const el = document.createElement("div");
  el.innerHTML = html;
  return el.textContent ?? "";
}

export function plainTextLength(html: string): number {
  return plainTextFromHtml(html).length;
}

export function splitHtmlAtPlainOffset(html: string, offset: number): [string, string] {
  const plainLen = plainTextLength(html);
  const safeOffset = Math.max(0, Math.min(offset, plainLen));
  if (!html || !/[<&]/.test(html)) {
    return [html.slice(0, safeOffset), html.slice(safeOffset)];
  }

  const root = document.createElement("div");
  root.innerHTML = html;

  const range = document.createRange();
  let count = 0;
  let placed = false;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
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
    range.selectNodeContents(root);
    range.collapse(false);
  }

  const beforeRange = document.createRange();
  beforeRange.setStart(root, 0);
  beforeRange.setEnd(range.startContainer, range.startOffset);

  const afterRange = document.createRange();
  afterRange.setStart(range.startContainer, range.startOffset);
  afterRange.setEnd(root, root.childNodes.length);

  const beforeDiv = document.createElement("div");
  beforeDiv.appendChild(beforeRange.cloneContents());
  const afterDiv = document.createElement("div");
  afterDiv.appendChild(afterRange.cloneContents());

  return [beforeDiv.innerHTML, afterDiv.innerHTML];
}

export function setCaretAtPlainOffset(root: HTMLElement, offset: number) {
  const range = document.createRange();
  let count = 0;
  let placed = false;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let textNode = walker.nextNode() as Text | null;

  while (textNode) {
    const len = textNode.textContent?.length ?? 0;
    if (count + len >= offset) {
      range.setStart(textNode, offset - count);
      placed = true;
      break;
    }
    count += len;
    textNode = walker.nextNode() as Text | null;
  }

  if (!placed) {
    range.selectNodeContents(root);
    range.collapse(false);
  } else {
    range.collapse(true);
  }

  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
}

export function getPlainOffsetInElement(root: HTMLElement, range: Range): number {
  const pre = document.createRange();
  pre.selectNodeContents(root);
  pre.setEnd(range.startContainer, range.startOffset);
  return pre.toString().length;
}

export const PLANNER_TEXT_SEGMENT_ATTR = "data-text-segment-id";
