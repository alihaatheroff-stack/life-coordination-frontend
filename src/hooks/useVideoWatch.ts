import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type VideoDetail,
  type RelatedVideo,
  fetchVideoById,
  fetchRelatedVideos,
  trackVideoView,
  checkVideoLike,
  toggleVideoLike,
  checkChannelSubscription,
  toggleChannelSubscription,
} from "@/services/videosApi";

function createDemoVideo(id: string): VideoDetail {
  return {
    id: id || "demo",
    title: "Welcome to JesusTV - Faith & Community Platform",
    description:
      "Welcome to JesusTV, your destination for faith-based content, worship, and community connection. Subscribe to stay updated with our latest videos.",
    video_url:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail_url: null,
    view_count: 15420,
    like_count: 892,
    created_at: new Date().toISOString(),
    tags: ["welcome", "faith", "community", "worship"],
    video_channels: {
      id: "demo-channel",
      channel_name: "JesusTV Official",
      avatar_url: null,
      subscriber_count: 12500,
    },
  };
}

const MOCK_SUGGESTED_VIDEOS = [
  {
    id: "1",
    title: "Faith Journey Documentary",
    channel: "Faith Channel",
    views: "125K",
    thumbnail: null,
  },
  {
    id: "2",
    title: "Morning Worship Session",
    channel: "Worship Live",
    views: "89K",
    thumbnail: null,
  },
  {
    id: "3",
    title: "Bible Study: Book of John",
    channel: "Scripture Study",
    views: "234K",
    thumbnail: null,
  },
  {
    id: "4",
    title: "Community Outreach Event",
    channel: "Community TV",
    views: "45K",
    thumbnail: null,
  },
  {
    id: "5",
    title: "Gospel Music Compilation",
    channel: "Gospel Hits",
    views: "567K",
    thumbnail: null,
  },
  {
    id: "6",
    title: "Youth Ministry Conference",
    channel: "Youth Network",
    views: "78K",
    thumbnail: null,
  },
];

export function useVideoWatch(videoId: string | undefined) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [video, setVideo] = useState<VideoDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const [isLiked, setIsLiked] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [relatedVideos, setRelatedVideos] = useState<RelatedVideo[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const loadVideo = useCallback(async () => {
    if (!videoId) return;

    const demoVideo = createDemoVideo(videoId);

    try {
      const data = await fetchVideoById(videoId);

      if (!data) {
        setVideo(demoVideo);
        setLoading(false);
        return;
      }

      setVideo(data);

      const userId = await getCurrentUserId();
      if (userId) {
        const liked = await checkVideoLike(videoId, userId);
        setIsLiked(liked);

        const subscribed = await checkChannelSubscription(
          data.video_channels.id,
          userId
        );
        setIsSubscribed(subscribed);
      }
    } catch (error) {
      console.error("Error fetching video:", error);
      setVideo(demoVideo);
    } finally {
      setLoading(false);
    }
  }, [videoId]);

  const loadRelatedVideos = useCallback(async () => {
    if (!videoId) return;

    try {
      const data = await fetchRelatedVideos(videoId);
      setRelatedVideos(data);
    } catch (error) {
      console.error("Error fetching related videos:", error);
    }
  }, [videoId]);

  const recordView = useCallback(async () => {
    if (!videoId) return;

    try {
      const userId = await getCurrentUserId();
      await trackVideoView(videoId, userId);
    } catch (error) {
      console.error("Error tracking view:", error);
    }
  }, [videoId]);

  useEffect(() => {
    if (videoId) {
      void loadVideo();
      void recordView();
      void loadRelatedVideos();
    }
  }, [videoId, loadVideo, recordView, loadRelatedVideos]);

  const handleLike = useCallback(async () => {
    if (!videoId) return;

    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        toast({ title: "Please sign in to like videos" });
        return;
      }

      await toggleVideoLike(videoId, userId, isLiked);
      setIsLiked(!isLiked);
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  }, [videoId, isLiked, toast]);

  const handleSubscribe = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        toast({ title: "Please sign in to subscribe" });
        return;
      }

      if (!video) return;

      await toggleChannelSubscription(
        video.video_channels.id,
        userId,
        isSubscribed
      );
      setIsSubscribed(!isSubscribed);
    } catch (error) {
      console.error("Error toggling subscription:", error);
    }
  }, [video, isSubscribed, toast]);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (searchQuery.trim()) {
        navigate(`/videos?search=${encodeURIComponent(searchQuery)}`);
      }
    },
    [navigate, searchQuery]
  );

  const suggestedVideos =
    relatedVideos.length > 0 ? relatedVideos : MOCK_SUGGESTED_VIDEOS;

  return {
    video,
    loading,
    comment,
    setComment,
    isLiked,
    isSubscribed,
    suggestedVideos,
    searchQuery,
    setSearchQuery,
    handleLike,
    handleSubscribe,
    handleSearch,
  };
}
