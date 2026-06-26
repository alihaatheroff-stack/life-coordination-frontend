import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function useVoting() {
  const { toast } = useToast();
  const [activeFilter, setActiveFilter] = useState("all");

  const handleVote = (ballotId: number) => {
    toast({
      title: "Opening ballot...",
      description: "Redirecting to voting page",
    });
    void ballotId;
  };

  return {
    activeFilter,
    setActiveFilter,
    handleVote,
  };
}
