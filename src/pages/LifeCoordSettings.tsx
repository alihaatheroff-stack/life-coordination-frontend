import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { profileApi, readProfileExtras } from "@/lib/api";
import { ArrowLeft, Save } from "lucide-react";

const LifeCoordSettings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState('neutral');
  const [reason, setReason] = useState('');
  const [growthStage, setGrowthStage] = useState('groundwork');
  const [aiEnabled, setAiEnabled] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState('gemini');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      if (!isAuthenticated) {
        navigate('/auth');
        return;
      }

      const { data } = await profileApi.get();
      const prefs = readProfileExtras(data, "wlbPreferences");

      if (prefs.state) setState(String(prefs.state));
      if (prefs.reason) setReason(String(prefs.reason));
      if (prefs.growth_stage) setGrowthStage(String(prefs.growth_stage));
      if (prefs.ai_enabled !== undefined) setAiEnabled(Boolean(prefs.ai_enabled));
      if (prefs.selected_provider) setSelectedProvider(String(prefs.selected_provider));
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const saveSettings = async () => {
    setLoading(true);
    try {
      if (!isAuthenticated) throw new Error('Not authenticated');

      await profileApi.update({
        wlbPreferences: {
          extra: {
            state,
            reason,
            growth_stage: growthStage,
            ai_enabled: aiEnabled,
            selected_provider: selectedProvider,
          },
        },
      });

      toast({
        title: "Success",
        description: "Your settings have been saved",
      });
      
      navigate('/life-coord');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: "Error",
        description: "Failed to save settings",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout>
      <div className="container max-w-3xl mx-auto p-6 space-y-6">
        <Button variant="ghost" onClick={() => navigate('/life-coord')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Hub
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Life Coordination Settings</CardTitle>
            <CardDescription>Customize your AI experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Current State */}
            <div className="space-y-3">
              <Label>Current Spiritual State</Label>
              <RadioGroup value={state} onValueChange={setState}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="thriving" id="thriving" />
                  <Label htmlFor="thriving">🌟 Thriving - Experiencing joy and spiritual growth</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="persevering" id="persevering" />
                  <Label htmlFor="persevering">💪 Persevering - Pushing through challenges with faith</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="neutral" id="neutral" />
                  <Label htmlFor="neutral">🌱 Neutral - In a steady, consistent place</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="challenged" id="challenged" />
                  <Label htmlFor="challenged">🙏 Challenged - Facing difficulties and seeking support</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Reason/Focus */}
            <div className="space-y-3">
              <Label htmlFor="reason">Current Focus (Optional)</Label>
              <Textarea
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g., Recovering from addiction, Building prayer habits, Exploring faith..."
                rows={3}
              />
            </div>

            {/* Growth Stage */}
            <div className="space-y-3">
              <Label>Growth Stage</Label>
              <RadioGroup value={growthStage} onValueChange={setGrowthStage}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="groundwork" id="groundwork" />
                  <Label htmlFor="groundwork">🌱 Groundwork - Just beginning the journey</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="seedling" id="seedling" />
                  <Label htmlFor="seedling">💚 Seedling - Early growth and discovery</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="rooting" id="rooting" />
                  <Label htmlFor="rooting">🌳 Rooting - Establishing strong foundations</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="branching" id="branching" />
                  <Label htmlFor="branching">✨ Branching - Reaching out and growing in multiple areas</Label>
                </div>
              </RadioGroup>
            </div>

            {/* AI Controls */}
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="ai-enabled">Enable AI Features</Label>
                  <p className="text-sm text-muted-foreground">Turn AI assistance on or off</p>
                </div>
                <Switch
                  id="ai-enabled"
                  checked={aiEnabled}
                  onCheckedChange={setAiEnabled}
                />
              </div>

              {aiEnabled && (
                <div className="space-y-3">
                  <Label>AI Provider</Label>
                  <RadioGroup value={selectedProvider} onValueChange={setSelectedProvider}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="gemini" id="gemini" />
                      <Label htmlFor="gemini">Gemini (Recommended, Free)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="openai" id="openai" />
                      <Label htmlFor="openai">OpenAI GPT</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="deepseek" id="deepseek" />
                      <Label htmlFor="deepseek">DeepSeek</Label>
                    </div>
                  </RadioGroup>
                </div>
              )}
            </div>

            <Button onClick={saveSettings} disabled={loading} className="w-full">
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Save Settings'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default LifeCoordSettings;