import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type NewsCategory,
  type NewsSubmissionInput,
  createNewsSubmission,
  fetchNewsCategories,
} from "@/services/newsApi";

const defaultFormData: NewsSubmissionInput = {
  title: "",
  summary: "",
  content: "",
  category_id: "",
  visibility: "public",
};

export function useNewsSubmit(analyzeText: (text: string, type: string, id: string) => void) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<NewsCategory[]>([]);
  const [formData, setFormData] = useState<NewsSubmissionInput>(defaultFormData);

  useEffect(() => {
    const init = async () => {
      const userId = await getCurrentUserId();
      if (!userId) {
        toast({
          title: "Authentication required",
          description: "Please sign in to share your story",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }

      try {
        const data = await fetchNewsCategories();
        setCategories(data);
      } catch {
        // categories load failure is non-fatal
      }
    };
    void init();
  }, [navigate, toast]);

  const handleSubmit = useCallback(async (status: "draft" | "pending") => {
    if (!formData.title || !formData.content || !formData.category_id) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      const { id } = await createNewsSubmission(userId, formData, status);

      if (status === "pending") {
        analyzeText(formData.content, "post", id);
      }

      toast({
        title: status === "draft" ? "Draft saved!" : "Story submitted!",
        description: status === "draft"
          ? "Your story has been saved as a draft"
          : "Your story is pending review and will be published soon",
      });

      navigate("/news");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast({
        title: "Error submitting story",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [formData, analyzeText, navigate, toast]);

  return {
    loading,
    categories,
    formData,
    setFormData,
    handleSubmit,
  };
}
