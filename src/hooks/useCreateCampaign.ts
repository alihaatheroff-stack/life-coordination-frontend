import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import { type NewCampaignInput, createCampaign } from "@/services/campaignsApi";

const defaultFormData: NewCampaignInput = {
  type: "personal",
  title: "",
  story: "",
  goal_amount: "",
  image_url: "",
};

export function useCreateCampaign() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<NewCampaignInput>(defaultFormData);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userId = await getCurrentUserId();

      if (!userId) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to create a campaign",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }

      await createCampaign(userId, formData);

      toast({
        title: "Campaign Created!",
        description: "Your campaign is pending approval. You'll be notified once it's live.",
      });

      navigate("/donations");
    } catch (error) {
      console.error("Error creating campaign:", error);
      toast({
        title: "Error",
        description: "Failed to create campaign. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [formData, navigate, toast]);

  return {
    loading,
    formData,
    setFormData,
    handleSubmit,
  };
}
