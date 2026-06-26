import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Users, Video, Mic, MicOff, PhoneOff } from "lucide-react";
import { useState } from "react";

export default function ConferenceCalling() {
  const [isMuted, setIsMuted] = useState(false);

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Conference Calling</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Host multi-person voice calls with verified community members
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            <div className="flex items-center justify-center mb-8">
              <div className="p-6 bg-primary/10 rounded-full">
                <Phone className="h-16 w-16 text-primary" />
              </div>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Start a Conference Call</h2>
              <p className="text-muted-foreground">
                Invite up to 50 verified participants for high-quality voice conferencing
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 border-2">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-6 w-6 text-primary" />
                  <h3 className="font-semibold">Group Calling</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Host calls with multiple participants simultaneously
                </p>
                <ul className="text-sm space-y-2">
                  <li>• Up to 50 participants</li>
                  <li>• ID-verified users only</li>
                  <li>• High-quality audio</li>
                </ul>
              </Card>

              <Card className="p-6 border-2">
                <div className="flex items-center gap-3 mb-4">
                  <Video className="h-6 w-6 text-primary" />
                  <h3 className="font-semibold">Video Option</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Enable video for face-to-face interaction
                </p>
                <ul className="text-sm space-y-2">
                  <li>• Optional video sharing</li>
                  <li>• Screen sharing</li>
                  <li>• Recording available</li>
                </ul>
              </Card>
            </div>

            <div className="flex gap-4 justify-center">
              <Button size="lg" className="gap-2">
                <Phone className="h-5 w-5" />
                Start Audio Call
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Video className="h-5 w-5" />
                Start Video Call
              </Button>
            </div>

            <div className="flex gap-4 justify-center mt-6">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>
              <Button variant="destructive" size="icon">
                <PhoneOff className="h-5 w-5" />
              </Button>
            </div>
          </Card>

          <Card className="mt-8 p-6 bg-primary/5 border-primary/20">
            <h3 className="text-xl font-bold mb-2">Faith-Centered Communication</h3>
            <p className="text-muted-foreground">
              All conference calls are moderated and follow community guidelines. 
              Connect with verified believers in a safe, respectful environment.
            </p>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
