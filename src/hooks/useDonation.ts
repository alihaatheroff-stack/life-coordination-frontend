import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getCurrentUserId } from "@/services/messagesApi";
import { completeDonationOnboarding } from "@/services/donationsApi";

export function useDonation() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState<"one-time" | "monthly" | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = useCallback(async () => {
    setIsLoading(true);
    try {
      const userId = await getCurrentUserId();

      if (userId) {
        const { journeyError, profileError } = await completeDonationOnboarding(userId);

        if (journeyError) {
          console.error("Error updating journey:", journeyError);
          toast.error("Failed to save progress");
        }

        if (profileError) {
          console.error("Error updating profile status:", profileError);
        }
      }

      toast.success("Welcome to Life Coordination Network!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error:", error);
      navigate("/dashboard");
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  return {
    selectedOption,
    setSelectedOption,
    isLoading,
    handleContinue,
  };
}
