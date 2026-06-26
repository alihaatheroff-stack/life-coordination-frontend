import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Heart, BookOpen, Users } from "lucide-react";

const LifeCoordInfo = () => {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <div className="container max-w-4xl mx-auto p-6 space-y-6">
        <Button variant="ghost" onClick={() => navigate('/life-coord')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Hub
        </Button>

        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">About Life Coordination AI</h1>
          <p className="text-lg text-muted-foreground">
            Your compassionate spiritual companion
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-primary" />
              What the AI Can Do
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>The Life Coordination AI is designed to be your personalized spiritual companion:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide encouragement tailored to your current spiritual state</li>
              <li>Suggest relevant devotionals and scripture</li>
              <li>Offer practical wisdom for daily challenges</li>
              <li>Recommend community connections and support groups</li>
              <li>Help you reflect on your spiritual growth journey</li>
              <li>Pray with you and for you</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary" />
              What the AI Cannot Do
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>While the AI is a powerful tool, it has important limitations:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Cannot replace human pastoral care or professional counseling</li>
              <li>Cannot provide medical, legal, or financial advice</li>
              <li>Cannot make decisions for you about major life choices</li>
              <li>Cannot replace personal prayer and Bible study</li>
              <li>Cannot substitute for real community and fellowship</li>
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              For crisis situations, please contact emergency services or a mental health professional immediately.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              Privacy & Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold">How Your Data is Used</h3>
              <p>Your conversations and spiritual state information are:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Stored securely in your private account</li>
                <li>Used only to personalize your AI experience</li>
                <li>Never shared with third parties</li>
                <li>Never used for advertising</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-semibold">Your Control</h3>
              <p>You have complete control over your data:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Enable or disable AI features at any time</li>
                <li>Choose which AI provider to use</li>
                <li>Update your state and preferences whenever needed</li>
                <li>All conversations remain private to you</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-6 h-6 text-primary" />
              How It Works
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold mb-1">1. You Set Your State</h3>
                <p className="text-sm text-muted-foreground">
                  Tell us where you are: Thriving, Persevering, Neutral, or Challenged
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-1">2. AI Learns Your Context</h3>
                <p className="text-sm text-muted-foreground">
                  The AI uses your state, focus area, and growth stage to personalize responses
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-1">3. You Get Tailored Support</h3>
                <p className="text-sm text-muted-foreground">
                  Receive encouragement, suggestions, and resources specific to your journey
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-1">4. Regular Check-ins</h3>
                <p className="text-sm text-muted-foreground">
                  Optional prompts help you reflect and keep the AI's understanding current
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4 justify-center">
          <Button onClick={() => navigate('/life-coord/chat')} size="lg">
            Start Chatting
          </Button>
          <Button onClick={() => navigate('/life-coord/settings')} variant="outline" size="lg">
            Update Settings
          </Button>
        </div>
      </div>
    </PageLayout>
  );
};

export default LifeCoordInfo;