import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, Shield, Sparkles, AlertTriangle, TrendingUp, Save } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useListenIn } from "@/hooks/useListenIn";

const ListenInDashboard = () => {
  const navigate = useNavigate();
  const { loading, saving, settings, setSettings, recentEvents, saveSettings } = useListenIn();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'crisis': return 'destructive';
      case 'high': return 'destructive';
      case 'moderate': return 'warning';
      case 'mild': return 'secondary';
      default: return 'outline';
    }
  };

  const getEmotionIcon = (emotion: string) => {
    switch (emotion) {
      case 'joy': return '😊';
      case 'hope': return '🌟';
      case 'sadness': return '😢';
      case 'anger': return '😠';
      case 'fear': return '😰';
      case 'anxiety': return '😟';
      case 'despair': return '😞';
      default: return '😐';
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center min-h-screen">
          <p>Loading...</p>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="container max-w-6xl mx-auto p-6 space-y-6">
        <Button variant="ghost" onClick={() => navigate('/life-coord')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Hub
        </Button>

        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Listen-In Dashboard
          </h1>
          <p className="text-lg text-muted-foreground">
            Emotional Intelligence & Proactive Care
          </p>
        </div>

        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Heart className="w-6 h-6 text-primary" />
                Listen-In Status
              </span>
              <Switch
                checked={settings.enabled}
                onCheckedChange={(checked) => setSettings(s => ({ ...s, enabled: checked }))}
              />
            </CardTitle>
            <CardDescription>
              {settings.enabled 
                ? "AI is actively analyzing your content to offer better support"
                : "Enable to allow AI to understand your emotional well-being"}
            </CardDescription>
          </CardHeader>
          {settings.enabled && (
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="analyze-messages">Analyze Messages</Label>
                  <Switch
                    id="analyze-messages"
                    checked={settings.analyze_messages}
                    onCheckedChange={(checked) => setSettings(s => ({ ...s, analyze_messages: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="analyze-posts">Analyze Posts</Label>
                  <Switch
                    id="analyze-posts"
                    checked={settings.analyze_posts}
                    onCheckedChange={(checked) => setSettings(s => ({ ...s, analyze_posts: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="analyze-comments">Analyze Comments</Label>
                  <Switch
                    id="analyze-comments"
                    checked={settings.analyze_comments}
                    onCheckedChange={(checked) => setSettings(s => ({ ...s, analyze_comments: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="receive-check-ins">Receive Check-ins</Label>
                  <Switch
                    id="receive-check-ins"
                    checked={settings.receive_check_ins}
                    onCheckedChange={(checked) => setSettings(s => ({ ...s, receive_check_ins: checked }))}
                  />
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <Label>Check-in Frequency (hours between interventions)</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    value={[settings.intervention_frequency_hours]}
                    onValueChange={([value]) => setSettings(s => ({ ...s, intervention_frequency_hours: value }))}
                    min={1}
                    max={72}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm font-medium w-16 text-right">
                    {settings.intervention_frequency_hours}h
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Minimum time between proactive check-ins to avoid overwhelming you
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <Label htmlFor="positive-notifications">Celebrate Positive Moments</Label>
                  <p className="text-xs text-muted-foreground">Get notifications when AI detects joy or hope</p>
                </div>
                <Switch
                  id="positive-notifications"
                  checked={settings.notify_on_positive}
                  onCheckedChange={(checked) => setSettings(s => ({ ...s, notify_on_positive: checked }))}
                />
              </div>
            </CardContent>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
              <div className="text-sm">
                <strong>Your data stays private:</strong> Emotional analysis is used only to support you and is never shared or used for advertising.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
              <div className="text-sm">
                <strong>You have full control:</strong> Disable Listen-In anytime, and all analysis stops immediately.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 mt-1 text-destructive flex-shrink-0" />
              <div className="text-sm">
                <strong>Crisis detection:</strong> If language indicating severe self-harm is detected, a moderator may be alerted to offer immediate help.
              </div>
            </div>
          </CardContent>
        </Card>

        {settings.enabled && recentEvents.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Recent Emotional Analysis
              </CardTitle>
              <CardDescription>
                Your recent emotional patterns (last 10 entries)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-3 rounded-lg bg-accent/5 border">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-2xl">{getEmotionIcon(event.detected_emotion)}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium capitalize">{event.detected_emotion}</p>
                        <p className="text-xs text-muted-foreground">
                          {event.content_preview.substring(0, 80)}...
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getSeverityColor(event.severity) as "destructive" | "secondary" | "outline"}>
                        {event.severity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(event.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Button onClick={() => void saveSettings()} disabled={saving} className="w-full" size="lg">
          <Save className="w-4 h-4 mr-2" />
          {saving ? 'Saving...' : 'Save Settings'}
        </Button>
      </div>
    </PageLayout>
  );
};

export default ListenInDashboard;
