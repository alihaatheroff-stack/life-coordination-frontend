import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/** Standard CSS pixels per inch for typography and page layout */
export const DOC_TYPOGRAPHY_PX_PER_INCH = 96;
/** Fallback pixels per inch before layout measurement */
export const DOC_RULER_PX_PER_INCH = DOC_TYPOGRAPHY_PX_PER_INCH;
export const DOC_PAGE_MIN_HEIGHT_INCHES = 11;
/** Horizontal ruler inch marks shown edge-to-edge (reference: 1–8) */
export const DOC_RULER_VISIBLE_INCHES = 8;
export const RULER_THICKNESS = 20;

type DocumentRulerContextValue = {
  pxPerInch: number;
  contentWidth: number;
};

const DocumentRulerContext = createContext<DocumentRulerContextValue>({
  pxPerInch: DOC_RULER_PX_PER_INCH,
  contentWidth: DOC_RULER_VISIBLE_INCHES * DOC_RULER_PX_PER_INCH,
});

export function useDocumentRuler() {
  return useContext(DocumentRulerContext);
}

const RULER_TICK = "#9aa0a6";
const RULER_TEXT = "#5f6368";

type TickMark = {
  pos: number;
  size: number;
  label?: number;
};

function buildTicks(lengthInches: number, pxPerInch: number): TickMark[] {
  const ticks: TickMark[] = [];
  const quarters = lengthInches * 4;

  for (let q = 0; q <= quarters; q++) {
    const pos = (q / 4) * pxPerInch;
    const isInch = q % 4 === 0;
    const isHalf = q % 4 === 2;
    ticks.push({
      pos,
      size: isInch ? 11 : isHalf ? 8 : 5,
      label: isInch && q > 0 ? q / 4 : undefined,
    });
  }

  return ticks;
}

function DocumentRulerCorner({ className }: { className?: string }) {
  return (
    <div
      className={cn("shrink-0 border-[#dadce0] bg-[#f1f3f4]", className)}
      style={{ width: RULER_THICKNESS, height: RULER_THICKNESS }}
      aria-hidden
    />
  );
}

function DocumentRulerHorizontal({
  widthPx,
  pxPerInch,
  rulerInches,
}: {
  widthPx: number;
  pxPerInch: number;
  rulerInches: number;
}) {
  const ticks = buildTicks(rulerInches, pxPerInch);

  return (
    <div
      className="relative min-w-0 flex-1 overflow-hidden border-b border-[#dadce0] bg-[#f1f3f4]"
      style={{ height: RULER_THICKNESS }}
      aria-hidden
    >
      <svg width={widthPx} height={RULER_THICKNESS} className="block w-full">
        {ticks.map((tick, i) => (
          <g key={i}>
            <line
              x1={tick.pos}
              y1={RULER_THICKNESS}
              x2={tick.pos}
              y2={RULER_THICKNESS - tick.size}
              stroke={RULER_TICK}
              strokeWidth={1}
            />
            {tick.label != null && (
              <text
                x={tick.pos}
                y={10}
                textAnchor="middle"
                fill={RULER_TEXT}
                fontSize={9}
                fontFamily="Arial, sans-serif"
              >
                {tick.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

function DocumentRulerVertical({
  heightPx,
  side,
  pxPerInch,
}: {
  heightPx: number;
  side: "left" | "right";
  pxPerInch: number;
}) {
  const inches = Math.max(1, Math.ceil(heightPx / pxPerInch));
  const ticks = buildTicks(inches, pxPerInch);
  const isLeft = side === "left";

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden bg-[#f1f3f4]",
        isLeft ? "border-r border-[#dadce0]" : "border-l border-[#dadce0]"
      )}
      style={{ width: RULER_THICKNESS, height: heightPx }}
      aria-hidden
    >
      <svg width={RULER_THICKNESS} height={heightPx} className="block">
        {ticks.map((tick, i) => (
          <g key={i}>
            <line
              x1={isLeft ? RULER_THICKNESS - tick.size : 0}
              y1={tick.pos}
              x2={isLeft ? RULER_THICKNESS : tick.size}
              y2={tick.pos}
              stroke={RULER_TICK}
              strokeWidth={1}
            />
            {tick.label != null && (
              <text
                x={RULER_THICKNESS / 2}
                y={tick.pos + 3}
                textAnchor="middle"
                fill={RULER_TEXT}
                fontSize={9}
                fontFamily="Arial, sans-serif"
              >
                {tick.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function DocumentPageFrame({
  children,
  minHeightInches = DOC_PAGE_MIN_HEIGHT_INCHES,
  rulerInches = DOC_RULER_VISIBLE_INCHES,
}: {
  children: ReactNode;
  minHeightInches?: number;
  rulerInches?: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [contentWidth, setContentWidth] = useState(rulerInches * DOC_RULER_PX_PER_INCH);
  const [visibleHeight, setVisibleHeight] = useState(minHeightInches * DOC_RULER_PX_PER_INCH);

  const pxPerInch = contentWidth / rulerInches;
  const minPageHeightPx = minHeightInches * DOC_TYPOGRAPHY_PX_PER_INCH;

  useEffect(() => {
    const row = rowRef.current;
    const body = bodyRef.current;
    if (!row || !body) return;

    const update = () => {
      const width = body.clientWidth || rulerInches * DOC_TYPOGRAPHY_PX_PER_INCH;
      setContentWidth(width);
      setVisibleHeight(Math.max(row.clientHeight, minPageHeightPx));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    observer.observe(body);
    return () => observer.disconnect();
  }, [minHeightInches, rulerInches]);

  return (
    <DocumentRulerContext.Provider value={{ pxPerInch, contentWidth }}>
      <div className="flex h-full min-h-0 w-full flex-1 flex-col">
        <div className="flex w-full shrink-0">
          <DocumentRulerCorner className="border-b border-r" />
          <DocumentRulerHorizontal
            widthPx={contentWidth}
            pxPerInch={pxPerInch}
            rulerInches={rulerInches}
          />
          <DocumentRulerCorner className="border-b border-l" />
        </div>

        <div ref={rowRef} className="flex min-h-0 w-full flex-1">
          <DocumentRulerVertical
            heightPx={visibleHeight}
            side="left"
            pxPerInch={DOC_TYPOGRAPHY_PX_PER_INCH}
          />
          <div
            ref={bodyRef}
            className="min-h-0 min-w-0 flex-1 overflow-y-auto bg-white"
            style={{ minHeight: minPageHeightPx }}
          >
            {children}
          </div>
          <DocumentRulerVertical
            heightPx={visibleHeight}
            side="right"
            pxPerInch={DOC_TYPOGRAPHY_PX_PER_INCH}
          />
        </div>
      </div>
    </DocumentRulerContext.Provider>
  );
}
