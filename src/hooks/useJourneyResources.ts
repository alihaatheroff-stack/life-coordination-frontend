import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

export function useJourneyResources(selections: { [key: string]: string }) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isCompleting, setIsCompleting] = useState(false);
  const hasMinimumSelections = Boolean(selections["1"] && selections["2"]);
  const triggerLeadingIconClass =
    "justify-start gap-2 text-left [&>svg]:order-first [&>svg]:mr-2";

  const handleHideInfoBox = () => {
    window.dispatchEvent(new Event("hide-info-box"));
  };

  const handleCompleteRegistration = async () => {
    setIsCompleting(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        toast({
          title: "Please Sign In",
          description: "You need to be signed in to complete your journey.",
        });
        navigate("/auth");
        return;
      }

      const { error } = await supabase.from("user_journey").upsert(
        {
          user_id: user.id,
          is_complete: true,
          responses: selections,
          current_step: 17,
        },
        { onConflict: "user_id" }
      );

      if (error) throw error;

      toast({
        title: "Journey Complete! 🎉",
        description: "Your Life Coordination journey has been saved.",
      });

      navigate("/donation");
    } catch (error) {
      console.error("Error completing journey:", error);
      toast({
        title: "Error",
        description: "Failed to complete journey. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCompleting(false);
    }
  };

  return {
    hasMinimumSelections,
    triggerLeadingIconClass,
    isCompleting,
    handleHideInfoBox,
    handleCompleteRegistration,
  };
}
