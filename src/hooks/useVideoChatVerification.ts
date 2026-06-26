import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { fetchUserVerification, getCurrentUserId } from "@/services/videoChatApi";

export function useVideoChatVerification() {
  const { toast } = useToast();

  useEffect(() => {
    void (async () => {
      const userId = await getCurrentUserId();
      if (!userId) return;

      const verification = await fetchUserVerification(userId);
      if (!verification) {
        toast({
          title: "Verification Required",
          description: "Please complete identity verification to use video chat.",
          variant: "destructive",
        });
      }
    })();
  }, [toast]);
}
