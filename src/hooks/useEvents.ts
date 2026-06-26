import { useCallback, useEffect, useMemo, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { type Event, fetchUpcomingEvents } from "@/services/eventsApi";

export function useEvents() {
  const { toast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const loadEvents = useCallback(async () => {
    try {
      const data = await fetchUpcomingEvents();
      setEvents(data);
    } catch {
      toast({
        title: "Error loading events",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  const filteredEvents = useMemo(() => events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" ||
                           event.activity_categories.name.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  }), [events, searchTerm, selectedCategory]);

  const getAttendeeCount = useCallback((event: Event) => {
    return event.event_rsvps.filter((rsvp) => rsvp.status === "going").length;
  }, []);

  return {
    events,
    loading,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    filteredEvents,
    getAttendeeCount,
  };
}
