import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { isAuthenticated, profileApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, Settings, Info, Heart, Sprout, TreeDeciduous, Sparkles, Brain } from "lucide-react";

const LifeCoordinationHub = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userState, setUserState] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserState();
  }, []);

  const fetchUserState = async () => {
    try {
      if (!isAuthenticated()) {
        navigate("/auth");
        return;
      }

      const { data: profile } = await profileApi.get();
      const demographics = (profile?.demographics ?? {}) as Record<string, string>;

      setUserState({
        state: (demographics.currentState ?? profile?.currentState ?? "neutral")
          .toString()
          .toLowerCase(),
        reason: profile?.missionStatement ?? "",
        growth_stage: profile?.growthStage ?? "groundwork",
        ai_enabled: profile?.chatAnalysisConsent ?? true,
        selected_provider: profile?.selectedProvider ?? "gemini",
        last_check_in: profile?.lastCheckIn ?? null,
      });
    } catch (error) {
      console.error("Error fetching user state:", error);
      setUserState({
        state: "neutral",
        growth_stage: "groundwork",
        ai_enabled: true,
        selected_provider: "gemini",
      });
      toast({
        title: "Error",
        description: "Failed to load your profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStateIcon = (state: string) => {
    switch (state) {
      case 'thriving': return '🌟';
      case 'persevering': return '💪';
      case 'neutral': return '🌱';
      case 'challenged': return '🙏';
      default: return '✨';
    }
  };

  const getGrowthIcon = (stage: string) => {
    switch (stage) {
      case 'groundwork': return <Sprout className="w-6 h-6" />;
      case 'seedling': return <Heart className="w-6 h-6" />;
      case 'rooting': return <TreeDeciduous className="w-6 h-6" />;
      case 'branching': return <Sparkles className="w-6 h-6" />;
      default: return <Sprout className="w-6 h-6" />;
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
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Life Coordination AI
          </h1>
          <p className="text-muted-foreground">
            Your personalized spiritual companion on the journey
          </p>
        </div>

        {/* Current State Card */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-3xl">{getStateIcon(userState?.state || 'neutral')}</span>
              Your Current State: {userState?.state?.charAt(0).toUpperCase() + userState?.state?.slice(1)}
            </CardTitle>
            <CardDescription>
              {userState?.reason && `Focus: ${userState.reason}`}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-2">Growth Stage</p>
                <div className="flex items-center gap-2">
                  {getGrowthIcon(userState?.growth_stage || 'groundwork')}
                  <span className="font-medium capitalize">{userState?.growth_stage}</span>
                </div>
              </div>
              <Button onClick={() => navigate('/life-coord/settings')}>
                Update State
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/life-coord/chat')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                AI Chat
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Talk with your personalized AI companion
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/life-coord/listen-in')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Listen-In
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Emotional intelligence & proactive care
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/life-coord/settings')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Customize your AI experience
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/life-coord/info')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="w-5 h-5" />
                About
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Learn how AI supports your journey
              </p>
            </CardContent>
          </Card>
        </div>

        {/* AI Status */}
        {userState?.ai_enabled && (
          <Card className="bg-accent/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-green-500/10 text-green-600">
                    AI Active
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Using: {userState.selected_provider || 'Gemini'}
                  </span>
                </div>
                {userState.last_check_in && (
                  <span className="text-sm text-muted-foreground">
                    Last check-in: {new Date(userState.last_check_in).toLocaleDateString()}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </PageLayout>
  );
};

export default LifeCoordinationHub;