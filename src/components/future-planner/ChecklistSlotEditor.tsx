import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { SlotTextExpandWrapper } from "@/components/future-planner/SlotTextExpandWrapper";
import {
  type ChecklistStyle,
  formatChecklistLine,
  isChecklistLine,
  parseChecklistLine,
  splitDisplayLines,
  toggleChecklistLine,
  updateChecklistLineText,
  updateLineText,
  insertLineAfter,
} from "@/lib/plannerChecklist";

interface ChecklistSlotEditorProps {
  value: string;
  checklistStyle: ChecklistStyle;
  fontSizePx: number;
  lineHeight: number;
  placeholder?: string;
  isFocused: boolean;
  onChange: (value: string, cursorPos: number, selectionEnd?: number) => void;
  onFocusLine: (lineIndex: number, cursorPos: number, selectionEnd?: number) => void;
  inputRef?: (el: HTMLInputElement | null, lineIndex: number) => void;
}

export function ChecklistSlotEditor({
  value,
  checklistStyle,
  fontSizePx,
  lineHeight,
  placeholder,
  isFocused,
  onChange,
  onFocusLine,
  inputRef,
}: ChecklistSlotEditorProps) {
  const lines = splitDisplayLines(value);
  const lineRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const focusLine = (index: number, pos: number) => {
    requestAnimationFrame(() => {
      const el = lineRefs.current[index];
      if (!el) return;
      el.focus();
      el.setSelectionRange(pos, pos);
    });
  };

  const cursorPosForLine = (lineIndex: number, offsetInLine: number) => {
    const before = lines.slice(0, lineIndex).join("\n");
    return (before.length > 0 ? before.length + 1 : 0) + offsetInLine;
  };

  const selectionForInput = (lineIndex: number, el: HTMLInputElement) => {
    const start = cursorPosForLine(lineIndex, el.selectionStart ?? 0);
    const end = cursorPosForLine(lineIndex, el.selectionEnd ?? el.selectionStart ?? 0);
    return { start, end: end !== start ? end : undefined };
  };

  const handleLineChange = (lineIndex: number, nextLineText: string) => {
    const line = lines[lineIndex];
    const nextValue = isChecklistLine(line)
      ? updateChecklistLineText(value, lineIndex, nextLineText)
      : updateLineText(value, lineIndex, nextLineText);
    onChange(nextValue, cursorPosForLine(lineIndex, nextLineText.length));
  };

  const handleToggle = (lineIndex: number) => {
    const nextValue = toggleChecklistLine(value, lineIndex);
    const line = splitDisplayLines(nextValue)[lineIndex];
    const parsed = parseChecklistLine(line);
    const offset = parsed ? parsed.text.length : line.length;
    onChange(nextValue, cursorPosForLine(lineIndex, offset));
  };

  const handleKeyDown = (lineIndex: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const line = lines[lineIndex];
    const nextLine = isChecklistLine(line) ? formatChecklistLine(false, "") : "";
    const nextValue = insertLineAfter(value, lineIndex, nextLine);
    onChange(nextValue, cursorPosForLine(lineIndex + 1, 0));
    focusLine(lineIndex + 1, 0);
  };

  const inputClass =
    "w-full min-w-0 border-none bg-transparent p-0 outline-none placeholder:text-muted-foreground/40 focus:ring-0";

  return (
    <SlotTextExpandWrapper fontSizePx={fontSizePx}>
      <div className="space-y-0">
        {lines.map((line, lineIndex) => {
          const parsed = parseChecklistLine(line);
          const showPlaceholder = lineIndex === 0 && !value && placeholder;

          if (parsed) {
            return (
              <div
                key={lineIndex}
                className="flex w-full items-center gap-1.5"
                style={{ minHeight: lineHeight, fontSize: fontSizePx, lineHeight: `${lineHeight}px` }}
              >
                <input
                  type="checkbox"
                  checked={parsed.checked}
                  onChange={() => handleToggle(lineIndex)}
                  onFocus={() => onFocusLine(lineIndex, 3)}
                  className="h-3.5 w-3.5 shrink-0 cursor-pointer rounded accent-[#3F3697]"
                />
                <input
                  ref={(el) => {
                    lineRefs.current[lineIndex] = el;
                    inputRef?.(el, lineIndex);
                  }}
                  type="text"
                  value={parsed.text}
                  data-content-offset={String(cursorPosForLine(lineIndex, 4))}
                  placeholder={showPlaceholder ? placeholder : undefined}
                  onChange={(e) => handleLineChange(lineIndex, e.target.value)}
                  onFocus={(e) => {
                    const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                    onFocusLine(lineIndex, start, end);
                  }}
                  onClick={(e) => {
                    const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                    onFocusLine(lineIndex, start, end);
                  }}
                  onKeyUp={(e) => {
                    const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                    onFocusLine(lineIndex, start, end);
                  }}
                  onMouseUp={(e) => {
                    const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                    onFocusLine(lineIndex, start, end);
                  }}
                  onSelect={(e) => {
                    const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                    onFocusLine(lineIndex, start, end);
                  }}
                  onKeyDown={(e) => handleKeyDown(lineIndex, e)}
                  className={cn(
                    inputClass,
                    parsed.checked && checklistStyle === "strike" && "text-muted-foreground line-through"
                  )}
                />
              </div>
            );
          }

          return (
            <input
              key={lineIndex}
              ref={(el) => {
                lineRefs.current[lineIndex] = el;
                inputRef?.(el, lineIndex);
              }}
              type="text"
              value={line}
              data-content-offset={String(cursorPosForLine(lineIndex, 0))}
              placeholder={showPlaceholder ? placeholder : undefined}
              onChange={(e) => handleLineChange(lineIndex, e.target.value)}
              onFocus={(e) => {
                const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                onFocusLine(lineIndex, start, end);
              }}
              onClick={(e) => {
                const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                onFocusLine(lineIndex, start, end);
              }}
              onKeyUp={(e) => {
                const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                onFocusLine(lineIndex, start, end);
              }}
              onMouseUp={(e) => {
                const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                onFocusLine(lineIndex, start, end);
              }}
              onSelect={(e) => {
                const { start, end } = selectionForInput(lineIndex, e.currentTarget);
                onFocusLine(lineIndex, start, end);
              }}
              onKeyDown={(e) => handleKeyDown(lineIndex, e)}
              className={cn(inputClass, isFocused && lineIndex === 0 && "rounded-sm")}
              style={{ minHeight: lineHeight, fontSize: fontSizePx, lineHeight: `${lineHeight}px` }}
            />
          );
        })}
      </div>
    </SlotTextExpandWrapper>
  );
}
