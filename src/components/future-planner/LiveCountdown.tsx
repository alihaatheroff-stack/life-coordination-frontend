import { useEffect, useReducer, type CSSProperties } from "react";
import { formatCountdownTo, parseCapturedAt } from "@/lib/preciseCountdown";
import { subscribeCountdownTick } from "@/lib/countdownTicker";

function toTargetMs(target: Date | string) {
  return typeof target === "string" ? parseCapturedAt(target).getTime() : target.getTime();
}

export function useLiveCountdown(target: Date | string) {
  const targetMs = toTargetMs(target);
  const [, tick] = useReducer((count: number) => count + 1, 0);

  useEffect(() => subscribeCountdownTick(tick), []);

  return formatCountdownTo(new Date(targetMs));
}

interface LiveCountdownProps {
  target: Date | string;
  className?: string;
  style?: CSSProperties;
}

export function LiveCountdown({ target, className, style }: LiveCountdownProps) {
  const label = useLiveCountdown(target);
  return (
    <span className={className} style={style} aria-live="polite">
      {label}
    </span>
  );
}
