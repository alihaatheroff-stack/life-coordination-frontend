import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { fetchJourneyProgress, getCurrentUserId } from "@/services/journeyApi";

export function useJourneyDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [journeyProgress, setJourneyProgress] = useState<number[]>([]);
  const [streakCount, setStreakCount] = useState(0);
  const [userName] = useState("Friend");

  useEffect(() => {
    void (async () => {
      try {
        const userId = await getCurrentUserId();
        if (!userId) {
          navigate("/auth");
          return;
        }

        const progress = await fetchJourneyProgress(userId);
        setJourneyProgress(progress.journey_progress);
        setStreakCount(progress.streak_count);
      } catch (error) {
        console.error("Error loading journey progress:", error);
        toast({
          title: "Error",
          description: "Failed to load your journey progress",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate, toast]);

  return { loading, journeyProgress, streakCount, userName };
}
