import { useCallback, useEffect, useState } from "react";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Badge,
  type ExperienceLog,
  type UserLevel,
  fetchAllBadges,
  fetchEarnedBadges,
  fetchExperienceLogs,
  fetchUserLevel,
} from "@/services/gamificationApi";

export function useAchievements() {
  const [userLevel, setUserLevel] = useState<UserLevel | null>(null);
  const [earnedBadges, setEarnedBadges] = useState<Badge[]>([]);
  const [availableBadges, setAvailableBadges] = useState<Badge[]>([]);
  const [recentActivity, setRecentActivity] = useState<ExperienceLog[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAchievements = useCallback(async () => {
    try {
      setLoading(true);
      const userId = await getCurrentUserId();
      if (!userId) return;

      const [level, earned, allBadges, activity] = await Promise.all([
        fetchUserLevel(userId),
        fetchEarnedBadges(userId),
        fetchAllBadges(),
        fetchExperienceLogs(userId),
      ]);

      if (level) setUserLevel(level);
      setEarnedBadges(earned);

      const earnedIds = new Set(earned.map((b) => b.id));
      setAvailableBadges(allBadges.filter((b) => !earnedIds.has(b.id)));
      setRecentActivity(activity);
    } catch (error) {
      console.error("Error loading achievements:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAchievements();
  }, [loadAchievements]);

  const xpToNextLevel = userLevel ? ((userLevel.level * 100) - userLevel.experience_points) : 0;
  const levelProgress = userLevel ? (userLevel.experience_points / (userLevel.level * 100)) * 100 : 0;

  return {
    userLevel,
    earnedBadges,
    availableBadges,
    recentActivity,
    loading,
    xpToNextLevel,
    levelProgress,
  };
}
