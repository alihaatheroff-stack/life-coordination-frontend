import { supabase } from "@/integrations/supabase/client";
import { logAdminAction } from "./adminApi";

export interface AIConfig {
  provider: string;
  apiKey?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  enabled: boolean;
  features: {
    lifeCoordinator: boolean;
    contentModeration: boolean;
    chatbot: boolean;
    emotionalAnalysis: boolean;
  };
}

export const DEFAULT_AI_CONFIG: AIConfig = {
  provider: "lovable",
  enabled: true,
  features: {
    lifeCoordinator: true,
    contentModeration: false,
    chatbot: true,
    emotionalAnalysis: true,
  },
};

export async function fetchAIConfig(): Promise<AIConfig> {
  const { data, error } = await supabase
    .from("admin_settings" as any)
    .select("setting_value")
    .eq("setting_key", "ai_config")
    .single();

  if (error && error.code !== "PGRST116") throw error;

  if (data && "setting_value" in data) {
    return data.setting_value as AIConfig;
  }

  return DEFAULT_AI_CONFIG;
}

export async function saveAIConfig(config: AIConfig): Promise<void> {
  const { error } = await supabase.from("admin_settings" as any).upsert({
    setting_key: "ai_config",
    setting_value: config,
    category: "ai",
  });

  if (error) throw error;

  await logAdminAction("Updated AI configuration", "settings", {
    details: { provider: config.provider },
  });
}
