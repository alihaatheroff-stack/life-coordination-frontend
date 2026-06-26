import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type VideoChannel,
  fetchUserChannel,
  parseVideoUrl,
  getVideoThumbnail,
  uploadVideoFile,
  uploadThumbnailFile,
  insertVideo,
} from "@/services/videosApi";

export const PLATFORM_ICONS: Record<string, string> = {
  youtube: "🎬 YouTube",
  vimeo: "🎥 Vimeo",
  dailymotion: "📺 Dailymotion",
  facebook: "📘 Facebook",
};

export function useVideoUpload() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [channel, setChannel] = useState<VideoChannel | null>(null);
  const [uploadMode, setUploadMode] = useState<"file" | "url">("url");
  const [externalUrl, setExternalUrl] = useState("");
  const [parsedVideo, setParsedVideo] = useState<{
    platform: string;
    videoId: string;
  } | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    tags: "",
    visibility: "public",
  });
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const checkChannel = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();

      if (!userId) {
        navigate("/auth");
        return;
      }

      const channelData = await fetchUserChannel(userId);

      if (!channelData) {
        navigate("/videos/create-channel");
        return;
      }

      setChannel(channelData);
    } catch (error) {
      console.error("Error checking channel:", error);
    }
  }, [navigate]);

  useEffect(() => {
    void checkChannel();
  }, [checkChannel]);

  useEffect(() => {
    if (externalUrl) {
      setParsedVideo(parseVideoUrl(externalUrl));
    } else {
      setParsedVideo(null);
    }
  }, [externalUrl]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (uploadMode === "file" && !videoFile) {
        toast({ title: "Please select a video file", variant: "destructive" });
        return;
      }

      if (uploadMode === "url" && !parsedVideo) {
        toast({
          title: "Please enter a valid video URL",
          variant: "destructive",
        });
        return;
      }

      if (!formData.title.trim()) {
        toast({ title: "Please enter a title", variant: "destructive" });
        return;
      }

      setUploading(true);

      try {
        const userId = await getCurrentUserId();
        if (!userId) throw new Error("Not authenticated");
        if (!channel) throw new Error("No channel");

        let videoUrl = "";
        let thumbnailUrl: string | null = null;
        let videoSource = "upload";
        let externalVideoId: string | null = null;
        let externalPlatform: string | null = null;
        let externalUrlValue: string | null = null;

        if (uploadMode === "url" && parsedVideo) {
          videoSource = parsedVideo.platform;
          externalVideoId = parsedVideo.videoId;
          externalPlatform = parsedVideo.platform;
          externalUrlValue = externalUrl;
          thumbnailUrl = getVideoThumbnail(
            parsedVideo.platform,
            parsedVideo.videoId
          );
        } else if (uploadMode === "file" && videoFile) {
          videoUrl = await uploadVideoFile(userId, videoFile);

          if (thumbnailFile) {
            thumbnailUrl = await uploadThumbnailFile(userId, thumbnailFile);
          }
        }

        const videoData = await insertVideo({
          channelId: channel.id,
          title: formData.title,
          description: formData.description,
          category: formData.category,
          tags: formData.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
          visibility: formData.visibility,
          videoUrl: videoUrl || null,
          thumbnailUrl,
          videoSource,
          externalUrl: externalUrlValue,
          externalVideoId,
          externalPlatform,
        });

        toast({ title: "Video added successfully!" });
        navigate(`/videos/watch/${videoData.id}`);
      } catch (error: unknown) {
        console.error("Upload error:", error);
        toast({
          title: "Upload failed",
          description: error instanceof Error ? error.message : "Unknown error",
          variant: "destructive",
        });
      } finally {
        setUploading(false);
      }
    },
    [
      uploadMode,
      videoFile,
      parsedVideo,
      formData,
      channel,
      externalUrl,
      thumbnailFile,
      navigate,
      toast,
    ]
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
    uploading,
    channel,
    uploadMode,
    setUploadMode,
    externalUrl,
    setExternalUrl,
    parsedVideo,
    formData,
    setFormData,
    videoFile,
    setVideoFile,
    thumbnailFile,
    setThumbnailFile,
    searchQuery,
    setSearchQuery,
    handleSubmit,
    handleSearch,
    getVideoThumbnail,
  };
}
