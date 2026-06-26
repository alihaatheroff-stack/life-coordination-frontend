import type { IDVerificationData } from "@/components/auth/IDVerification";

export type RegistrationAnswers = Record<string, unknown>;

export interface ParentConsentData extends Partial<IDVerificationData> {
  consent?: boolean;
}
