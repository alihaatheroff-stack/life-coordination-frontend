import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchPublicVideos, type VideoListItem } from "@/services/videosApi";

export const MOCK_FEATURED_VIDEOS: VideoListItem[] = [
  {
    id: "mock1",
    title: "Worship Night Live 2024",
    description: "Join us for an evening of worship",
    thumbnail_url: "/images/worship-space.jpg",
    view_count: 12543,
    created_at: new Date().toISOString(),
    video_channels: { channel_name: "Worship Central", avatar_url: null },
  },
  {
    id: "mock2",
    title: "Understanding Grace - Part 1",
    description: "A deep dive into God's grace",
    thumbnail_url: "/images/bible-study.jpg",
    view_count: 8721,
    created_at: new Date().toISOString(),
    video_channels: { channel_name: "Bible Study TV", avatar_url: null },
  },
  {
    id: "mock3",
    title: "Testimony: From Darkness to Light",
    description: "A powerful testimony of transformation",
    thumbnail_url: "/images/jesus-walking.jpg",
    view_count: 5432,
    created_at: new Date().toISOString(),
    video_channels: { channel_name: "Gospel Network", avatar_url: null },
  },
];

export function useVideos() {
  const [videos, setVideos] = useState<VideoListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const loadVideos = useCallback(async () => {
    try {
      const data = await fetchPublicVideos();
      setVideos(data);
    } catch (error) {
      console.error("Error fetching videos:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadVideos();
  }, [loadVideos]);

  const filteredVideos = useMemo(
    () =>
      videos.filter((video) =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [videos, searchQuery]
  );

  const featuredVideos = useMemo(
    () => (filteredVideos.length > 0 ? filteredVideos : MOCK_FEATURED_VIDEOS),
    [filteredVideos]
  );

  return {
    videos,
    loading,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    filteredVideos,
    featuredVideos,
  };
}
