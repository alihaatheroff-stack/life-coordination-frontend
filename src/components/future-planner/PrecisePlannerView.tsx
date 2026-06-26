import { useMemo } from "react";
import { getDaysInMonth } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PreciseMomentData } from "@/components/future-planner/PreciseMomentDialog";
import { LiveCountdown } from "@/components/future-planner/LiveCountdown";
import { cn } from "@/lib/utils";

const ACCENT = "#3F3697";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function buildMoment(parts: {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}) {
  return new Date(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
}

function parseMoment(date: Date) {
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    hour: date.getHours(),
    minute: date.getMinutes(),
    second: date.getSeconds(),
  };
}

function formatPickedMoment(parts: ReturnType<typeof parseMoment>) {
  return `${parts.year}-${pad2(parts.month)}-${pad2(parts.day)} ${pad2(parts.hour)}:${pad2(parts.minute)}:${pad2(parts.second)}`;
}

function MomentPreview({ moment }: { moment: PreciseMomentData }) {
  return (
    <article className="rounded-xl border border-border/60 bg-background px-6 py-5 text-justify">
      <div className="space-y-2 border-b border-border/40 pb-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="text-sm font-bold tabular-nums" style={{ color: ACCENT }}>
            {moment.capturedAt}
          </p>
          <LiveCountdown
            key={moment.capturedAt}
            target={moment.capturedAt}
            className="shrink-0 text-sm font-bold tabular-nums"
            style={{ color: ACCENT }}
          />
        </div>
        {moment.title ? (
          <p className="text-sm font-bold uppercase leading-relaxed text-foreground">
            {moment.title}
          </p>
        ) : null}
      </div>
      {moment.whatsGoingToHappen ? (
        <p className="mt-2 text-sm uppercase leading-relaxed text-foreground">
          What: {moment.whatsGoingToHappen}
        </p>
      ) : null}
      {moment.where ? (
        <p className="mt-2 text-sm uppercase leading-relaxed text-foreground">
          Where: {moment.where}
        </p>
      ) : null}
      {moment.who ? (
        <p className="mt-2 text-sm uppercase leading-relaxed text-foreground">
          Who: {moment.who}
        </p>
      ) : null}
      {moment.notes ? (
        <p className="mt-2 text-sm uppercase leading-relaxed text-foreground">{moment.notes}</p>
      ) : null}
    </article>
  );
}

interface PrecisePlannerViewProps {
  pickedMoment: Date;
  onPickedMomentChange: (date: Date) => void;
  savedMoments: PreciseMomentData[];
  onAddDetails: () => void;
}

export function PrecisePlannerView({
  pickedMoment,
  onPickedMomentChange,
  savedMoments,
  onAddDetails,
}: PrecisePlannerViewProps) {
  const parts = useMemo(() => parseMoment(pickedMoment), [pickedMoment]);
  const daysInMonth = getDaysInMonth(new Date(parts.year, parts.month - 1));
  const pickedLabel = formatPickedMoment(parts);

  const years = useMemo(() => {
    const current = new Date().getFullYear();
    return Array.from({ length: 101 }, (_, i) => current - 50 + i);
  }, []);

  const updatePart = (patch: Partial<typeof parts>) => {
    const next = { ...parts, ...patch };
    const maxDay = getDaysInMonth(new Date(next.year, next.month - 1));
    if (next.day > maxDay) next.day = maxDay;
    onPickedMomentChange(buildMoment(next));
  };

  const pickerFields = [
    {
      label: "Year",
      value: String(parts.year),
      options: years.map((y) => ({ value: String(y), label: String(y) })),
      onChange: (v: string) => updatePart({ year: Number(v) }),
    },
    {
      label: "Month",
      value: String(parts.month),
      options: MONTHS.map((name, i) => ({ value: String(i + 1), label: name })),
      onChange: (v: string) => updatePart({ month: Number(v) }),
    },
    {
      label: "Day",
      value: String(parts.day),
      options: Array.from({ length: daysInMonth }, (_, i) => ({
        value: String(i + 1),
        label: pad2(i + 1),
      })),
      onChange: (v: string) => updatePart({ day: Number(v) }),
    },
    {
      label: "Hour",
      value: String(parts.hour),
      options: Array.from({ length: 24 }, (_, i) => ({
        value: String(i),
        label: pad2(i),
      })),
      onChange: (v: string) => updatePart({ hour: Number(v) }),
    },
    {
      label: "Minute",
      value: String(parts.minute),
      options: Array.from({ length: 60 }, (_, i) => ({
        value: String(i),
        label: pad2(i),
      })),
      onChange: (v: string) => updatePart({ minute: Number(v) }),
    },
    {
      label: "Second",
      value: String(parts.second),
      options: Array.from({ length: 60 }, (_, i) => ({
        value: String(i),
        label: pad2(i),
      })),
      onChange: (v: string) => updatePart({ second: Number(v) }),
    },
  ] as const;

  return (
    <div className="w-full space-y-4">
      <h2 className="text-sm font-semibold">Precise Date</h2>

      <div className="overflow-hidden rounded-xl border border-border/60 bg-white">
        <div className="p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Pick the precise moment — don&apos;t skip a beat
          </p>

          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {pickerFields.map((field) => (
                <div key={field.label} className="space-y-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {field.label}
                  </span>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="h-10 rounded-lg border-border/70 bg-background text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
            <div className="shrink-0 space-y-1 text-right lg:pb-2">
              <p className="text-sm font-medium tabular-nums text-foreground">{pickedLabel}</p>
              <LiveCountdown
                key={pickedLabel}
                target={pickedLabel}
                className="block text-sm font-bold tabular-nums"
                style={{ color: ACCENT }}
              />
            </div>
          </div>

          <Button
            type="button"
            onClick={onAddDetails}
            className="mt-5 h-11 w-full rounded-lg text-sm font-semibold text-white hover:opacity-90"
            style={{ backgroundColor: ACCENT }}
          >
            Add details for this precise moment
          </Button>
        </div>

        <div className="border-t border-border/60" />

        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-xs text-muted-foreground">
            Saved moments appear here and in your Future Planner ({savedMoments.length}).
          </p>
          {savedMoments.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/70 bg-muted/10 px-6 py-8 text-center text-sm text-muted-foreground">
              No saved moments yet. Pick a time and add details above.
            </div>
          ) : (
            <div className={cn("space-y-4")}>
              {savedMoments.map((moment) => (
                <MomentPreview key={moment.capturedAt} moment={moment} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
