function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function parseCapturedAt(value: string): Date {
  const [datePart, timePart] = value.split(" ");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute, second] = timePart.split(":").map(Number);
  return new Date(year, month - 1, day, hour, minute, second);
}

function breakdownMs(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function formatCountdownTo(target: Date, now = new Date()) {
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) {
    const { days, hours, minutes, seconds } = breakdownMs(Math.abs(diff));
    const time = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
    if (days > 0) return `${days}d ${time} ago`;
    return `${time} ago`;
  }

  const { days, hours, minutes, seconds } = breakdownMs(diff);
  const time = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
  if (days > 0) return `${days}d ${time} from now`;
  return `${time} from now`;
}
