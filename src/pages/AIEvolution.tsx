import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Brain, Bot, Activity, Zap, Heart, Shield, Cpu, CircuitBoard,
  Cog, Lightbulb, Network, Sparkles, Eye, Hand, Microchip, Settings2
} from "lucide-react";

export default function AIEvolution() {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden mb-8 h-[320px]">
          <img 
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=400&fit=crop" 
            alt="AI Evolution"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
            <Badge className="w-fit mb-4 bg-primary/20 text-primary border-primary/30">
              <Sparkles className="w-3 h-3 mr-1" /> Faith-Guided Innovation
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">AI Evolution</h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Advancing technology with biblical principles and ethical guidelines. 
              Technology that serves humanity and honors God.
            </p>
          </div>
        </div>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Robotics - Large Featured */}
          <Card 
            className="lg:col-span-2 lg:row-span-2 group cursor-pointer overflow-hidden relative"
            onClick={() => navigate("/robotics")}
          >
            <img 
              src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=500&fit=crop" 
              alt="Robotics"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="relative h-full min-h-[400px] p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                  <Bot className="h-6 w-6 text-blue-400" />
                </div>
                <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">Advanced Tech</Badge>
              </div>
              <h2 className="text-2xl font-bold mb-2">Robotics</h2>
              <p className="text-muted-foreground mb-4">
                Advanced robotics technology guided by ethical principles. From assistive robots to manufacturing automation.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><Cog className="w-3 h-3 mr-1" /> Assistive Robots</Badge>
                <Badge variant="outline"><Settings2 className="w-3 h-3 mr-1" /> Manufacturing</Badge>
                <Badge variant="outline"><Bot className="w-3 h-3 mr-1" /> Service Robotics</Badge>
              </div>
            </div>
          </Card>

          {/* Prosthetics */}
          <Card 
            className="lg:col-span-2 group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/prosthetics")}
          >
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=300&fit=crop" 
              alt="Prosthetics"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-6 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-green-500/20 text-green-400 border-green-500/30">Life-Changing</Badge>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-green-500/20 rounded-lg backdrop-blur-sm">
                  <Hand className="h-5 w-5 text-green-400" />
                </div>
                <h3 className="text-xl font-bold">Prosthetics</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Life-changing prosthetic technology for enhanced mobility and independence.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs"><CircuitBoard className="w-3 h-3 mr-1" /> Neural Interfaces</Badge>
                <Badge variant="outline" className="text-xs"><Activity className="w-3 h-3 mr-1" /> Bionic Limbs</Badge>
                <Badge variant="outline" className="text-xs"><Eye className="w-3 h-3 mr-1" /> Sensory Feedback</Badge>
              </div>
            </div>
          </Card>

          {/* AI Research */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/ai-research")}
          >
            <img 
              src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=300&fit=crop" 
              alt="AI Research"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-purple-500/20 text-purple-400 border-purple-500/30">Cutting-Edge</Badge>
              <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Brain className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold">AI Research</h3>
              <p className="text-sm text-muted-foreground">Faith-based ethical AI development</p>
            </div>
          </Card>

          {/* Automation */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/automation")}
          >
            <img 
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop" 
              alt="Automation"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-orange-500/20 text-orange-400 border-orange-500/30">Smart Systems</Badge>
              <div className="p-2 bg-orange-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Zap className="h-5 w-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-bold">Automation</h3>
              <p className="text-sm text-muted-foreground">Intelligent workflow automation</p>
            </div>
          </Card>
        </div>

        {/* Key Features Grid */}
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-primary" />
          Core Principles
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Human-Centered */}
          <Card className="group overflow-hidden relative min-h-[200px]">
            <img 
              src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=300&fit=crop" 
              alt="Human-Centered"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
            <div className="relative h-full p-5 flex flex-col justify-end text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-red-500/20 rounded-xl backdrop-blur-sm">
                  <Heart className="h-8 w-8 text-red-400" />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-1">Human-Centered</h3>
              <p className="text-sm text-muted-foreground">
                Technology designed to enhance human dignity and capability
              </p>
            </div>
          </Card>

          {/* Ethical AI */}
          <Card className="group overflow-hidden relative min-h-[200px]">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop" 
              alt="Ethical AI"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
            <div className="relative h-full p-5 flex flex-col justify-end text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-blue-500/20 rounded-xl backdrop-blur-sm">
                  <Shield className="h-8 w-8 text-blue-400" />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-1">Ethical AI</h3>
              <p className="text-sm text-muted-foreground">
                All AI development follows biblical principles and moral guidelines
              </p>
            </div>
          </Card>

          {/* Innovation */}
          <Card className="group overflow-hidden relative min-h-[200px]">
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop" 
              alt="Innovation"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
            <div className="relative h-full p-5 flex flex-col justify-end text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-purple-500/20 rounded-xl backdrop-blur-sm">
                  <Network className="h-8 w-8 text-purple-400" />
                </div>
              </div>
              <h3 className="font-bold text-lg mb-1">Innovation</h3>
              <p className="text-sm text-muted-foreground">
                Pushing boundaries while maintaining faith-based values
              </p>
            </div>
          </Card>
        </div>

        {/* Mission Statement */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Cpu className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Our Mission</h3>
              <p className="text-muted-foreground mb-3">
                We are committed to advancing AI and robotic technologies that serve humanity 
                and honor God. Every innovation is guided by biblical principles, ensuring that 
                technology enhances human dignity, promotes compassion, and builds a better 
                future for all believers and new body-members.
              </p>
              <p className="text-muted-foreground">
                From life-changing prosthetics to intelligent automation, we believe technology 
                should be a tool for good—empowering individuals, supporting communities, and 
                reflecting the love and wisdom of our Creator.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
}
