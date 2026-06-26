export type ChecklistStyle = "strike" | "plain";

const CHECKLIST_LINE_RE = /^\[([ x])\] (.*)$/;

export function isChecklistLine(line: string): boolean {
  return CHECKLIST_LINE_RE.test(line);
}

export function parseChecklistLine(line: string): { checked: boolean; text: string } | null {
  const match = line.match(CHECKLIST_LINE_RE);
  if (!match) return null;
  return { checked: match[1] === "x", text: match[2] };
}

export function formatChecklistLine(checked: boolean, text: string): string {
  return `${checked ? "[x]" : "[ ]"} ${text}`;
}

export function removeChecklistLine(line: string): string {
  const parsed = parseChecklistLine(line);
  return parsed ? parsed.text : line;
}

export function hasChecklistLines(text: string): boolean {
  return text.split("\n").some(isChecklistLine);
}

export function getLineAtCursor(
  text: string,
  cursorPos: number
): { lineIndex: number; lineStart: number; lineEnd: number; line: string } {
  const before = text.slice(0, cursorPos);
  const lineStart = before.lastIndexOf("\n") + 1;
  const nextNewline = text.indexOf("\n", cursorPos);
  const lineEnd = nextNewline === -1 ? text.length : nextNewline;
  return {
    lineIndex: before.split("\n").length - 1,
    lineStart,
    lineEnd,
    line: text.slice(lineStart, lineEnd),
  };
}

function lineStartPos(lines: string[], lineIndex: number): number {
  if (lineIndex <= 0) return 0;
  return lines.slice(0, lineIndex).join("\n").length + 1;
}

function lineEndPos(lines: string[], lineIndex: number): number {
  return lineStartPos(lines, lineIndex) + lines[lineIndex].length;
}

export function getLineRangeFromSelection(
  text: string,
  selStart: number,
  selEnd: number
): { firstLineIndex: number; lastLineIndex: number } {
  const endProbe = selEnd > selStart ? selEnd - 1 : selStart;
  const firstLineIndex = getLineAtCursor(text, selStart).lineIndex;
  const lastLineIndex = getLineAtCursor(text, endProbe).lineIndex;
  return {
    firstLineIndex: Math.min(firstLineIndex, lastLineIndex),
    lastLineIndex: Math.max(firstLineIndex, lastLineIndex),
  };
}

export function applyChecklistFormat(
  text: string,
  cursorPos: number,
  selectionEnd?: number
): { text: string; cursorPos: number; selectionEnd?: number } {
  const selStart = Math.min(cursorPos, selectionEnd ?? cursorPos);
  const selEnd = Math.max(cursorPos, selectionEnd ?? cursorPos);
  const lines = text.split("\n");
  const { firstLineIndex, lastLineIndex } = getLineRangeFromSelection(text, selStart, selEnd);
  const selectedLines = lines.slice(firstLineIndex, lastLineIndex + 1);
  const allChecklist =
    selectedLines.length > 0 && selectedLines.every((line) => isChecklistLine(line));

  const nextLines = lines.map((line, index) => {
    if (index < firstLineIndex || index > lastLineIndex) return line;
    if (allChecklist) return removeChecklistLine(line);
    if (isChecklistLine(line)) return line;
    return formatChecklistLine(false, line);
  });

  const nextText = nextLines.join("\n");
  const newStart = lineStartPos(nextLines, firstLineIndex);
  const newEnd = lineEndPos(nextLines, lastLineIndex);

  return {
    text: nextText,
    cursorPos: newStart,
    selectionEnd: newEnd !== newStart ? newEnd : undefined,
  };
}

export function toggleChecklistLine(text: string, lineIndex: number): string {
  const lines = text.split("\n");
  const line = lines[lineIndex];
  if (!line || !isChecklistLine(line)) return text;
  const parsed = parseChecklistLine(line)!;
  lines[lineIndex] = formatChecklistLine(!parsed.checked, parsed.text);
  return lines.join("\n");
}

export function updateChecklistLineText(
  text: string,
  lineIndex: number,
  newText: string
): string {
  const lines = text.split("\n");
  const line = lines[lineIndex];
  if (!line || !isChecklistLine(line)) return text;
  const parsed = parseChecklistLine(line)!;
  lines[lineIndex] = formatChecklistLine(parsed.checked, newText);
  return lines.join("\n");
}

export function updateLineText(text: string, lineIndex: number, newText: string): string {
  const lines = text.split("\n");
  lines[lineIndex] = newText;
  return lines.join("\n");
}

export function insertLineAfter(text: string, lineIndex: number, line: string): string {
  const lines = text.split("\n");
  lines.splice(lineIndex + 1, 0, line);
  return lines.join("\n");
}

export function splitDisplayLines(text: string): string[] {
  if (!text) return [""];
  return text.split("\n");
}
