import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import { createCampaign } from "@/services/donationsApi";

const defaultFormData = {
  type: "personal",
  title: "",
  story: "",
  goalAmount: "",
  imageUrl: "",
};

export function useCreateDonationCampaign() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(defaultFormData);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);

      try {
        const userId = await getCurrentUserId();
        if (!userId) {
          navigate("/auth");
          return;
        }

        const data = await createCampaign(userId, formData);

        toast({
          title: "Campaign Created!",
          description: "Your campaign has been submitted for review.",
        });

        navigate(`/donations/${data.id}`);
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
    },
    [formData, navigate, toast]
  );

  return {
    loading,
    formData,
    setFormData,
    handleSubmit,
  };
}
