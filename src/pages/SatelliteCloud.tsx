import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Satellite, Cloud, Shield, Zap, Globe, Server } from "lucide-react";

export default function SatelliteCloud() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Satellite + Edge Cloud</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Independent infrastructure that powers full-platform sync, GPS, and routing without Big Tech dependency
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="p-6 bg-background rounded-full">
                <Satellite className="h-16 w-16 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-2">Truly Independent Infrastructure</h2>
                <p className="text-lg text-muted-foreground">
                  Our satellite and edge cloud network operates completely independently from 
                  Big Tech giants. Your data, your control, your freedom.
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Satellite className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Satellite Network</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Global coverage through our own satellite constellation
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  <span>Worldwide connectivity</span>
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>Encrypted transmissions</span>
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span>Low-latency communication</span>
                </li>
                <li className="flex items-center gap-2">
                  <Server className="h-5 w-5 text-primary" />
                  <span>Independent from Big Tech</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Cloud className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Edge Cloud</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Distributed computing at the edge for maximum performance
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span>Ultra-fast processing</span>
                </li>
                <li className="flex items-center gap-2">
                  <Server className="h-5 w-5 text-primary" />
                  <span>Decentralized storage</span>
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>Enhanced security</span>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  <span>Regional data centers</span>
                </li>
              </ul>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Data Sovereignty</h3>
              <p className="text-sm text-muted-foreground">
                Your data never touches Big Tech servers or surveillance systems
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Zap className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">High Performance</h3>
              <p className="text-sm text-muted-foreground">
                Edge computing delivers lightning-fast response times globally
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Globe className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Global Coverage</h3>
              <p className="text-sm text-muted-foreground">
                Satellite network ensures connectivity anywhere on Earth
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20 mb-8">
            <h3 className="text-2xl font-bold mb-4">Platform Capabilities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded mt-1">
                  <Server className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Full Platform Sync</h4>
                  <p className="text-sm text-muted-foreground">
                    Seamless synchronization across all your devices and services
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded mt-1">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Independent GPS</h4>
                  <p className="text-sm text-muted-foreground">
                    Navigation and location services free from Big Tech control
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded mt-1">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Smart Routing</h4>
                  <p className="text-sm text-muted-foreground">
                    Intelligent traffic routing optimized for speed and privacy
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded mt-1">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Encrypted Everything</h4>
                  <p className="text-sm text-muted-foreground">
                    End-to-end encryption for all data and communications
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Faith-Based Infrastructure</h3>
            <p className="text-muted-foreground mb-4">
              Our satellite and edge cloud infrastructure is built on principles of data sovereignty, 
              user privacy, and community trust. We believe technology should serve people, not 
              exploit them. By building our own independent infrastructure, we ensure that your 
              digital life remains truly yours—free from Big Tech surveillance, data mining, and control.
            </p>
            <Button size="lg" className="gap-2">
              <Satellite className="h-5 w-5" />
              Learn More About Our Technology
            </Button>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
