import { useCallback, useEffect, useState } from "react";
import { type Campaign, fetchActiveCampaigns } from "@/services/donationsApi";

export function useDonations() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "personal" | "project">("all");

  const loadCampaigns = useCallback(async () => {
    try {
      const data = await fetchActiveCampaigns();
      setCampaigns(data);
    } catch (error) {
      console.error("Error loading campaigns:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCampaigns();
  }, [loadCampaigns]);

  const filteredCampaigns = campaigns.filter(
    (campaign) => filter === "all" || campaign.type === filter
  );

  const calculateProgress = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  return {
    campaigns: filteredCampaigns,
    loading,
    filter,
    setFilter,
    calculateProgress,
  };
}
