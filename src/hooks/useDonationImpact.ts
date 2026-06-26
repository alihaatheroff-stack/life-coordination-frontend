import { useCallback, useEffect, useState } from "react";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type ImpactStats,
  type UserDonationProgress,
  fetchImpactStats,
  fetchUserDonationProgress,
} from "@/services/donationsApi";

export function useDonationImpact() {
  const [stats, setStats] = useState<ImpactStats>({
    totalDonations: 0,
    totalDonors: 0,
    projectsFunded: 0,
    goalsAchieved: 0,
  });
  const [userProgress, setUserProgress] = useState<UserDonationProgress | null>(null);
  const [loading, setLoading] = useState(true);

  const loadImpactData = useCallback(async () => {
    try {
      const data = await fetchImpactStats();
      setStats(data);
    } catch (error) {
      console.error("Error loading impact data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadUserProgress = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) return;

      const data = await fetchUserDonationProgress(userId);
      if (data) setUserProgress(data);
    } catch (error) {
      console.error("Error loading user progress:", error);
    }
  }, []);

  useEffect(() => {
    void loadImpactData();
    void loadUserProgress();
  }, [loadImpactData, loadUserProgress]);

  const yearlyGoal = 1000000;
  const goalProgress = Math.min((stats.totalDonations / yearlyGoal) * 100, 100);

  return {
    stats,
    userProgress,
    loading,
    yearlyGoal,
    goalProgress,
  };
}
