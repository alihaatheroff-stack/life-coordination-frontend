import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";

export const MIN_VISIBLE_LINES = 1;
export const MAX_COLLAPSED_LINES = 2;
/** @deprecated Use MAX_COLLAPSED_LINES */
export const VISIBLE_TEXT_LINES = MAX_COLLAPSED_LINES;
const RULED_LINE_COLOR = "#E5E5E5";

export function slotTextMetrics(fontSizePx: number) {
  const lineHeight = Math.round(fontSizePx * 1.5);
  const visibleHeight = lineHeight * MAX_COLLAPSED_LINES;
  return { lineHeight, visibleHeight };
}

export function ruledPaperLayerStyle(lineHeight: number): CSSProperties {
  return {
    backgroundImage: `linear-gradient(to bottom, transparent ${lineHeight - 1}px, ${RULED_LINE_COLOR} ${lineHeight - 1}px, ${RULED_LINE_COLOR} ${lineHeight}px)`,
    backgroundSize: `100% ${lineHeight}px`,
    backgroundRepeat: "repeat-y",
  };
}

function countContentLines(scrollHeight: number, lineHeight: number): number {
  return Math.max(MIN_VISIBLE_LINES, Math.ceil(scrollHeight / lineHeight - 0.01));
}

type VisualLine = { top: number; bottom: number };

function collectLayoutRects(root: HTMLElement): DOMRect[] {
  const rects: DOMRect[] = [];

  const visit = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent;
      if (!text || !/\S/.test(text)) return;
      const range = document.createRange();
      range.selectNodeContents(node);
      rects.push(...Array.from(range.getClientRects()));
      return;
    }

    if (!(node instanceof Element)) return;

    if (node.tagName === "BR") {
      rects.push(node.getBoundingClientRect());
      return;
    }

    if (node instanceof HTMLTextAreaElement || node instanceof HTMLInputElement) {
      rects.push(node.getBoundingClientRect());
      return;
    }

    if (node instanceof HTMLElement && (node.dataset.segmentId || node.dataset.segmentType)) {
      rects.push(node.getBoundingClientRect());
      return;
    }

    for (const child of node.childNodes) {
      visit(child);
    }
  };

  for (const child of root.childNodes) {
    visit(child);
  }

  if (rects.length === 0) {
    const rootRect = root.getBoundingClientRect();
    if (rootRect.height > 0) rects.push(rootRect);
  }

  return rects.filter((rect) => rect.width > 0 || rect.height > 0);
}

function measureVisualLines(element: HTMLElement): VisualLine[] {
  const rootTop = element.getBoundingClientRect().top;
  const lineTolerance = 4;
  const visualLines: { top: number; bottom: number }[] = [];

  for (const rect of collectLayoutRects(element)) {
    if (rect.height < 0.5) continue;

    let matched = false;
    for (const line of visualLines) {
      if (Math.abs(line.top - rect.top) <= lineTolerance) {
        line.bottom = Math.max(line.bottom, rect.bottom);
        matched = true;
        break;
      }
    }

    if (!matched) {
      visualLines.push({ top: rect.top, bottom: rect.bottom });
    }
  }

  visualLines.sort((a, b) => a.top - b.top);

  return visualLines.map((line) => ({
    top: line.top - rootTop,
    bottom: line.bottom - rootTop,
  }));
}

function getCollapsedClipHeight(
  element: HTMLElement,
  visibleLines: number,
  fallbackLineHeight: number
): number {
  const visualLines = measureVisualLines(element);
  if (visualLines.length > 0) {
    const clipLine = visualLines[Math.min(visibleLines, visualLines.length) - 1];
    return Math.max(fallbackLineHeight, Math.ceil(clipLine.bottom + 2));
  }

  return Math.max(fallbackLineHeight, visibleLines * fallbackLineHeight);
}

function countVisualContentLines(element: HTMLElement, fallbackLineHeight: number): number {
  const visualLines = measureVisualLines(element);
  if (visualLines.length > 0) return visualLines.length;
  return countContentLines(element.scrollHeight, fallbackLineHeight);
}

interface SlotTextExpandWrapperProps {
  fontSizePx: number;
  children: ReactNode;
  /** When set, line count is measured on this element instead of the clip container child. */
  measureRef?: RefObject<HTMLElement | null>;
  className?: string;
  clipClassName?: string;
}

export function SlotTextExpandWrapper({
  fontSizePx,
  children,
  measureRef,
  className,
  clipClassName,
}: SlotTextExpandWrapperProps) {
  const clipRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const [collapsedLines, setCollapsedLines] = useState(MIN_VISIBLE_LINES);
  const [collapsedHeight, setCollapsedHeight] = useState(() => slotTextMetrics(fontSizePx).lineHeight);
  const { lineHeight } = slotTextMetrics(fontSizePx);

  const getContentElement = useCallback((): HTMLElement | null => {
    if (measureRef?.current) return measureRef.current;
    const clip = clipRef.current;
    if (!clip) return null;
    return (clip.firstElementChild as HTMLElement | null) ?? clip;
  }, [measureRef]);

  const measure = useCallback(() => {
    const contentEl = getContentElement();
    if (!contentEl) return;

    const contentLines = countVisualContentLines(contentEl, lineHeight);
    setCanExpand(contentLines > MAX_COLLAPSED_LINES);
    if (!expanded) {
      const linesToShow = Math.min(MAX_COLLAPSED_LINES, contentLines);
      setCollapsedLines(linesToShow);
      setCollapsedHeight(getCollapsedClipHeight(contentEl, linesToShow, lineHeight));
    }
  }, [getContentElement, lineHeight, expanded]);

  useEffect(() => {
    measure();
    const clip = clipRef.current;
    const measureEl = measureRef?.current;
    const moTarget = measureEl ?? clip;
    if (!clip && !measureEl) return;

    const ro = new ResizeObserver(() => measure());
    if (clip) ro.observe(clip);
    if (measureEl && measureEl !== clip) ro.observe(measureEl);

    const mo = moTarget
      ? new MutationObserver(() => measure())
      : null;
    if (mo && moTarget) {
      mo.observe(moTarget, { childList: true, subtree: true, characterData: true });
    }

    return () => {
      ro.disconnect();
      mo?.disconnect();
    };
  }, [measure, measureRef]);

  useEffect(() => {
    if (!canExpand && expanded) setExpanded(false);
  }, [canExpand, expanded]);

  useEffect(() => {
    requestAnimationFrame(measure);
  }, [expanded, measure]);

  return (
    <div className={cn("w-full min-w-0", className)}>
      <div
        ref={clipRef}
        className={cn(
          "w-full min-w-0 max-w-full overflow-hidden",
          "[overflow-wrap:anywhere] [word-break:break-word]",
          clipClassName
        )}
        style={{
          maxHeight: expanded ? undefined : collapsedHeight,
          minHeight: expanded ? lineHeight : Math.min(lineHeight * collapsedLines, collapsedHeight),
          ...ruledPaperLayerStyle(lineHeight),
        }}
      >
        {children}
      </div>
      {canExpand ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
          className="mt-0.5 block w-full text-left text-[11px] font-medium text-[#3F3697]/70 hover:text-[#3F3697]"
        >
          {expanded ? "Close" : "Expand"}
        </button>
      ) : null}
    </div>
  );
}
