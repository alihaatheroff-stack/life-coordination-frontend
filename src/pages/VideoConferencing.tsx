import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, Users, Calendar, Shield, Clock, Sparkles } from "lucide-react";

export default function VideoConferencing() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Video Conferencing</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional video meetings with fatherly-driven values and moderation
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 border-2 border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Video className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Instant Meeting</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Start an immediate video conference with verified community members
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>ID-verified participants only</span>
                </li>
                <li className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Up to 100 participants</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>Faith-centered moderation</span>
                </li>
              </ul>
              <Button size="lg" className="w-full">Start Instant Meeting</Button>
            </Card>

            <Card className="p-8 border-2 border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Schedule Meeting</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Plan and schedule video conferences in advance
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>Calendar integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Send invitations</span>
                </li>
                <li className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-primary" />
                  <span>Recording & transcripts</span>
                </li>
              </ul>
              <Button size="lg" variant="outline" className="w-full">Schedule Meeting</Button>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6">
              <h3 className="font-bold mb-2">Screen Sharing</h3>
              <p className="text-sm text-muted-foreground">
                Share your screen, presentations, and documents with participants
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-bold mb-2">Breakout Rooms</h3>
              <p className="text-sm text-muted-foreground">
                Split into smaller groups for focused discussions and prayer
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-bold mb-2">Meeting Recording</h3>
              <p className="text-sm text-muted-foreground">
                Record meetings for later review and sharing with your community
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Fatherly-Driven Values</h3>
            <p className="text-muted-foreground mb-4">
              Our video conferencing platform is built on biblical principles with active 
              moderation to ensure respectful, purposeful communication. Every meeting space 
              is designed to honor faith, family, and community values.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <li className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Content moderation</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Verified participants</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Safe environment</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Faith-centered guidelines</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
