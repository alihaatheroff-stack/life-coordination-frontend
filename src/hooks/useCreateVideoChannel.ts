import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import { createVideoChannel } from "@/services/videosApi";

export function useCreateVideoChannel() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    channelName: "",
    handle: "",
    description: "",
  });
  const [searchQuery, setSearchQuery] = useState("");

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);

      try {
        const userId = await getCurrentUserId();

        if (!userId) {
          navigate("/auth");
          return;
        }

        const { error } = await createVideoChannel(userId, {
          channelName: formData.channelName,
          handle: formData.handle,
          description: formData.description,
        });

        if (error) {
          if (error.code === "23505") {
            toast({
              title: "Handle already taken",
              description: "Please choose a different channel handle",
              variant: "destructive",
            });
          } else {
            throw error;
          }
          return;
        }

        toast({ title: "Channel created successfully!" });
        navigate("/videos/upload");
      } catch (error: unknown) {
        console.error("Error creating channel:", error);
        toast({
          title: "Failed to create channel",
          description:
            error instanceof Error ? error.message : "Unknown error",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    },
    [formData, navigate, toast]
  );

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (searchQuery.trim()) {
        navigate(`/videos?search=${encodeURIComponent(searchQuery)}`);
      }
    },
    [navigate, searchQuery]
  );

  return {
    loading,
    formData,
    setFormData,
    searchQuery,
    setSearchQuery,
    handleSubmit,
    handleSearch,
  };
}
