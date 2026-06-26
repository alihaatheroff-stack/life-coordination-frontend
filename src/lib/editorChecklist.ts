import type { ChecklistStyle } from "@/lib/plannerChecklist";

const BLOCK_TAGS = new Set(["P", "DIV", "LI", "H1", "H2", "H3", "H4", "H5", "H6"]);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildChecklistItemHtml(style: ChecklistStyle, text = ""): string {
  const label = escapeHtml(text || " ");
  return `<div class="checklist-item" data-checklist-style="${style}" contenteditable="false"><input type="checkbox" class="checklist-checkbox" /><span class="checklist-text" contenteditable="true">${label}</span></div>`;
}

function findBlockAncestor(node: Node | null, editor: HTMLElement): HTMLElement | null {
  let current: Node | null = node;
  while (current && current !== editor) {
    if (current instanceof HTMLElement && BLOCK_TAGS.has(current.tagName)) {
      return current;
    }
    current = current.parentNode;
  }
  return null;
}

function focusChecklistText(checklistEl: Element) {
  const span = checklistEl.querySelector(".checklist-text");
  if (!span) return;
  const selection = window.getSelection();
  if (!selection) return;
  const range = document.createRange();
  range.selectNodeContents(span);
  range.collapse(false);
  selection.removeAllRanges();
  selection.addRange(range);
}

export function insertChecklistAtSelection(editor: HTMLElement, style: ChecklistStyle): void {
  editor.focus();
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) {
    document.execCommand("insertHTML", false, buildChecklistItemHtml(style));
    return;
  }

  const range = selection.getRangeAt(0);
  const block = findBlockAncestor(range.startContainer, editor);

  if (block && !block.classList.contains("checklist-item")) {
    const text = block.textContent?.trim() ?? "";
    const checklistHtml = buildChecklistItemHtml(style, text);
    const temp = document.createElement("div");
    temp.innerHTML = checklistHtml;
    const checklistEl = temp.firstElementChild;
    if (checklistEl) {
      block.replaceWith(checklistEl);
      focusChecklistText(checklistEl);
      return;
    }
  }

  document.execCommand("insertHTML", false, buildChecklistItemHtml(style));
}

export function wireChecklistEditor(editor: HTMLElement): () => void {
  const handleMouseDown = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.type !== "checkbox" || !target.classList.contains("checklist-checkbox")) return;
    event.preventDefault();
    target.checked = !target.checked;
  };

  editor.addEventListener("mousedown", handleMouseDown);
  return () => editor.removeEventListener("mousedown", handleMouseDown);
}
