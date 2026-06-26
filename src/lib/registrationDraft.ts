import type { IDVerificationData } from "@/components/auth/IDVerification";
import {
  DRAFT_STORAGE_KEY,
  REGISTRATION_FLOW_VERSION,
  REGISTRATION_STEPS,
  type RegistrationStep,
} from "@/constants/registrationSteps";
import type { ParentConsentData, RegistrationAnswers } from "@/components/registration/registrationTypes";

const REMOVED_STEP_KEYS = ["whyHere", "userGroup", "ageGroup", "currentState"] as const;

export function loadRegistrationDraft(): { step: number; answers: RegistrationAnswers } {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return { step: 1, answers: {} };

    const parsed = JSON.parse(raw) as {
      version?: number;
      step?: number;
      answers?: RegistrationAnswers;
    };

    const hasRemovedStepData = REMOVED_STEP_KEYS.some((key) => parsed.answers?.[key] != null);
    if (parsed.version !== REGISTRATION_FLOW_VERSION || hasRemovedStepData) {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      return { step: 1, answers: {} };
    }

    return {
      step: typeof parsed.step === "number" ? parsed.step : 1,
      answers: parsed.answers ?? {},
    };
  } catch {
    return { step: 1, answers: {} };
  }
}

export function isRegistrationStepAnswered(step: RegistrationStep, data: RegistrationAnswers): boolean {
  if (!step.required) return true;

  const val = data[step.key];

  switch (step.type) {
    case "maturity-multi":
      return Array.isArray(val) && val.length > 0;
    case "one-word":
      return typeof val === "string" && val.trim().split(/\s+/).length === 1 && val.trim().length > 0;
    case "password":
    case "input":
    case "textarea":
    case "date":
      return typeof val === "string" && val.trim().length > 0;
    case "card-picker":
      return typeof val === "string" && val.length > 0;
    default:
      return true;
  }
}

export function findFirstIncompleteRegistrationStep(
  steps: RegistrationStep[],
  data: RegistrationAnswers
): number {
  const idx = steps.findIndex((s) => !isRegistrationStepAnswered(s, data));
  return idx >= 0 ? idx + 1 : 1;
}

export function shouldOpenIdManualSubStep(
  step: RegistrationStep | undefined,
  data: RegistrationAnswers
): boolean {
  if (!step) return false;
  if (step.type === "id-upload") {
    const idData = data.identityVerification as IDVerificationData | undefined;
    return Boolean(idData?.file1 && !idData.manualEntry);
  }
  if (step.type === "parent-id-upload") {
    const parentData = data.parentConsentVerification as ParentConsentData | undefined;
    return Boolean(parentData?.file1 && !parentData.manualEntry);
  }
  return false;
}

export function withIdManualSubStep(step: RegistrationStep, data: RegistrationAnswers): RegistrationAnswers {
  if (step.type === "id-upload") {
    const idData = data.identityVerification as IDVerificationData | undefined;
    return {
      ...data,
      identityVerification: { ...idData, manualEntry: true },
    };
  }
  const parentData = data.parentConsentVerification as ParentConsentData | undefined;
  return {
    ...data,
    parentConsentVerification: { ...parentData, manualEntry: true },
  };
}

export function saveRegistrationDraft(step: number, answers: RegistrationAnswers) {
  const sanitized = { ...answers };
  for (const key of ["identityVerification", "parentConsentVerification"] as const) {
    const idData = sanitized[key] as IDVerificationData | ParentConsentData | undefined;
    if (idData) {
      sanitized[key] = {
        ...("consent" in idData ? { consent: idData.consent } : {}),
        idType1: idData.idType1,
        idType2: idData.idType2,
        manualEntry: idData.manualEntry,
        hasPrimary: Boolean(idData.file1),
        hasSecondary: Boolean(idData.file2),
      };
    }
  }
  localStorage.setItem(
    DRAFT_STORAGE_KEY,
    JSON.stringify({ version: REGISTRATION_FLOW_VERSION, step, answers: sanitized })
  );
}

export function validateRegistrationAccountSteps(answers: RegistrationAnswers): boolean {
  const email = String(answers.email ?? "");
  const password = String(answers.password ?? "");
  const confirm = String(answers.confirmPassword ?? "");

  return /\S+@\S+\.\S+/.test(email) && password.length >= 8 && password === confirm;
}

export function buildRegistrationProfilePayload(
  microStep: number,
  answers: RegistrationAnswers,
  completed = false
) {
  const maturityLevels = (answers.maturityLevels as number[]) ?? [];
  const primaryMaturity = maturityLevels.length ? Math.max(...maturityLevels) : undefined;

  const wlbExtra: Record<string, unknown> = {
    registrationMicroStep: microStep,
    doctrine: answers.doctrine || undefined,
    preferredBibleVersion: answers.preferredBibleVersion || undefined,
    readingStyle: answers.readingStyle || undefined,
    bibleFamiliarity: answers.bibleFamiliarity ?? undefined,
    maturityLevels,
    maturityLevel: primaryMaturity,
  };

  REGISTRATION_STEPS.forEach((s) => {
    if (s.key.endsWith("Rating") && answers[s.key] != null) {
      wlbExtra[s.key] = answers[s.key];
    }
  });

  const relativeTypes = (answers.relativeTypes as string[]) ?? [];
  if (relativeTypes.length > 0) {
    wlbExtra.relativeTypes = relativeTypes;
  }
  if (answers.relativesRating != null) {
    wlbExtra.relativesRating = answers.relativesRating;
  }

  return {
    displayName: (answers.displayName as string) || undefined,
    profession: (answers.profession as string) || undefined,
    missionStatement: (answers.whyHere as string) || undefined,
    chatAnalysisConsent: Boolean(answers.chatConsent),
    demographics: {
      ...(answers.ageGroup ? { age_band: answers.ageGroup as string } : {}),
      ...(answers.economicClass ? { economic_class: answers.economicClass as string } : {}),
      extra: {
        registrationMicroStep: microStep,
        ...(completed ? { registrationCompleted: true } : {}),
        whyHere: answers.whyHere || undefined,
        userGroup: answers.userGroup || undefined,
        parentConsentAcknowledged: Boolean(
          (answers.parentConsentVerification as ParentConsentData | undefined)?.consent
        ),
        dateOfBirth: answers.dateOfBirth || undefined,
        currentState: answers.currentState || undefined,
        spiritualBackground: answers.spiritualBackground || undefined,
        economicClass: answers.economicClass || undefined,
      },
    },
    wlbPreferences: { extra: wlbExtra },
  };
}
