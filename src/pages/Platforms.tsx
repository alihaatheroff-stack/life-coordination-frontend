import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, Shield, Sparkles, Building, Globe } from "lucide-react";

export default function Platforms() {
  const platforms = [
    {
      icon: Heart,
      title: "Faith-Centered Tools",
      description: "Every platform built with biblical principles at the core",
      features: ["Prayer integration", "Scripture references", "Community guidelines"],
    },
    {
      icon: Users,
      title: "Believer Community",
      description: "Connect with verified believers who share your values",
      features: ["ID verification", "Doctrine matching", "Safe spaces"],
    },
    {
      icon: Shield,
      title: "Protected Environment",
      description: "Content moderation and safety for all body members",
      features: ["Active moderation", "Report system", "Privacy controls"],
    },
    {
      icon: Sparkles,
      title: "Purpose-Driven Design",
      description: "Tools designed for spiritual growth and community building",
      features: ["Journey system", "Accountability", "Progress tracking"],
    },
  ];

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Believer Platforms</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Platforms made by believers, for believers, and new body-members
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Building className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Built on Faith</h2>
                <p className="text-lg text-muted-foreground">
                  Every platform is designed with biblical values and community accountability
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {platforms.map((platform, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <platform.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{platform.title}</h3>
                </div>
                <p className="text-muted-foreground mb-6">{platform.description}</p>
                <ul className="space-y-3">
                  {platform.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Globe className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Global Community</h3>
              <p className="text-sm text-muted-foreground">
                Connect with believers worldwide in a unified platform
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Safe & Secure</h3>
              <p className="text-sm text-muted-foreground">
                Built with the highest security and privacy standards
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Heart className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Purpose-Driven</h3>
              <p className="text-sm text-muted-foreground">
                Every feature designed to strengthen faith and community
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Welcome New Body-Members</h3>
            <p className="text-muted-foreground mb-6">
              Whether you're a long-time believer or new to faith, our platforms are designed 
              to welcome and support you on your spiritual journey. Join a community that 
              celebrates growth, supports accountability, and walks together in faith.
            </p>
            <Button size="lg" className="gap-2">
              <Users className="h-5 w-5" />
              Join the Community
            </Button>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
