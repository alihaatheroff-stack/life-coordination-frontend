import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import confetti from "canvas-confetti";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  authApi,
  profileApi,
  saveTokens,
  getProfileApiErrorMessage,
  readProfileExtras,
  isAuthenticated,
} from "@/lib/api";
import { useFieldTooltips } from "@/hooks/useFieldTooltips";
import type { IDVerificationData } from "@/components/auth/IDVerification";
import { REGISTRATION_WELCOME_REDIRECT_MS } from "@/components/registration/RegistrationRunnerTrack";
import { REGISTRATION_CONFETTI_COLORS } from "@/components/registration/registrationConstants";
import type { ParentConsentData, RegistrationAnswers } from "@/components/registration/registrationTypes";
import {
  getRegistrationSteps,
  DRAFT_STORAGE_KEY,
  REGISTRATION_STEPS,
  clearChristianFaithAnswers,
  type RegistrationStep,
} from "@/constants/registrationSteps";
import {
  loadRegistrationDraft,
  saveRegistrationDraft,
  isRegistrationStepAnswered,
  findFirstIncompleteRegistrationStep,
  shouldOpenIdManualSubStep,
  withIdManualSubStep,
  validateRegistrationAccountSteps,
  buildRegistrationProfilePayload,
} from "@/lib/registrationDraft";
import {
  getPlatformWaitingListConfig,
  isPlatformWaitingListStep,
} from "@/constants/platformWaitingLists";
import { getGuideMessage, getProgressLabel } from "@/constants/registrationGuide";

export function useRegistrationWizard() {
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();
  const fieldTooltips = useFieldTooltips("registration");

  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<RegistrationAnswers>({});
  const [loading, setLoading] = useState(false);
  const [hydrating, setHydrating] = useState(false);
  const [completingRegistration, setCompletingRegistration] = useState(false);
  const [formError, setFormError] = useState("");
  const celebratedHalf = useRef(false);
  const celebratedStart = useRef(false);
  const autoAdvancing = useRef(false);
  const finishingRegistration = useRef(false);

  const steps = useMemo(
    () => getRegistrationSteps(loggedIn, answers),
    [loggedIn, answers]
  );
  const totalSteps = steps.length;
  const stepConfig = steps[currentStep - 1];
  const progressPercent = Math.round((currentStep / totalSteps) * 100);
  const isLastStep = currentStep === totalSteps;
  const progressLabel = getProgressLabel(currentStep, totalSteps);
  const guideMessage = getGuideMessage(stepConfig, answers, currentStep, totalSteps);
  const isAccountStep =
    stepConfig?.key === "email" ||
    stepConfig?.key === "password" ||
    stepConfig?.key === "confirmPassword";

  const platformWaitingConfig =
    stepConfig?.key && isPlatformWaitingListStep(stepConfig.key)
      ? getPlatformWaitingListConfig(stepConfig.key)
      : undefined;

  const showFaithDropdown =
    stepConfig?.key === "spiritualBackground" && answers.spiritualBackground === "christian";

  const setAnswer = useCallback((key: string, value: unknown) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleIdDataChange = useCallback((data: IDVerificationData) => {
    setAnswers((prev) => ({ ...prev, identityVerification: data }));
  }, []);

  const handleParentConsentDataChange = useCallback((data: ParentConsentData) => {
    setAnswers((prev) => ({
      ...prev,
      parentConsentVerification: {
        ...(prev.parentConsentVerification as ParentConsentData | undefined),
        ...data,
      },
    }));
  }, []);

  const handleEconomicClassChange = useCallback((value: string) => {
    setAnswers((prev) => ({ ...prev, economicClass: value }));
  }, []);

  const economicClassProps = useMemo(
    () => ({
      value: (answers.economicClass as string) ?? "",
      onChange: handleEconomicClassChange,
      fieldTooltips,
    }),
    [answers.economicClass, fieldTooltips, handleEconomicClassChange]
  );

  const goToStep = useCallback((nextStep: number, dir: number) => {
    setDirection(dir);
    setCurrentStep(nextStep);
  }, []);

  const isValidFor = useCallback(
    (step: RegistrationStep | undefined, data: RegistrationAnswers): boolean => {
      if (!step) return false;
      return isRegistrationStepAnswered(step, data);
    },
    []
  );

  const isValid = useCallback(
    (step: RegistrationStep | undefined): boolean => isValidFor(step, answers),
    [answers, isValidFor]
  );

  const finishRegistration = useCallback(
    async (microStep: number) => {
      finishingRegistration.current = true;
      setCompletingRegistration(true);
      toast.dismiss();

      if (isAuthenticated()) {
        await profileApi.update(buildRegistrationProfilePayload(microStep, answers, true));
      }

      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: REGISTRATION_CONFETTI_COLORS,
      });
      setTimeout(
        () =>
          confetti({
            particleCount: 100,
            spread: 120,
            origin: { y: 0.4 },
            colors: REGISTRATION_CONFETTI_COLORS,
          }),
        300
      );

      localStorage.removeItem(DRAFT_STORAGE_KEY);
      setTimeout(() => navigate("/"), REGISTRATION_WELCOME_REDIRECT_MS);
    },
    [answers, navigate]
  );

  const handleContinue = useCallback(
    async (overrideAnswers?: RegistrationAnswers) => {
      const data = overrideAnswers ?? answers;
      const step = stepConfig;

      if (!step || !isValidFor(step, data)) {
        toast.error("Please answer before continuing");
        return;
      }

      setFormError("");

      if (shouldOpenIdManualSubStep(step, data)) {
        const updated = withIdManualSubStep(step, data);
        setAnswers(updated);
        if (!loggedIn) saveRegistrationDraft(currentStep, updated);
        return;
      }

      const isAccountFinish = step.key === "confirmPassword" && !loggedIn && isLastStep;

      if (isAccountFinish) {
        if (!validateRegistrationAccountSteps(data)) {
          const email = String(data.email ?? "");
          const password = String(data.password ?? "");
          const confirm = String(data.confirmPassword ?? "");
          if (!/\S+@\S+\.\S+/.test(email)) toast.error("Please enter a valid email");
          else if (password.length < 8) toast.error("Password must be at least 8 characters");
          else if (password !== confirm) toast.error("Passwords do not match");
          return;
        }
        finishingRegistration.current = true;
        setCompletingRegistration(true);
        setLoading(true);
        try {
          const { data: regData } = await authApi.register(
            String(data.email),
            String(data.password)
          );
          saveTokens(regData.access_token, regData.refresh_token, regData.user);

          try {
            await authApi.requestEmailVerification();
          } catch {
            /* optional */
          }

          await finishRegistration(totalSteps);
        } catch (error: unknown) {
          finishingRegistration.current = false;
          setCompletingRegistration(false);
          const msg = getProfileApiErrorMessage(error, "Registration failed");
          setFormError(msg);
          toast.error(msg);
        } finally {
          setLoading(false);
        }
        return;
      }

      if (isLastStep) {
        setLoading(true);
        try {
          await finishRegistration(totalSteps);
        } catch (error: unknown) {
          finishingRegistration.current = false;
          setCompletingRegistration(false);
          const msg = getProfileApiErrorMessage(error, "Could not finish registration");
          setFormError(msg);
          toast.error(msg);
        } finally {
          setLoading(false);
        }
        return;
      }

      const nextStep = currentStep + 1;

      if (!celebratedHalf.current && nextStep / totalSteps > 0.5 && nextStep < totalSteps) {
        celebratedHalf.current = true;
        toast.success("Halfway there — you're doing great!", { duration: 2500 });
      }

      if (currentStep === 1 && !celebratedStart.current) {
        celebratedStart.current = true;
        toast.success("Beautiful start ✨", { duration: 2000 });
      }

      if (loggedIn) {
        setLoading(true);
        try {
          await profileApi.update(buildRegistrationProfilePayload(nextStep, false, data));
        } catch (error: unknown) {
          toast.error(getProfileApiErrorMessage(error, "Could not save progress"));
          setLoading(false);
          return;
        }
        setLoading(false);
      } else {
        saveRegistrationDraft(nextStep, data);
      }

      if (overrideAnswers) setAnswers(data);
      goToStep(nextStep, 1);
    },
    [
      answers,
      stepConfig,
      loggedIn,
      isLastStep,
      currentStep,
      totalSteps,
      isValidFor,
      finishRegistration,
      goToStep,
    ]
  );

  const handleCardSelect = useCallback(
    (value: string) => {
      if (!stepConfig || stepConfig.type !== "card-picker" || loading) return;
      if (stepConfig.autoAdvance === false) return;
      if (stepConfig.key === "spiritualBackground") return;

      if (autoAdvancing.current) return;
      autoAdvancing.current = true;
      window.setTimeout(() => {
        autoAdvancing.current = false;
        void handleContinue({ ...answers, [stepConfig.key]: value });
      }, 480);
    },
    [answers, stepConfig, loading, handleContinue]
  );

  const handleSpiritualBackgroundSelect = useCallback(
    (value: string) => {
      if (!stepConfig || stepConfig.key !== "spiritualBackground" || loading) return;
      if (value === "christian") return;

      const next = clearChristianFaithAnswers({ ...answers, spiritualBackground: value });
      if (autoAdvancing.current) return;
      autoAdvancing.current = true;
      window.setTimeout(() => {
        autoAdvancing.current = false;
        void handleContinue(next);
      }, 480);
    },
    [answers, stepConfig, loading, handleContinue]
  );

  const handleBack = useCallback(() => {
    if (currentStep > 1) goToStep(currentStep - 1, -1);
  }, [currentStep, goToStep]);

  const handleSkip = useCallback(() => {
    if (!stepConfig?.skippable || isLastStep) return;
    const nextStep = currentStep + 1;
    if (!loggedIn) saveRegistrationDraft(nextStep, answers);
    goToStep(nextStep, 1);
  }, [answers, currentStep, goToStep, isLastStep, loggedIn, stepConfig?.skippable]);

  useEffect(() => {
    if (loggedIn) {
      if (finishingRegistration.current || completingRegistration) return;

      let cancelled = false;
      setHydrating(true);

      profileApi
        .get()
        .then(({ data }) => {
          if (cancelled || finishingRegistration.current) return;

          const demo = readProfileExtras(data, "demographics") as Record<string, unknown>;
          const prefs = readProfileExtras(data, "wlbPreferences") as Record<string, unknown>;

          if (demo.registrationCompleted) {
            navigate("/", { replace: true });
            return;
          }

          const loaded: RegistrationAnswers = {
            displayName: data.displayName ?? "",
            whyHere: demo.whyHere ?? data.missionStatement ?? "",
            userGroup: demo.userGroup ?? "",
            profession: data.profession ?? "",
            chatConsent: data.chatAnalysisConsent ?? false,
            dateOfBirth: demo.dateOfBirth ?? "",
            ageGroup: demo.age_band ?? "",
            currentState: demo.currentState ?? "",
            spiritualBackground: demo.spiritualBackground ?? "",
            economicClass: demo.economicClass ?? demo.economic_class ?? "",
            doctrine: prefs.doctrine ?? "",
            preferredBibleVersion: prefs.preferredBibleVersion ?? "",
            readingStyle: prefs.readingStyle ?? "",
            bibleFamiliarity: prefs.bibleFamiliarity as number | undefined,
            maturityLevels: prefs.maturityLevels ?? [],
          };

          REGISTRATION_STEPS.forEach((s) => {
            if (s.key.endsWith("Rating") && prefs[s.key] != null) {
              loaded[s.key] = prefs[s.key];
            }
          });

          loaded.relativeTypes = (prefs.relativeTypes as string[]) ?? demo.relativeTypes ?? [];
          loaded.relativesRating = prefs.relativesRating ?? demo.relativesRating ?? 5;

          setAnswers(loaded);

          const saved = Number(demo.registrationMicroStep);
          const authSteps = getRegistrationSteps(true, loaded);
          if (saved >= 1 && saved <= authSteps.length) {
            setCurrentStep(saved);
          } else {
            setCurrentStep(findFirstIncompleteRegistrationStep(authSteps, loaded));
          }
        })
        .catch(() => {
          if (!finishingRegistration.current) {
            setCurrentStep(findFirstIncompleteRegistrationStep(getRegistrationSteps(true, {}), {}));
          }
        })
        .finally(() => {
          if (!cancelled) setHydrating(false);
        });

      return () => {
        cancelled = true;
      };
    }

    const draft = loadRegistrationDraft();
    setAnswers(draft.answers);
    setCurrentStep(Math.min(draft.step, getRegistrationSteps(false, draft.answers).length));
  }, [loggedIn, navigate, completingRegistration]);

  useEffect(() => {
    autoAdvancing.current = false;
  }, [currentStep]);

  useEffect(() => {
    if (finishingRegistration.current || completingRegistration) return;
    if (totalSteps > 0 && currentStep > totalSteps) {
      setCurrentStep(totalSteps);
    }
  }, [currentStep, totalSteps, completingRegistration]);

  useEffect(() => {
    if (totalSteps > 0) {
      if (currentStep / totalSteps > 0.5) celebratedHalf.current = true;
      if (currentStep > 1) celebratedStart.current = true;
    }
  }, [currentStep, totalSteps]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.shiftKey || loading) return;
      if (!stepConfig || !isValid(stepConfig)) return;
      if (
        stepConfig.type === "card-picker" ||
        stepConfig.type === "maturity-multi" ||
        stepConfig.type === "id-upload" ||
        stepConfig.type === "parent-id-upload" ||
        stepConfig.type === "relatives-profile"
      ) {
        return;
      }

      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "TEXTAREA") return;

      e.preventDefault();
      void handleContinue();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleContinue, loading, stepConfig, isValid]);

  return {
    loggedIn,
    currentStep,
    direction,
    answers,
    setAnswers,
    loading,
    setLoading,
    hydrating,
    completingRegistration,
    formError,
    stepConfig,
    progressPercent,
    isLastStep,
    progressLabel,
    guideMessage,
    isAccountStep,
    platformWaitingConfig,
    showFaithDropdown,
    fieldTooltips,
    setAnswer,
    economicClassProps,
    handleIdDataChange,
    handleParentConsentDataChange,
    isValid,
    handleContinue,
    handleCardSelect,
    handleSpiritualBackgroundSelect,
    handleBack,
    handleSkip,
    navigate,
  };
}
