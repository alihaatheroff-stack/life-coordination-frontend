import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Heart, Shield, Users, Cog, Home } from "lucide-react";

export default function Robotics() {
  const roboticTypes = [
    {
      icon: Heart,
      title: "Assistive Robots",
      description: "Robots designed to help people with daily tasks and mobility",
      applications: ["Elder care support", "Disability assistance", "Rehabilitation therapy"],
    },
    {
      icon: Cog,
      title: "Manufacturing Robots",
      description: "Industrial automation for ethical and efficient production",
      applications: ["Precision manufacturing", "Quality control", "Safe operations"],
    },
    {
      icon: Users,
      title: "Service Robots",
      description: "Robots that serve communities with compassion and efficiency",
      applications: ["Hospitality services", "Delivery systems", "Customer interaction"],
    },
    {
      icon: Home,
      title: "Home Automation",
      description: "Smart home robots that enhance daily living",
      applications: ["Cleaning assistance", "Security monitoring", "Task automation"],
    },
  ];

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Robotics</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Advanced robotics technology guided by ethical principles and faith-based values
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Bot className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Robots Serving Humanity</h2>
                <p className="text-lg text-muted-foreground">
                  Building intelligent machines that enhance human capabilities and dignity
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {roboticTypes.map((type, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <type.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{type.title}</h3>
                </div>
                <p className="text-muted-foreground mb-6">{type.description}</p>
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Applications:</h4>
                  <ul className="space-y-2">
                    {type.applications.map((app, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                        <span className="text-sm">{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Safe Design</h3>
              <p className="text-sm text-muted-foreground">
                All robots designed with human safety as top priority
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Heart className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Compassionate AI</h3>
              <p className="text-sm text-muted-foreground">
                Robots programmed with empathy and respect for human dignity
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Bot className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Advanced Tech</h3>
              <p className="text-sm text-muted-foreground">
                Cutting-edge technology built on ethical foundations
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Faith-Based Robotics</h3>
            <p className="text-muted-foreground mb-4">
              Our approach to robotics is grounded in biblical principles of stewardship, 
              compassion, and service. We believe robots should enhance human life, not replace 
              human connection. Every robot we develop is designed to serve, assist, and support 
              people while maintaining ethical standards that honor human dignity.
            </p>
            <p className="text-muted-foreground mb-6">
              From helping the elderly maintain independence to supporting workers in dangerous 
              environments, our robotics technology is guided by the principle of love thy neighbor.
            </p>
            <Button size="lg" className="gap-2">
              <Bot className="h-5 w-5" />
              Learn More About Our Robotics
            </Button>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
