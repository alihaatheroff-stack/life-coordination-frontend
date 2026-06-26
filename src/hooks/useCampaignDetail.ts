import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Campaign,
  type Donation,
  fetchCampaign,
  fetchCampaignDonations,
} from "@/services/campaignsApi";

export function useCampaignDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [donating, setDonating] = useState(false);
  const [donationForm, setDonationForm] = useState({
    amount: "",
    message: "",
    isAnonymous: false,
  });

  const loadCampaign = useCallback(async () => {
    if (!id) return;

    try {
      const data = await fetchCampaign(id);
      setCampaign(data);
    } catch (error) {
      console.error("Error loading campaign:", error);
      toast({
        title: "Error",
        description: "Campaign not found",
        variant: "destructive",
      });
      navigate("/donations");
    } finally {
      setLoading(false);
    }
  }, [id, navigate, toast]);

  const loadDonations = useCallback(async () => {
    if (!id) return;

    try {
      const data = await fetchCampaignDonations(id);
      setDonations(data);
    } catch (error) {
      console.error("Error loading donations:", error);
    }
  }, [id]);

  useEffect(() => {
    void loadCampaign();
    void loadDonations();
  }, [loadCampaign, loadDonations]);

  const handleDonate = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setDonating(true);

    try {
      const userId = await getCurrentUserId();

      if (!userId) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to donate",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }

      toast({
        title: "Payment Integration Pending",
        description: "Stripe integration will be added when credentials are provided",
      });

      void userId;
      void donationForm;
    } catch (error) {
      console.error("Error processing donation:", error);
      toast({
        title: "Error",
        description: "Failed to process donation",
        variant: "destructive",
      });
    } finally {
      setDonating(false);
    }
  }, [donationForm, navigate, toast]);

  const progressPercentage = campaign
    ? Math.min((campaign.current_amount / campaign.goal_amount) * 100, 100)
    : 0;

  return {
    campaign,
    donations,
    loading,
    donating,
    donationForm,
    setDonationForm,
    handleDonate,
    progressPercentage,
  };
}
