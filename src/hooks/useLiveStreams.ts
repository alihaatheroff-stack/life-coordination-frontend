import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "@/hooks/use-toast";
import {
  type LiveStream,
  fetchLiveStreams,
  subscribeToLiveStreamChanges,
} from "@/services/liveStreamsApi";

export function useLiveStreams() {
  const [streams, setStreams] = useState<LiveStream[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("live");

  const loadStreams = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchLiveStreams(activeTab);
      setStreams(data);
    } catch (error) {
      console.error("Error loading streams:", error);
      toast({ title: "Failed to load streams", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    void loadStreams();

    const unsubscribe = subscribeToLiveStreamChanges(() => {
      void loadStreams();
    });

    return unsubscribe;
  }, [loadStreams]);

  const filteredStreams = useMemo(
    () =>
      streams.filter((stream) => {
        if (!searchQuery) return true;
        return stream.title.toLowerCase().includes(searchQuery.toLowerCase());
      }),
    [streams, searchQuery]
  );

  return {
    streams: filteredStreams,
    loading,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
  };
}
