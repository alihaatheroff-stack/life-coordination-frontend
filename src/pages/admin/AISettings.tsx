import { AdminLayout } from "./AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { useAISettings } from "@/hooks/admin/useAISettings";

const AISettings = () => {
  const {
    config,
    setConfig,
    loading,
    saving,
    testing,
    testResult,
    loadSettings,
    saveSettings,
    testConnection,
  } = useAISettings();

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-full">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold">AI Configuration</h1>
          <p className="text-muted-foreground">Configure AI providers and features</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>AI Provider</CardTitle>
            <CardDescription>
              Select and configure your AI provider for platform features
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Provider</Label>
              <Select
                value={config.provider}
                onValueChange={(value) => setConfig({ ...config, provider: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lovable">Lovable AI (Recommended)</SelectItem>
                  <SelectItem value="deepseek">DeepSeek</SelectItem>
                  <SelectItem value="openai">OpenAI</SelectItem>
                  <SelectItem value="anthropic">Anthropic</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Lovable AI provides seamless integration without API keys
              </p>
            </div>

            {config.provider === "deepseek" && (
              <>
                <div className="space-y-2">
                  <Label>DeepSeek API Key</Label>
                  <div className="flex gap-2">
                    <Input
                      type="password"
                      placeholder="sk-..."
                      value={config.apiKey || ""}
                      onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                    />
                    <Button
                      variant="outline"
                      onClick={testConnection}
                      disabled={testing}
                    >
                      {testing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : testResult === "success" ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : testResult === "error" ? (
                        <XCircle className="h-4 w-4 text-red-500" />
                      ) : (
                        "Test"
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Your API key is encrypted and never exposed to the client
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Model</Label>
                  <Select
                    value={config.model || "deepseek-chat"}
                    onValueChange={(value) => setConfig({ ...config, model: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="deepseek-chat">deepseek-chat</SelectItem>
                      <SelectItem value="deepseek-coder">deepseek-coder</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Temperature: {config.temperature || 0.7}</Label>
                  <Slider
                    value={[config.temperature || 0.7]}
                    onValueChange={([value]) => setConfig({ ...config, temperature: value })}
                    min={0}
                    max={1}
                    step={0.1}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground">
                    Controls randomness. Lower is more focused, higher is more creative.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Max Tokens</Label>
                  <Input
                    type="number"
                    value={config.maxTokens || 2000}
                    onChange={(e) => setConfig({ ...config, maxTokens: parseInt(e.target.value) })}
                    min={100}
                    max={8000}
                  />
                  <p className="text-xs text-muted-foreground">
                    Maximum length of AI responses
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Features</CardTitle>
            <CardDescription>
              Enable or disable AI-powered features across the platform
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Life Coordinator</Label>
                <p className="text-sm text-muted-foreground">AI-powered life coordination assistance</p>
              </div>
              <Switch
                checked={config.features.lifeCoordinator}
                onCheckedChange={(checked) =>
                  setConfig({
                    ...config,
                    features: { ...config.features, lifeCoordinator: checked },
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Content Moderation</Label>
                <p className="text-sm text-muted-foreground">Automated content flagging and analysis</p>
              </div>
              <Switch
                checked={config.features.contentModeration}
                onCheckedChange={(checked) =>
                  setConfig({
                    ...config,
                    features: { ...config.features, contentModeration: checked },
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Chatbot Support</Label>
                <p className="text-sm text-muted-foreground">AI assistant for user questions</p>
              </div>
              <Switch
                checked={config.features.chatbot}
                onCheckedChange={(checked) =>
                  setConfig({
                    ...config,
                    features: { ...config.features, chatbot: checked },
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Emotional Analysis</Label>
                <p className="text-sm text-muted-foreground">Analyze emotional tone in communications</p>
              </div>
              <Switch
                checked={config.features.emotionalAnalysis}
                onCheckedChange={(checked) =>
                  setConfig({
                    ...config,
                    features: { ...config.features, emotionalAnalysis: checked },
                  })
                }
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={loadSettings}>
            Reset
          </Button>
          <Button onClick={saveSettings} disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Configuration"
            )}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AISettings;
