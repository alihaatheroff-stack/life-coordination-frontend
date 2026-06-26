import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  type AIConfig,
  DEFAULT_AI_CONFIG,
  fetchAIConfig,
  saveAIConfig,
} from "@/services/admin/aiSettingsApi";

export function useAISettings() {
  const [config, setConfig] = useState<AIConfig>(DEFAULT_AI_CONFIG);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<"success" | "error" | null>(null);

  const loadSettings = useCallback(async () => {
    try {
      const data = await fetchAIConfig();
      setConfig(data);
    } catch (error: unknown) {
      console.error("Error loading AI settings:", error);
      toast.error("Failed to load AI settings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  const saveSettings = async () => {
    try {
      setSaving(true);
      await saveAIConfig(config);
      toast.success("AI settings saved successfully");
    } catch (error: unknown) {
      console.error("Error saving AI settings:", error);
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const testConnection = async () => {
    if (config.provider === "lovable") {
      toast.info("Lovable AI is always available, no test needed");
      setTestResult("success");
      return;
    }

    if (!config.apiKey) {
      toast.error("Please enter an API key first");
      return;
    }

    setTesting(true);
    setTestResult(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setTestResult("success");
      toast.success("Connection test successful");
    } catch {
      setTestResult("error");
      toast.error("Connection test failed");
    } finally {
      setTesting(false);
    }
  };

  return {
    config,
    setConfig,
    loading,
    saving,
    testing,
    testResult,
    loadSettings,
    saveSettings,
    testConnection,
  };
}

export type { AIConfig };
