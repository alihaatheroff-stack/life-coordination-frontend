export const SLOT_FONT_SIZE_KEY = "lifecoordination.planner.slotFontSize";
export const MIN_SLOT_FONT = 14;
export const MAX_SLOT_FONT = 24;
export const DEFAULT_SLOT_FONT = 18;
export const SLOT_FONT_OPTIONS = ["14", "16", "18", "20", "22", "24"] as const;

export function loadSlotFontSize(): number {
  try {
    const saved = localStorage.getItem(SLOT_FONT_SIZE_KEY);
    if (saved) {
      const n = Number(saved);
      if (n >= MIN_SLOT_FONT && n <= MAX_SLOT_FONT) return n;
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_SLOT_FONT;
}

export function SlotFontSizeToggle({
  value,
  onChange,
  compact = false,
}: {
  value: number;
  onChange: (next: number) => void;
  compact?: boolean;
}) {
  const btnClass = compact
    ? "inline-flex h-6 w-6 items-center justify-center rounded text-[10px] font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
    : "inline-flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40";

  return (
    <div
      className="inline-flex shrink-0 items-center rounded-lg border border-border/60 bg-white p-0.5"
      title="Text size"
      data-no-slot-activate
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-label="Smaller text"
        disabled={value <= MIN_SLOT_FONT}
        onClick={() => onChange(Math.max(MIN_SLOT_FONT, value - 2))}
        className={btnClass}
      >
        A−
      </button>
      <span
        className={
          compact
            ? "min-w-[1.75rem] select-none text-center text-[10px] font-medium tabular-nums"
            : "min-w-[2rem] select-none text-center text-xs font-medium tabular-nums text-foreground"
        }
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Larger text"
        disabled={value >= MAX_SLOT_FONT}
        onClick={() => onChange(Math.min(MAX_SLOT_FONT, value + 2))}
        className={btnClass}
      >
        A+
      </button>
    </div>
  );
}
