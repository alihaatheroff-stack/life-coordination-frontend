import { useCallback, useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import {
  type NewPollInput,
  type Poll,
  castPollVote,
  createPoll,
  fetchPolls,
} from "@/services/pollsApi";
import { getCurrentUserId } from "@/services/messagesApi";

const defaultNewPoll: NewPollInput = {
  title: "",
  description: "",
  is_anonymous: false,
  is_multiple_choice: false,
  expires_at: "",
};

export function usePolls() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newPoll, setNewPoll] = useState<NewPollInput>(defaultNewPoll);
  const [pollOptions, setPollOptions] = useState(["", ""]);

  const loadPolls = useCallback(async () => {
    try {
      setLoading(true);
      const userId = await getCurrentUserId();
      const data = await fetchPolls(userId);
      setPolls(data);
    } catch (error) {
      console.error("Error loading polls:", error);
      toast({ title: "Failed to load polls", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPolls();
  }, [loadPolls]);

  const handleCreatePoll = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      const validOptions = pollOptions.filter((opt) => opt.trim() !== "");
      if (validOptions.length < 2) {
        toast({ title: "Please add at least 2 options", variant: "destructive" });
        return;
      }

      await createPoll(userId, newPoll, validOptions);

      toast({ title: "Poll created successfully" });
      setShowCreateDialog(false);
      setNewPoll(defaultNewPoll);
      setPollOptions(["", ""]);
      void loadPolls();
    } catch (error) {
      console.error("Error creating poll:", error);
      toast({ title: "Failed to create poll", variant: "destructive" });
    }
  }, [newPoll, pollOptions, loadPolls]);

  const handleVote = useCallback(async (pollId: string, optionId: string) => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      const poll = polls.find((p) => p.id === pollId);
      if (!poll) return;

      await castPollVote(
        userId,
        pollId,
        optionId,
        poll.is_multiple_choice,
        poll.user_votes
      );

      void loadPolls();
      toast({ title: "Vote recorded" });
    } catch (error) {
      console.error("Error voting:", error);
      toast({ title: "Failed to record vote", variant: "destructive" });
    }
  }, [polls, loadPolls]);

  const addOption = useCallback(() => {
    if (pollOptions.length < 10) {
      setPollOptions((prev) => [...prev, ""]);
    }
  }, [pollOptions.length]);

  const removeOption = useCallback((index: number) => {
    if (pollOptions.length > 2) {
      setPollOptions((prev) => prev.filter((_, i) => i !== index));
    }
  }, [pollOptions.length]);

  const updateOption = useCallback((index: number, value: string) => {
    setPollOptions((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  }, []);

  return {
    polls,
    loading,
    showCreateDialog,
    setShowCreateDialog,
    newPoll,
    setNewPoll,
    pollOptions,
    handleCreatePoll,
    handleVote,
    addOption,
    removeOption,
    updateOption,
  };
}
