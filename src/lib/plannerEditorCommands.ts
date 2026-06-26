import { insertChecklistAtSelection } from "@/lib/editorChecklist";
import type { ChecklistStyle } from "@/lib/plannerChecklist";

export type PlannerActiveEditor =
  | { kind: "rich"; element: HTMLElement; slotId?: string }
  | { kind: "plain"; element: HTMLTextAreaElement | HTMLInputElement; slotId?: string };

function isRichEditable(el: HTMLElement): boolean {
  return el.isContentEditable;
}

export type SavedEditorSelection = {
  root: HTMLElement;
  range: Range;
} | null;

export function saveEditorSelection(editor: PlannerActiveEditor | null): SavedEditorSelection {
  if (!editor || (editor.kind !== "rich" && !isRichEditable(editor.element))) return null;
  const sel = window.getSelection();
  if (!sel?.rangeCount) return null;
  const range = sel.getRangeAt(0);
  if (!editor.element.contains(range.commonAncestorContainer)) return null;
  return { root: editor.element, range: range.cloneRange() };
}

export function restoreEditorSelection(saved: SavedEditorSelection): boolean {
  if (!saved) return false;
  const sel = window.getSelection();
  if (!sel) return false;
  saved.root.focus();
  sel.removeAllRanges();
  sel.addRange(saved.range);
  return true;
}

const FONT_STACKS: Record<string, string> = {
  Inter: "Inter, system-ui, sans-serif",
  Arial: "Arial, Helvetica, sans-serif",
  Georgia: "Georgia, serif",
  Times: '"Times New Roman", Times, serif',
};

export const PLANNED_FONT_FAMILIES = ["Inter", "Arial", "Georgia", "Times"] as const;
export type PlannedFontFamily = (typeof PLANNED_FONT_FAMILIES)[number];

export function resolvePlannerFontFamily(family: string): string {
  return FONT_STACKS[family] ?? family;
}

function matchFontLabel(value: string): PlannedFontFamily {
  const lower = value.toLowerCase().replace(/['"]/g, "");
  if (lower.includes("times new roman") || /\btimes\b/.test(lower)) return "Times";
  if (lower.includes("arial")) return "Arial";
  if (lower.includes("georgia")) return "Georgia";
  if (lower.includes("inter")) return "Inter";
  for (const name of PLANNED_FONT_FAMILIES) {
    if (lower.includes(name.toLowerCase())) return name;
  }
  return "Inter";
}

function getElementAtSelection(root: HTMLElement): HTMLElement | null {
  const sel = window.getSelection();
  if (!sel?.rangeCount) return null;
  const range = sel.getRangeAt(0);
  if (!root.contains(range.commonAncestorContainer)) return null;
  let node: Node | null = range.startContainer;
  if (node.nodeType === Node.TEXT_NODE) node = node.parentElement;
  return node instanceof HTMLElement ? node : null;
}

/** Read the font family at the current caret/selection (Google Docs-style toolbar sync). */
export function getSelectionFontFamily(root: HTMLElement): PlannedFontFamily {
  const sel = window.getSelection();
  if (sel?.rangeCount && root.contains(sel.getRangeAt(0).commonAncestorContainer)) {
    try {
      const cmdValue = document.queryCommandValue("fontName");
      if (typeof cmdValue === "string" && cmdValue.trim()) {
        return matchFontLabel(cmdValue);
      }
    } catch {
      /* queryCommandValue may be unsupported */
    }
  }

  const el = getElementAtSelection(root);
  if (!el) return "Inter";
  return matchFontLabel(window.getComputedStyle(el).fontFamily);
}

/** Read Normal / Heading / Subheading at the current selection. */
export function getSelectionStylePreset(root: HTMLElement): string {
  const sel = window.getSelection();
  if (!sel?.rangeCount) return "normal";
  let node: Node | null = sel.getRangeAt(0).startContainer;
  if (node.nodeType === Node.TEXT_NODE) node = node.parentElement;

  let el = node instanceof HTMLElement ? node : null;
  while (el && el !== root) {
    const tag = el.tagName;
    if (tag === "H1" || tag === "H2") return "heading";
    if (tag === "H3" || tag === "H4") return "subheading";
    el = el.parentElement;
  }

  const at = getElementAtSelection(root);
  if (!at) return "normal";
  const style = window.getComputedStyle(at);
  const sizePx = parseFloat(style.fontSize);
  const weight = parseInt(style.fontWeight, 10) || 400;
  if (weight >= 700 && sizePx >= 20) return "heading";
  if (weight >= 600 && sizePx >= 17) return "subheading";
  return "normal";
}

export function getSelectionFontSizePx(root: HTMLElement, fallback: number): number {
  const el = getElementAtSelection(root);
  if (!el) return fallback;
  const px = Math.round(parseFloat(window.getComputedStyle(el).fontSize));
  if (!Number.isFinite(px)) return fallback;
  return Math.min(24, Math.max(14, Math.round(px / 2) * 2));
}

export type PlannerToolbarFormats = {
  fontFamily: PlannedFontFamily;
  stylePreset: string;
  fontSizePx: number;
};

export function readPlannerToolbarFormats(
  editor: PlannerActiveEditor | null,
  fallbackFontSize: number
): PlannerToolbarFormats | null {
  if (!editor || editor.kind !== "rich") return null;
  const sel = window.getSelection();
  if (!sel?.anchorNode || !editor.element.contains(sel.anchorNode)) return null;
  return {
    fontFamily: getSelectionFontFamily(editor.element),
    stylePreset: getSelectionStylePreset(editor.element),
    fontSizePx: getSelectionFontSizePx(editor.element, fallbackFontSize),
  };
}

export function selectionFromSaved(
  editor: PlannerActiveEditor | null,
  saved: SavedEditorSelection | null
): boolean {
  if (!editor || editor.kind !== "rich") return false;
  if (saved?.root === editor.element && !saved.range.collapsed) {
    restoreEditorSelection(saved);
    return true;
  }
  return hasNonCollapsedSelection(editor.element);
}

export function hasNonCollapsedSelection(root: HTMLElement): boolean {
  const sel = window.getSelection();
  if (!sel?.rangeCount || sel.isCollapsed) return false;
  const range = sel.getRangeAt(0);
  return root.contains(range.commonAncestorContainer);
}

export function applyInlineStyleToSelection(
  root: HTMLElement,
  styles: Record<string, string>
): boolean {
  const sel = window.getSelection();
  if (!sel?.rangeCount) return false;
  const range = sel.getRangeAt(0);
  if (!root.contains(range.commonAncestorContainer) || range.collapsed) return false;

  const span = document.createElement("span");
  Object.assign(span.style, styles);

  try {
    range.surroundContents(span);
  } catch {
    const contents = range.extractContents();
    span.appendChild(contents);
    range.insertNode(span);
  }

  const after = document.createRange();
  after.selectNodeContents(span);
  after.collapse(false);
  sel.removeAllRanges();
  sel.addRange(after);
  return true;
}

function runRichCommand(editor: HTMLElement, command: string, value?: string) {
  editor.focus();
  document.execCommand(command, false, value);
  editor.dispatchEvent(new InputEvent("input", { bubbles: true }));
}

export function runPlannerEditorCommand(
  editor: PlannerActiveEditor | null,
  command: string,
  value?: string
): boolean {
  if (!editor) return false;

  if (editor.kind === "rich" || isRichEditable(editor.element)) {
    runRichCommand(editor.element, command, value);
    return true;
  }

  const el = editor.element;
  const start = el.selectionStart ?? 0;
  const end = el.selectionEnd ?? start;
  const selected = el.value.slice(start, end);
  const before = el.value.slice(0, start);
  const after = el.value.slice(end);

  const wrap = (open: string, close: string) => {
    const next = `${before}${open}${selected || "text"}${close}${after}`;
    el.value = next;
    const cursor = start + open.length + (selected || "text").length;
    el.setSelectionRange(cursor, cursor);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.focus();
  };

  switch (command) {
    case "bold":
      wrap("**", "**");
      return true;
    case "italic":
      wrap("_", "_");
      return true;
    case "underline":
      wrap("<u>", "</u>");
      return true;
    case "strikeThrough":
      wrap("~~", "~~");
      return true;
    case "insertUnorderedList":
      el.value = `${before}\n- ${selected || "item"}${after}`;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.focus();
      return true;
    case "insertOrderedList":
      el.value = `${before}\n1. ${selected || "item"}${after}`;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.focus();
      return true;
    case "createLink": {
      if (!value) return false;
      wrap(`[`, `](${value})`);
      return true;
    }
    case "foreColor":
    case "backColor":
      if (!value) return false;
      wrap(`<span style="${command === "foreColor" ? "color" : "background-color"}:${value}">`, "</span>");
      return true;
    case "undo":
    case "redo":
      document.execCommand(command);
      el.focus();
      return true;
    default:
      return false;
  }
}

export function applyPlannerFontFamily(
  editor: PlannerActiveEditor | null,
  family: string,
  saved: SavedEditorSelection | null = null
): "selection" | "typing" | false {
  if (!editor) return false;
  const cssFamily = resolvePlannerFontFamily(family);

  if (editor.kind === "rich" || isRichEditable(editor.element)) {
    if (selectionFromSaved(editor, saved)) {
      applyInlineStyleToSelection(editor.element, { fontFamily: cssFamily });
      editor.element.dispatchEvent(new InputEvent("input", { bubbles: true }));
      return "selection";
    }

    if (saved?.root === editor.element) {
      restoreEditorSelection(saved);
    }
    runRichCommand(editor.element, "fontName", family);
    return "typing";
  }

  return runPlannerEditorCommand(editor, "fontName", family) ? "typing" : false;
}

export function applyPlannerFontSize(
  editor: PlannerActiveEditor | null,
  sizePx: number,
  saved: SavedEditorSelection | null = null
): "selection" | "default" | false {
  if (!editor) return false;
  if (editor.kind === "rich" || isRichEditable(editor.element)) {
    if (selectionFromSaved(editor, saved)) {
      applyInlineStyleToSelection(editor.element, { fontSize: `${sizePx}px` });
      editor.element.dispatchEvent(new InputEvent("input", { bubbles: true }));
      return "selection";
    }
    return "default";
  }
  return false;
}

export function applyPlannerStylePreset(
  editor: PlannerActiveEditor | null,
  preset: string,
  saved: SavedEditorSelection | null = null
) {
  const inlineStyles: Record<string, Record<string, string>> = {
    normal: { fontSize: "", fontWeight: "normal" },
    heading: { fontSize: "1.35em", fontWeight: "700" },
    subheading: { fontSize: "1.15em", fontWeight: "600" },
  };

  if (editor?.kind === "rich" && selectionFromSaved(editor, saved)) {
    const styles = inlineStyles[preset] ?? inlineStyles.normal;
    applyInlineStyleToSelection(editor.element, styles);
    editor.element.dispatchEvent(new InputEvent("input", { bubbles: true }));
    return;
  }

  const tagMap: Record<string, string> = {
    normal: "p",
    heading: "h2",
    subheading: "h3",
  };
  runPlannerEditorCommand(editor, "formatBlock", tagMap[preset] ?? "p");
}

export function insertPlannerImage(editor: PlannerActiveEditor | null, url: string) {
  if (!editor) return false;
  if (editor.kind === "rich" || isRichEditable(editor.element)) {
    editor.element.focus();
    document.execCommand(
      "insertHTML",
      false,
      `<img src="${url.replace(/"/g, "&quot;")}" alt="" style="max-width:100%;height:auto;" />`
    );
    editor.element.dispatchEvent(new InputEvent("input", { bubbles: true }));
    return true;
  }
  const el = editor.element;
  const start = el.selectionStart ?? 0;
  const end = el.selectionEnd ?? start;
  el.value =
    el.value.slice(0, start) +
    `![image](${url})` +
    el.value.slice(end);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.focus();
  return true;
}

export function insertPlannerChecklist(editor: PlannerActiveEditor | null, style: ChecklistStyle) {
  if (!editor) return false;
  if (editor.kind === "rich" || isRichEditable(editor.element)) {
    insertChecklistAtSelection(editor.element, style);
    editor.element.dispatchEvent(new InputEvent("input", { bubbles: true }));
    return true;
  }
  return false;
}

export function findInPlannerEditor(editor: PlannerActiveEditor | null, query: string): boolean {
  if (!editor || !query.trim()) return false;

  if (editor.kind === "rich" || isRichEditable(editor.element)) {
    const text = editor.element.innerText ?? "";
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return false;

    const walker = document.createTreeWalker(editor.element, NodeFilter.SHOW_TEXT);
    let count = 0;
    let textNode = walker.nextNode() as Text | null;
    while (textNode) {
      const content = textNode.textContent ?? "";
      const localIdx = content.toLowerCase().indexOf(query.toLowerCase());
      if (localIdx !== -1 && count + localIdx <= idx && idx < count + content.length) {
        const range = document.createRange();
        range.setStart(textNode, localIdx);
        range.setEnd(textNode, localIdx + query.length);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        editor.element.focus();
        return true;
      }
      count += content.length;
      textNode = walker.nextNode() as Text | null;
    }
    return false;
  }

  const el = editor.element;
  const haystack = el.value.toLowerCase();
  const needle = query.toLowerCase();
  const idx = haystack.indexOf(needle);
  if (idx === -1) return false;
  el.focus();
  el.setSelectionRange(idx, idx + query.length);
  return true;
}
