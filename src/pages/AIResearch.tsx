import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Code, Database, Network, Shield, Heart } from "lucide-react";

export default function AIResearch() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">AI Research</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge artificial intelligence research guided by faith-based ethics
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Brain className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Ethical AI Development</h2>
                <p className="text-lg text-muted-foreground">
                  Advancing AI technology while maintaining biblical principles and moral guidelines
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Code className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Neural Networks</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Advanced deep learning architectures designed with ethical constraints and transparency
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Interpretable AI models</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Bias detection & mitigation</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Explainable decision-making</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Database className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Machine Learning</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Responsible ML systems that learn from data while respecting privacy and dignity
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Privacy-preserving algorithms</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Fair and unbiased models</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Ethical data handling</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Network className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Distributed AI</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Decentralized AI systems that distribute power and maintain community values
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Federated learning</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Edge computing</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Collaborative intelligence</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">AI Safety</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Research focused on creating safe, reliable, and beneficial AI systems
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Alignment research</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Robustness testing</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span className="text-sm">Safety protocols</span>
                </li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20 mb-8">
            <h3 className="text-2xl font-bold mb-4">Our Research Principles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Heart className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Human-Centered</h4>
                  <p className="text-sm text-muted-foreground">
                    All AI research prioritizes human wellbeing, dignity, and flourishing
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Transparent</h4>
                  <p className="text-sm text-muted-foreground">
                    Open research practices with clear documentation and reproducible results
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Brain className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Accountable</h4>
                  <p className="text-sm text-muted-foreground">
                    Clear responsibility structures and ethical oversight at every stage
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Network className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Collaborative</h4>
                  <p className="text-sm text-muted-foreground">
                    Working with diverse communities to ensure inclusive AI development
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Faith-Guided Innovation</h3>
            <p className="text-muted-foreground mb-4">
              Our AI research is grounded in the belief that technology should serve humanity 
              and honor God. We develop artificial intelligence that respects human dignity, 
              promotes justice, and contributes to the common good. Every algorithm, every model, 
              and every system we create is evaluated not just for technical excellence, but for 
              its alignment with biblical principles of love, truth, and righteousness.
            </p>
            <p className="text-muted-foreground mb-6">
              We believe AI can be a powerful tool for healing, education, and community building 
              when developed with wisdom and guided by faith. Our research aims to demonstrate 
              that cutting-edge technology and timeless values can work together to create a 
              better future for all.
            </p>
            <Button size="lg" className="gap-2">
              <Brain className="h-5 w-5" />
              Join Our Research Community
            </Button>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
