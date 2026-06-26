export type AmPm = "am" | "pm";

export type AlarmTimeParts = {
  hour12: number;
  minute: number;
  period: AmPm;
};

const HOUR_OPTIONS = Array.from({ length: 12 }, (_, i) => (i === 0 ? 12 : i));
const MINUTE_OPTIONS = Array.from({ length: 60 }, (_, i) => i);
const PERIOD_OPTIONS: AmPm[] = ["am", "pm"];

export function parseAlarmTime(value: string): AlarmTimeParts {
  const [hourRaw = "8", minuteRaw = "0"] = value.split(":");
  const hour24 = Number(hourRaw);
  const minute = Number(minuteRaw);
  const period: AmPm = hour24 >= 12 ? "pm" : "am";
  const hour12 = hour24 % 12 || 12;
  return {
    hour12: Number.isFinite(hour12) ? hour12 : 12,
    minute: Number.isFinite(minute) ? minute : 0,
    period,
  };
}

export function formatAlarmTime(parts: AlarmTimeParts): string {
  let hour24 = parts.hour12 % 12;
  if (parts.period === "pm") hour24 += 12;
  if (parts.period === "am" && parts.hour12 === 12) hour24 = 0;
  return `${String(hour24).padStart(2, "0")}:${String(parts.minute).padStart(2, "0")}`;
}

export function formatAlarmTimeLabel(value: string): string {
  const { hour12, minute, period } = parseAlarmTime(value);
  return `${String(hour12).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${period}`;
}

export { HOUR_OPTIONS, MINUTE_OPTIONS, PERIOD_OPTIONS };
