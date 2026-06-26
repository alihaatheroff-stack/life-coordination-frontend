import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  type EmotionalEvent,
  type ListenInSettings,
  fetchEmotionalEvents,
  fetchListenInSettings,
  getCurrentUserId,
  saveListenInSettings,
} from "@/services/listenInApi";

const DEFAULT_SETTINGS: ListenInSettings = {
  enabled: false,
  analyze_messages: true,
  analyze_posts: true,
  analyze_comments: true,
  receive_check_ins: true,
  notify_on_positive: false,
  intervention_frequency_hours: 24,
};

export function useListenIn() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<ListenInSettings>(DEFAULT_SETTINGS);
  const [recentEvents, setRecentEvents] = useState<EmotionalEvent[]>([]);

  const loadData = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        navigate("/auth");
        return;
      }

      const [settingsData, events] = await Promise.all([
        fetchListenInSettings(userId),
        fetchEmotionalEvents(userId),
      ]);

      if (settingsData) {
        setSettings(settingsData);
      }
      setRecentEvents(events);
    } catch (error) {
      console.error("Error fetching settings:", error);
      toast({
        title: "Error",
        description: "Failed to load settings",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [navigate, toast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const saveSettings = useCallback(async () => {
    setSaving(true);
    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      await saveListenInSettings(userId, settings);

      toast({
        title: "Settings Saved",
        description: settings.enabled
          ? "Listen-In emotional analysis is now active"
          : "Listen-In has been disabled",
      });
    } catch (error) {
      console.error("Error saving settings:", error);
      toast({
        title: "Error",
        description: "Failed to save settings",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  }, [settings, toast]);

  return {
    loading,
    saving,
    settings,
    setSettings,
    recentEvents,
    saveSettings,
  };
}
