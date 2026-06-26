import { format } from "date-fns";
import {
  findSegment,
  getSlotTasks,
  locateSegment,
  type SlotTasksMap,
} from "@/lib/plannerSlotTasks";

export type PlannerAlarmTarget = {
  segmentId: string;
  slotId: string;
  time: string;
  context: string;
};

export function getAlarmContextText(slotTasks: SlotTasksMap, segmentId: string): string {
  const loc = locateSegment(slotTasks, segmentId);
  if (!loc) return "";

  const tasks = getSlotTasks(slotTasks, loc.slotId);
  const found = findSegment(tasks, segmentId);
  if (!found) return "";

  const parts: string[] = [];
  for (const segment of found.task.segments) {
    if (segment.type === "text") {
      const text = segment.content.replace(/\[[ x]\] /g, "").trim();
      if (text) parts.push(text);
    }
  }

  return parts.join(" ").slice(0, 320);
}

export function collectEnabledAlarms(slotTasks: SlotTasksMap): PlannerAlarmTarget[] {
  const alarms: PlannerAlarmTarget[] = [];
  for (const [slotId, tasks] of Object.entries(slotTasks)) {
    for (const task of tasks) {
      for (const segment of task.segments) {
        if (segment.type === "alarm" && segment.enabled !== false) {
          alarms.push({
            segmentId: segment.id,
            slotId,
            time: segment.time,
            context: getAlarmContextText(slotTasks, segment.id),
          });
        }
      }
    }
  }
  return alarms;
}

export function shouldFireAlarm(alarmTime: string, now: Date): boolean {
  const [hourRaw, minuteRaw] = alarmTime.split(":");
  const hour = Number(hourRaw);
  const minute = Number(minuteRaw);
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return false;
  return now.getHours() === hour && now.getMinutes() === minute;
}

export function formatAlarmToastLabel(time: string): string {
  const [hourRaw, minuteRaw] = time.split(":");
  const hour24 = Number(hourRaw);
  const minute = Number(minuteRaw);
  if (!Number.isFinite(hour24) || !Number.isFinite(minute)) return time;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}

export function playPlannerAlarmSound(): void {
  try {
    const ctx = new AudioContext();
    const start = ctx.currentTime;

    const beep = (at: number, frequency: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = frequency;
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.22, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.35);
      osc.start(at);
      osc.stop(at + 0.36);
    };

    beep(start, 880);
    beep(start + 0.45, 988);
    beep(start + 0.9, 880);
    beep(start + 1.35, 988);

    window.setTimeout(() => {
      void ctx.close();
    }, 2200);
  } catch {
    try {
      const fallback = new Audio(
        "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdm+Jk5WHbnxkfoyYl4N0a2h1gI2XkYFvZ2p6hpOVi3twaXN/i5WTh3h0cXV9hY6Uj397enh9g4qQkYN/f36Ag4mOkYaCgYCBg4iMj4aDgoKCg4aKjY6Fg4ODhIaJi4yGhISEhYeJi4uGhYWFhoiKi4qHhoeHiImKioiHiIiIiYqKiYiIiIiJiYqJiYmJiYmJiomJiYmJiYmJiQ=="
      );
      fallback.volume = 1;
      void fallback.play();
    } catch {
      // Audio unavailable in this environment.
    }
  }
}

export function speakPlannerAlarm(message: string): void {
  if (!message.trim() || !("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

export async function ensurePlannerNotificationPermission(): Promise<boolean> {
  if (!("Notification" in window)) return false;
  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") return false;
  const result = await Notification.requestPermission();
  return result === "granted";
}

export function showPlannerAlarmNotification(title: string, body: string): void {
  if (!("Notification" in window) || Notification.permission !== "granted") return;

  try {
    new Notification(title, { body, tag: `planner-alarm-${Date.now()}` });
  } catch {
    // Notifications unavailable in this environment.
  }
}

export function firePlannerAlarm(alarm: PlannerAlarmTarget): void {
  const timeLabel = formatAlarmToastLabel(alarm.time);
  playPlannerAlarmSound();

  const speech = alarm.context.trim()
    ? `Alarm. ${timeLabel}. ${alarm.context}`
    : `Alarm. ${timeLabel}.`;

  window.setTimeout(() => speakPlannerAlarm(speech), 400);
  showPlannerAlarmNotification(`Alarm: ${timeLabel}`, alarm.context || "Your planner alarm is ringing.");
}

export function buildAlarmFireKey(segmentId: string, day: Date, time: string): string {
  return `${segmentId}-${format(day, "yyyy-MM-dd")}-${time}`;
}
