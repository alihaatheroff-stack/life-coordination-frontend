import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import { type Ballot, fetchActiveBallots, fetchMyBallots } from "@/services/ballotsApi";

export function useVote() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [ballots, setBallots] = useState<Ballot[]>([]);
  const [myBallots, setMyBallots] = useState<Ballot[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("active");

  const fetchBallots = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        toast({
          title: "Authentication required",
          description: "Please sign in to view ballots",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }

      const [activeData, myData] = await Promise.all([
        fetchActiveBallots(userId),
        fetchMyBallots(userId),
      ]);

      setBallots(activeData);
      setMyBallots(myData);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast({
        title: "Error loading ballots",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [navigate, toast]);

  useEffect(() => {
    void fetchBallots();
  }, [fetchBallots]);

  return {
    ballots,
    myBallots,
    loading,
    activeTab,
    setActiveTab,
  };
}
