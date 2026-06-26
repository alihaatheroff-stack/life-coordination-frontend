import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Monitor, Shield, Zap, Lock, Key } from "lucide-react";
import { useState } from "react";

export default function RemoteAccess() {
  const [accessCode, setAccessCode] = useState("");

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Remote Access Tool</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Device-to-device control with fatherly-driven security values
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 border-2 border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Monitor className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Connect to Device</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Enter an access code to connect to another device
              </p>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Access Code</label>
                  <Input
                    placeholder="Enter 9-digit code"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    maxLength={9}
                  />
                </div>
                <Button size="lg" className="w-full">Connect</Button>
              </div>
            </Card>

            <Card className="p-8 border-2 border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Key className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">Share My Device</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Generate a secure code for others to access your device
              </p>
              <div className="space-y-4">
                <div className="bg-muted p-6 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground mb-2">Your Access Code</p>
                  <p className="text-3xl font-bold tracking-wider">123 456 789</p>
                </div>
                <Button size="lg" variant="outline" className="w-full">Generate New Code</Button>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="font-bold mb-2">End-to-End Encryption</h3>
              <p className="text-sm text-muted-foreground">
                All remote sessions are fully encrypted for maximum security
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="font-bold mb-2">Fast Performance</h3>
              <p className="text-sm text-muted-foreground">
                Low latency remote control with optimized connection
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Lock className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="font-bold mb-2">Verified Users</h3>
              <p className="text-sm text-muted-foreground">
                Only ID-verified community members can use remote access
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Fatherly-Driven Security Values</h3>
            <p className="text-muted-foreground mb-4">
              Our remote access tool is built with the highest security standards and biblical 
              principles. We ensure that every connection is safe, monitored, and respects the 
              privacy and trust of our community members.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>ID verification required for all users</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Session logging and monitoring</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>One-time access codes</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Community accountability</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
