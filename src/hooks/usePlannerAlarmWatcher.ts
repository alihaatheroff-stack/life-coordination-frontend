import { useEffect, useRef } from "react";
import { format, isSameDay } from "date-fns";
import { toast } from "sonner";
import type { SlotTasksMap } from "@/lib/plannerSlotTasks";
import {
  buildAlarmFireKey,
  collectEnabledAlarms,
  firePlannerAlarm,
  formatAlarmToastLabel,
  shouldFireAlarm,
} from "@/lib/plannerAlarmSound";

export function usePlannerAlarmWatcher(
  slotTasks: SlotTasksMap,
  currentTime: Date,
  selectedDate: Date
) {
  const firedRef = useRef<Set<string>>(new Set());
  const dayKeyRef = useRef(format(currentTime, "yyyy-MM-dd"));

  useEffect(() => {
    const todayKey = format(currentTime, "yyyy-MM-dd");
    if (dayKeyRef.current !== todayKey) {
      firedRef.current.clear();
      dayKeyRef.current = todayKey;
    }

    if (!isSameDay(selectedDate, currentTime)) return;

    for (const alarm of collectEnabledAlarms(slotTasks)) {
      if (!shouldFireAlarm(alarm.time, currentTime)) continue;

      const fireKey = buildAlarmFireKey(alarm.segmentId, currentTime, alarm.time);
      if (firedRef.current.has(fireKey)) continue;

      firedRef.current.add(fireKey);
      firePlannerAlarm(alarm);
      toast.info(`Alarm: ${formatAlarmToastLabel(alarm.time)}`, { duration: 8000 });
    }
  }, [slotTasks, currentTime, selectedDate]);
}
