import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smartphone, Tablet, Watch, Laptop, Wifi, Navigation } from "lucide-react";

export default function Gadgets() {
  const devices = [
    {
      icon: Smartphone,
      name: "LC Phone",
      description: "Faith-based smartphone with integrated platform access",
      features: ["Full platform sync", "Secure messaging", "GPS navigation", "No Big Tech tracking"],
    },
    {
      icon: Tablet,
      name: "LC Tablet",
      description: "Portable device for Bible study and community engagement",
      features: ["Large screen Bible", "Video conferencing", "Document editing", "Cloud storage"],
    },
    {
      icon: Watch,
      name: "LC Watch",
      description: "Wearable device for daily devotionals and notifications",
      features: ["Prayer reminders", "Health tracking", "Message alerts", "Journey progress"],
    },
    {
      icon: Laptop,
      name: "LC Laptop",
      description: "Professional workstation with full platform capabilities",
      features: ["Complete office suite", "Video production", "Multi-device sync", "Secure remote access"],
    },
  ];

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">LC Gadgets & Devices</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Purpose-built devices that power full-platform sync, GPS, and routing without Big Tech dependency
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="p-6 bg-background rounded-full">
                <Wifi className="h-16 w-16 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-2">Independent Technology</h2>
                <p className="text-lg text-muted-foreground">
                  All devices operate on our secure network, free from Big Tech surveillance and control. 
                  Your data stays yours, protected by faith-driven values.
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {devices.map((device, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <device.icon className="h-10 w-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{device.name}</h3>
                    <p className="text-sm text-muted-foreground">{device.description}</p>
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {device.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-primary rounded-full" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full">Learn More</Button>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Navigation className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Independent GPS</h3>
              <p className="text-sm text-muted-foreground">
                Built-in navigation without relying on Big Tech mapping services
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Wifi className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Secure Network</h3>
              <p className="text-sm text-muted-foreground">
                All devices connect through our encrypted, faith-based network
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Smartphone className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Full Integration</h3>
              <p className="text-sm text-muted-foreground">
                Seamless sync across all your LC devices and platforms
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Freedom from Big Tech</h3>
            <p className="text-muted-foreground">
              Our devices are designed to give you complete control over your technology. No 
              surveillance, no data mining, no external dependencies. Experience true digital 
              freedom powered by faith-based values and community support.
            </p>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
