import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type ActivityCategory,
  type NewEventInput,
  createEvent,
  fetchActivityCategories,
} from "@/services/eventsApi";

const defaultFormData: NewEventInput = {
  title: "",
  description: "",
  category_id: "",
  location_name: "",
  location_address: "",
  event_date: "",
  event_time: "",
  duration_minutes: "60",
  max_participants: "",
  is_public: true,
  require_id_verification: false,
};

export function useCreateEvent() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<ActivityCategory[]>([]);
  const [formData, setFormData] = useState<NewEventInput>(defaultFormData);

  useEffect(() => {
    const init = async () => {
      const userId = await getCurrentUserId();
      if (!userId) {
        toast({
          title: "Authentication required",
          description: "Please sign in to create events",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }

      try {
        const data = await fetchActivityCategories();
        setCategories(data);
      } catch {
        // categories load failure is non-fatal
      }
    };
    void init();
  }, [navigate, toast]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      await createEvent(userId, formData);

      toast({
        title: "Event created!",
        description: "Your event has been published",
      });
      navigate("/events");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast({
        title: "Error creating event",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [formData, navigate, toast]);

  return {
    loading,
    categories,
    formData,
    setFormData,
    handleSubmit,
  };
}
