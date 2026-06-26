import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Workflow, Clock, TrendingUp, Settings, CheckCircle } from "lucide-react";

export default function Automation() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Automation</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Intelligent automation for enhanced productivity and efficient workflows
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Zap className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Smart Automation Systems</h2>
                <p className="text-lg text-muted-foreground">
                  Streamline your work and life with intelligent automation tools
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Workflow className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Workflow Automation</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Automate repetitive tasks and create seamless workflows across all your tools
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Custom automation rules</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Multi-app integration</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Conditional logic</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Scheduled Tasks</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Schedule and automate recurring tasks to save time and ensure consistency
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Flexible scheduling</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Time zone support</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Recurring patterns</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Process Optimization</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Analyze and optimize your workflows for maximum efficiency
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Performance analytics</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Bottleneck detection</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Optimization suggestions</span>
                </li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6">Automation Use Cases</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  Business Operations
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Invoice generation and processing</li>
                  <li>• Customer onboarding workflows</li>
                  <li>• Report generation and distribution</li>
                  <li>• Data synchronization across systems</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <Workflow className="h-5 w-5 text-primary" />
                  Ministry & Community
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Event registration and reminders</li>
                  <li>• Prayer request distribution</li>
                  <li>• Sermon transcription and archiving</li>
                  <li>• Volunteer scheduling</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Personal Productivity
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Daily devotional reminders</li>
                  <li>• Bible reading schedules</li>
                  <li>• Task management automation</li>
                  <li>• Calendar synchronization</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Communication
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Automated email responses</li>
                  <li>• Social media posting schedules</li>
                  <li>• Message filtering and routing</li>
                  <li>• Newsletter distribution</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Faithful Stewardship Through Automation</h3>
            <p className="text-muted-foreground mb-4">
              We believe automation should free people to focus on what matters most—relationships, 
              ministry, and purposeful work. By automating repetitive tasks and streamlining workflows, 
              we help believers reclaim their time for kingdom work, family, and spiritual growth.
            </p>
            <p className="text-muted-foreground mb-6">
              Our automation tools are designed with wisdom and restraint, ensuring technology serves 
              people rather than replacing human connection and judgment. Every automated process is 
              transparent, controllable, and aligned with biblical principles of faithful stewardship.
            </p>
            <Button size="lg" className="gap-2">
              <Zap className="h-5 w-5" />
              Start Automating Your Workflows
            </Button>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
