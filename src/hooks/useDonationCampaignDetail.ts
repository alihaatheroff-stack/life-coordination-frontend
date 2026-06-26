import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Campaign,
  type Donation,
  fetchCampaign,
  fetchCampaignDonations,
  submitDonation,
} from "@/services/donationsApi";

const defaultDonationForm = {
  amount: "",
  message: "",
  isAnonymous: false,
};

export function useDonationCampaignDetail(campaignId: string | undefined) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [donating, setDonating] = useState(false);
  const [donationForm, setDonationForm] = useState(defaultDonationForm);

  const loadCampaign = useCallback(async () => {
    if (!campaignId) return;

    try {
      const data = await fetchCampaign(campaignId);
      setCampaign(data);
    } catch (error) {
      console.error("Error loading campaign:", error);
      toast({
        title: "Error",
        description: "Failed to load campaign",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [campaignId, toast]);

  const loadDonations = useCallback(async () => {
    if (!campaignId) return;

    try {
      const data = await fetchCampaignDonations(campaignId);
      setDonations(data);
    } catch (error) {
      console.error("Error loading donations:", error);
    }
  }, [campaignId]);

  useEffect(() => {
    void loadCampaign();
    void loadDonations();
  }, [loadCampaign, loadDonations]);

  const handleDonate = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!campaignId || !campaign) return;

      setDonating(true);

      try {
        const userId = await getCurrentUserId();
        if (!userId) {
          navigate("/auth");
          return;
        }

        await submitDonation(campaignId, userId, donationForm, campaign.current_amount);

        toast({
          title: "Thank you!",
          description: "Your donation has been recorded. (Stripe integration pending)",
        });

        setDonationForm(defaultDonationForm);
        void loadCampaign();
        void loadDonations();
      } catch (error) {
        console.error("Error donating:", error);
        toast({
          title: "Error",
          description: "Failed to process donation",
          variant: "destructive",
        });
      } finally {
        setDonating(false);
      }
    },
    [campaignId, campaign, donationForm, navigate, toast, loadCampaign, loadDonations]
  );

  const progress = campaign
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
    progress,
  };
}
