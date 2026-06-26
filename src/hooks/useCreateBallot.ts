import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import { type NewBallotInput, createBallot } from "@/services/ballotsApi";

const defaultFormData: NewBallotInput = {
  title: "",
  description: "",
  vote_type: "single_choice",
  is_anonymous: false,
  show_live_results: false,
  allow_discussion: true,
  open_date: "",
  close_date: "",
};

export function useCreateBallot() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<NewBallotInput>(defaultFormData);
  const [options, setOptions] = useState(["", ""]);

  useEffect(() => {
    const checkAuth = async () => {
      const userId = await getCurrentUserId();
      if (!userId) {
        toast({
          title: "Authentication required",
          description: "Please sign in to create ballots",
          variant: "destructive",
        });
        navigate("/auth");
      }
    };
    void checkAuth();
  }, [navigate, toast]);

  const addOption = useCallback(() => {
    setOptions((prev) => [...prev, ""]);
  }, []);

  const removeOption = useCallback((index: number) => {
    setOptions((prev) => (prev.length > 2 ? prev.filter((_, i) => i !== index) : prev));
  }, []);

  const updateOption = useCallback((index: number, value: string) => {
    setOptions((prev) => {
      const newOptions = [...prev];
      newOptions[index] = value;
      return newOptions;
    });
  }, []);

  const handleSubmit = useCallback(async (status: "draft" | "active") => {
    if (!formData.title || !formData.description) {
      toast({
        title: "Missing information",
        description: "Please fill in title and description",
        variant: "destructive",
      });
      return;
    }

    const validOptions = options.filter((o) => o.trim());
    if (validOptions.length < 2) {
      toast({
        title: "Not enough options",
        description: "Please provide at least 2 ballot options",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      await createBallot(userId, formData, validOptions, status);

      toast({
        title: status === "draft" ? "Draft saved!" : "Ballot created!",
        description: status === "draft"
          ? "Your ballot has been saved as a draft"
          : "Your ballot is now active and ready for voting",
      });

      navigate("/vote");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast({
        title: "Error creating ballot",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [formData, options, navigate, toast]);

  return {
    loading,
    formData,
    setFormData,
    options,
    addOption,
    removeOption,
    updateOption,
    handleSubmit,
  };
}
