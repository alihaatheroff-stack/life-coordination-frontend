import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  type Instructor,
  fetchInstructors,
  getCurrentUserId,
} from "@/services/instructorsApi";

export function useInstructors() {
  const { toast } = useToast();
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const data = await fetchInstructors();
        setInstructors(data);
      } catch (error) {
        console.error("Error loading instructors:", error);
        toast({
          title: "Error",
          description: "Failed to load instructors",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    })();
  }, [toast]);

  const bookInstructor = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        toast({
          title: "Authentication required",
          description: "Please sign in to book an instructor",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Booking Feature",
        description: "Booking system will be integrated soon!",
      });
    } catch (error) {
      console.error("Error:", error);
    }
  }, [toast]);

  return { instructors, loading, bookInstructor };
}
