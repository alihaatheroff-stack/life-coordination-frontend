import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  createUserJourney,
  fetchUserJourney,
  getCurrentUserId,
  upsertUserJourney,
} from "@/services/journeyApi";

const TOTAL_STEPS = 16;

export function useJourneyWizard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [sliderValue, setSliderValue] = useState<number[]>([5]);

  const loadJourney = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        navigate("/auth");
        return;
      }

      const journey = await fetchUserJourney(userId);

      if (journey) {
        if (journey.is_complete) {
          navigate("/donation");
          return;
        }

        setCurrentStep(journey.current_step || 1);
        setResponses(journey.responses || {});
      } else {
        await createUserJourney(userId);
      }
    } catch (error) {
      console.error("Error loading journey:", error);
      toast({
        title: "Error",
        description: "Failed to load your journey. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [navigate, toast]);

  useEffect(() => {
    void loadJourney();
  }, [loadJourney]);

  const saveStep = useCallback(
    async (stepKey: string, answer: string, stepNumber: number) => {
      setSaving(true);

      const updatedResponses = { ...responses, [stepKey]: answer };

      try {
        const userId = await getCurrentUserId();
        if (!userId) {
          navigate("/auth");
          return false;
        }

        const isLastStep = stepNumber >= TOTAL_STEPS;
        const nextStep = isLastStep ? stepNumber : stepNumber + 1;

        await upsertUserJourney(userId, updatedResponses, nextStep, isLastStep);

        if (isLastStep) {
          toast({
            title: "Journey Complete! 🎉",
            description: "Thank you for sharing. Redirecting you now...",
          });
          navigate("/donation");
        } else {
          setResponses(updatedResponses);
          setCurrentStep(nextStep);
          setCurrentAnswer("");
          setSliderValue([5]);
        }

        return true;
      } catch (error) {
        console.error("Error saving journey:", error);
        toast({
          title: "Error",
          description: "Failed to save your progress. Please try again.",
          variant: "destructive",
        });
        return false;
      } finally {
        setSaving(false);
      }
    },
    [navigate, responses, toast]
  );

  const restoreAnswerForStep = useCallback(
    (stepKey: string, stepType: string, savedResponses: Record<string, string>) => {
      const existingAnswer = savedResponses[stepKey];
      if (existingAnswer) {
        setCurrentAnswer(existingAnswer);
        if (stepType === "slider") {
          setSliderValue([parseInt(existingAnswer) || 5]);
        }
      }
    },
    []
  );

  return {
    loading,
    saving,
    currentStep,
    responses,
    currentAnswer,
    setCurrentAnswer,
    sliderValue,
    setSliderValue,
    saveStep,
    restoreAnswerForStep,
    totalSteps: TOTAL_STEPS,
  };
}