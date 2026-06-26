import type { RegistrationStep } from "@/constants/registrationSteps";

const SECONDS_PER_STEP = 12;

export function getProgressLabel(currentStep: number, totalSteps: number): string {
  const ratio = currentStep / totalSteps;
  const stepsLeft = totalSteps - currentStep + 1;
  const minutesLeft = Math.max(1, Math.ceil((stepsLeft * SECONDS_PER_STEP) / 60));

  if (currentStep === 1) return "Let's begin";
  if (ratio >= 0.85) return "Almost there";
  if (ratio >= 0.5) return "Halfway there — you've got this";
  return `About ${minutesLeft} min left`;
}

export function getGuideMessage(
  step: RegistrationStep | undefined,
  answers: Record<string, unknown>,
  currentStep: number,
  totalSteps: number
): string {
  if (!step) return "Take your time — there's no wrong answer here.";

  const name = String(answers.displayName ?? "").trim();
  const ratio = currentStep / totalSteps;

  switch (step.key) {
    case "parentConsentVerification":
      if (
        (answers.parentConsentVerification as { manualEntry?: boolean } | undefined)?.manualEntry
      ) {
        return "No wrong answer — this stays private and helps us meet you where you are.";
      }
      return "We need your parent or guardian's ID on file before you can continue.";
    case "identityVerification":
      if (
        (answers.identityVerification as { manualEntry?: boolean } | undefined)?.manualEntry
      ) {
        return "No wrong answer — this stays private and helps us meet you where you are.";
      }
      return "Upload your ID so we can keep the community safe and unlock communication features.";
    case "christianFaithProfile":
      return "All on one page — pick your tradition, maturity level, and Bible preferences below.";
    case "spiritualBackground":
      if (answers.spiritualBackground === "christian") {
        return "Answer the faith & Bible questions below — all optional, one at a time.";
      }
      return "Choose the option that best describes your spiritual background.";
    case "doctrine":
      return "Pick the Christian tradition that feels most like home.";
    case "maturityLevels":
      return "Select every maturity level that describes where you are in your faith journey.";
    case "displayName":
      return name
        ? `Great to meet you, ${name.split(" ")[0]}!`
        : "Your first name works great — we'll use it to personalize your journey.";
    case "familyRating":
      return "Slide honestly — we'll also share Periodics for family reconnection if you're interested.";
    case "relativesProfile":
      return "Pick the relatives that matter to you — then we'll offer Periodics to help reconnect.";
    case "email":
      return "Almost done! We'll never spam you — promise.";
    case "password":
    case "confirmPassword":
      return "Last step — save your journey and pick up on any device.";
    default:
      if (step.key.endsWith("Rating")) {
        if (step.key === "financeRating") {
          return "Slide to reflect how you're doing — you can also join the finance platform waiting list.";
        }
        return "Slide to reflect how you're really doing — no judgment here.";
      }
      if (step.type === "card-picker") {
        return "Tap the option that feels most like you.";
      }
      if (ratio >= 0.85) {
        return "You're so close — just a little more.";
      }
      return "Take your time — there's no wrong answer here.";
  }
}

export const WHY_HERE_SUGGESTIONS = [
  { word: "Healing", emoji: "🌱" },
  { word: "Purpose", emoji: "🎯" },
  { word: "Community", emoji: "🤝" },
  { word: "Peace", emoji: "🕊️" },
  { word: "Growth", emoji: "✨" },
  { word: "Faith", emoji: "✝️" },
] as const;

export const WHY_HERE_EMOJI: Record<string, string> = {
  healing: "🌱",
  purpose: "🎯",
  community: "🤝",
  peace: "🕊️",
  growth: "✨",
  faith: "✝️",
  love: "❤️",
  hope: "🌟",
  family: "🏠",
};

export function emojiForWhyHere(word: string): string {
  const key = word.trim().toLowerCase();
  return WHY_HERE_EMOJI[key] ?? "💫";
}
