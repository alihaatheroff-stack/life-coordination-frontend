import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { type Devotional, fetchDevotionals } from "@/services/devotionalsApi";

export function useStepDevotionals() {
  const [devotionals, setDevotionals] = useState<Devotional[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState<string>("all");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [activeType, setActiveType] = useState<"daily" | "weekly">("daily");

  const loadDevotionals = useCallback(async () => {
    try {
      const data = await fetchDevotionals();
      setDevotionals(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load devotionals");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDevotionals();
  }, [loadDevotionals]);

  const topics = useMemo(
    () => Array.from(new Set(devotionals.map((d) => d.topic))).sort(),
    [devotionals]
  );

  const filteredDevotionals = useMemo(() => {
    let filtered = devotionals.filter((d) => d.type === activeType);

    if (selectedState !== "all" && selectedState !== "All States") {
      filtered = filtered.filter((d) => d.state === selectedState);
    }

    if (selectedTopic !== "all") {
      filtered = filtered.filter((d) => d.topic === selectedTopic);
    }

    return filtered;
  }, [devotionals, activeType, selectedState, selectedTopic]);

  return {
    devotionals,
    filteredDevotionals,
    loading,
    selectedState,
    setSelectedState,
    selectedTopic,
    setSelectedTopic,
    activeType,
    setActiveType,
    topics,
  };
}
