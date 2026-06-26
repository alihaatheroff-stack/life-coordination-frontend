import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Hand, Footprints, Brain, Heart, Zap } from "lucide-react";

export default function Prosthetics() {
  const prostheticTypes = [
    {
      icon: Hand,
      title: "Bionic Arms & Hands",
      description: "Advanced prosthetic limbs with neural control and sensory feedback",
      features: ["Precision grip control", "Natural movement patterns", "Tactile feedback"],
    },
    {
      icon: Footprints,
      title: "Lower Limb Prosthetics",
      description: "Intelligent leg and foot prosthetics for natural mobility",
      features: ["Adaptive gait control", "Terrain adaptation", "Energy efficiency"],
    },
    {
      icon: Brain,
      title: "Neural Interfaces",
      description: "Direct brain-to-prosthetic communication systems",
      features: ["Thought-controlled movement", "Real-time feedback", "Learning algorithms"],
    },
    {
      icon: Activity,
      title: "Rehabilitation Systems",
      description: "Smart systems that support recovery and training",
      features: ["Progress tracking", "Personalized therapy", "Remote monitoring"],
    },
  ];

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Prosthetics</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Life-changing prosthetic technology that restores mobility and independence
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Activity className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Restoring Hope Through Technology</h2>
                <p className="text-lg text-muted-foreground">
                  Advanced prosthetics that give people back their independence and dignity
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {prostheticTypes.map((type, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <type.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{type.title}</h3>
                </div>
                <p className="text-muted-foreground mb-6">{type.description}</p>
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {type.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Brain className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Neural Integration</h3>
              <p className="text-sm text-muted-foreground">
                Direct brain-computer interfaces for intuitive control
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Zap className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Sensory Feedback</h3>
              <p className="text-sm text-muted-foreground">
                Feel touch, pressure, and temperature through prosthetics
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Heart className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Life Transformation</h3>
              <p className="text-sm text-muted-foreground">
                Restoring independence and quality of life for amputees
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20 mb-8">
            <h3 className="text-2xl font-bold mb-4">Revolutionary Technology</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-2">Advanced Materials</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Lightweight, durable materials that mimic natural limb properties while 
                  providing superior strength and flexibility.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">AI Learning</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Machine learning algorithms that adapt to individual movement patterns 
                  and continuously improve performance.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Modular Design</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Customizable components that can be adjusted and upgraded as technology 
                  advances and user needs change.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Cloud Integration</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Remote diagnostics, software updates, and data analysis for optimal 
                  performance and support.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Compassionate Innovation</h3>
            <p className="text-muted-foreground mb-4">
              Our prosthetic technology is driven by a deep commitment to helping people regain 
              their independence and live full, active lives. We believe every person deserves 
              the opportunity to move freely, work confidently, and embrace life without limitations.
            </p>
            <p className="text-muted-foreground mb-6">
              Guided by biblical principles of healing and restoration, we develop prosthetics 
              that not only restore physical function but also honor the dignity and worth of 
              every individual. From veterans to accident survivors to those born with limb 
              differences—our technology serves all with compassion and excellence.
            </p>
            <Button size="lg" className="gap-2">
              <Activity className="h-5 w-5" />
              Request Consultation
            </Button>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
