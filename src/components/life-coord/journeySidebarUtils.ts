export function isStepUnlocked(stepId: number, completedSteps: number[]) {
  if (stepId === 1) return true;
  if (stepId === 2) return completedSteps.includes(1);
  if (stepId === 3) return completedSteps.includes(2);
  if (stepId === 29) return completedSteps.includes(3);
  if (stepId === 30) return completedSteps.includes(29);
  if (stepId === 25) return completedSteps.includes(30);
  return completedSteps.includes(2);
}

export function isStepCompleted(stepId: number, completedSteps: number[]) {
  return completedSteps.includes(stepId);
}

export function getStepNumber(stepId: number) {
  const stepNumberMap: Record<number, string> = {
    1: "1",
    15: "1.5",
    2: "2",
    3: "3",
    29: "4",
    30: "5",
    25: "6",
    26: "7",
    27: "8",
    28: "9",
    4: "10",
    5: "11",
    6: "12",
    7: "13",
    8: "14",
    9: "15",
    10: "16",
    11: "17",
    12: "18",
    13: "19",
    14: "20",
    16: "21",
    17: "22",
  };
  return stepNumberMap[stepId] || stepId.toString();
}
