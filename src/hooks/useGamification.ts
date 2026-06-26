import { useCallback, useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Badge,
  type UserLevel,
  fetchAllBadges,
  fetchEarnedBadges,
  fetchOrCreateUserLevel,
} from "@/services/gamificationApi";

export function useGamification() {
  const [userLevel, setUserLevel] = useState<UserLevel | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [earnedBadges, setEarnedBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);

  const loadUserProgress = useCallback(async () => {
    try {
      setLoading(true);
      const userId = await getCurrentUserId();
      if (!userId) return;

      const [level, allBadges, earned] = await Promise.all([
        fetchOrCreateUserLevel(userId),
        fetchAllBadges(),
        fetchEarnedBadges(userId),
      ]);

      setUserLevel(level);
      setBadges(allBadges);
      setEarnedBadges(earned);
    } catch (error) {
      console.error("Error loading progress:", error);
      toast({ title: "Failed to load progress", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUserProgress();
  }, [loadUserProgress]);

  const xpToNextLevel = useCallback((level: number) => level * 100, []);
  const xpProgress = userLevel
    ? (userLevel.experience_points % 100) / 100 * 100
    : 0;

  return {
    userLevel,
    badges,
    earnedBadges,
    loading,
    xpToNextLevel,
    xpProgress,
  };
}
