import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  formatAlarmTime,
  formatAlarmTimeLabel,
  HOUR_OPTIONS,
  MINUTE_OPTIONS,
  parseAlarmTime,
  PERIOD_OPTIONS,
  type AlarmTimeParts,
} from "@/lib/alarmTime";

const ITEM_HEIGHT = 36;
const VISIBLE_ROWS = 5;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ROWS;
const EDGE_PADDING = ITEM_HEIGHT * Math.floor(VISIBLE_ROWS / 2);

type WheelColumnProps<T extends string | number> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  formatOption?: (value: T) => string;
};

function WheelColumn<T extends string | number>({
  options,
  value,
  onChange,
  formatOption = (v) => String(v).padStart(2, "0"),
}: WheelColumnProps<T>) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const isUserScrollRef = useRef(false);

  const scrollToValue = useCallback(
    (next: T, behavior: ScrollBehavior = "auto") => {
      const el = scrollerRef.current;
      if (!el) return;
      const index = options.indexOf(next);
      if (index < 0) return;
      el.scrollTo({ top: index * ITEM_HEIGHT, behavior });
    },
    [options]
  );

  useEffect(() => {
    if (isUserScrollRef.current) {
      isUserScrollRef.current = false;
      return;
    }
    scrollToValue(value);
  }, [value, scrollToValue]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const index = Math.round(el.scrollTop / ITEM_HEIGHT);
    const clamped = Math.max(0, Math.min(options.length - 1, index));
    const next = options[clamped];
    if (next !== value) {
      isUserScrollRef.current = true;
      onChange(next);
    }
  };

  return (
    <div className="relative w-12 shrink-0 overflow-hidden" style={{ height: PICKER_HEIGHT }}>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="h-full overflow-y-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden snap-y snap-mandatory"
        style={{ paddingTop: EDGE_PADDING, paddingBottom: EDGE_PADDING }}
      >
        {options.map((option) => {
          const selected = option === value;
          return (
            <button
              key={String(option)}
              type="button"
              onClick={() => {
                onChange(option);
                scrollToValue(option, "smooth");
              }}
              className={cn(
                "flex w-full shrink-0 snap-center items-center justify-center text-sm tabular-nums transition-colors",
                selected ? "font-semibold text-white" : "text-foreground/70 hover:text-foreground"
              )}
              style={{ height: ITEM_HEIGHT }}
            >
              {formatOption(option)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface AlarmTimePickerProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  onFocus?: () => void;
  className?: string;
  triggerClassName?: string;
}

export function AlarmTimePicker({
  value,
  onChange,
  disabled = false,
  onFocus,
  className,
  triggerClassName,
}: AlarmTimePickerProps) {
  const parts = parseAlarmTime(value);

  const updateParts = (patch: Partial<AlarmTimeParts>) => {
    onChange(formatAlarmTime({ ...parts, ...patch }));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          onFocus={onFocus}
          onClick={(e) => e.stopPropagation()}
          data-no-slot-activate
          className={cn(
            "inline-flex items-center justify-center rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-green-500/30",
            disabled
              ? "cursor-not-allowed text-muted-foreground"
              : "cursor-pointer hover:bg-green-100/70",
            triggerClassName ??
              "h-6 min-w-[5.25rem] px-1 text-[11px] font-medium tabular-nums text-green-900"
          )}
        >
          {formatAlarmTimeLabel(value)}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={6}
        className={cn("w-auto p-3", className)}
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <div className="relative flex items-center justify-center gap-1">
          <div
            className="pointer-events-none absolute inset-x-1 z-0 rounded-md bg-[#1a73e8]"
            style={{ top: EDGE_PADDING, height: ITEM_HEIGHT }}
          />
          <WheelColumn
            options={HOUR_OPTIONS}
            value={parts.hour12}
            onChange={(hour12) => updateParts({ hour12 })}
          />
          <WheelColumn
            options={MINUTE_OPTIONS}
            value={parts.minute}
            onChange={(minute) => updateParts({ minute })}
          />
          <WheelColumn
            options={PERIOD_OPTIONS}
            value={parts.period}
            onChange={(period) => updateParts({ period })}
            formatOption={(v) => v}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
