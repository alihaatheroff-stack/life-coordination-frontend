import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Heart, Users, Target, TrendingUp, Share2, DollarSign } from "lucide-react";

export default function Crowdfunding() {
  const campaigns = [
    {
      title: "Mission Trip to Kenya",
      organizer: "Youth Ministry",
      raised: 15000,
      goal: 25000,
      supporters: 45,
      daysLeft: 12,
    },
    {
      title: "New Church Building Fund",
      organizer: "Building Committee",
      raised: 125000,
      goal: 500000,
      supporters: 234,
      daysLeft: 90,
    },
    {
      title: "Community Food Bank",
      organizer: "Outreach Ministry",
      raised: 8500,
      goal: 15000,
      supporters: 67,
      daysLeft: 20,
    },
  ];

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Crowdfunding</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Rally your community to fund ministry projects, missions, and kingdom work
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="p-6 bg-background rounded-full">
                <Target className="h-16 w-16 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-2">Fund Your Vision</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  Create campaigns for ministry projects, mission trips, building funds, and community needs
                </p>
                <Button size="lg" className="gap-2">
                  <Target className="h-5 w-5" />
                  Start a Campaign
                </Button>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {campaigns.map((campaign, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <h3 className="text-xl font-bold mb-2">{campaign.title}</h3>
                  <p className="text-sm text-muted-foreground">{campaign.organizer}</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-semibold">${campaign.raised.toLocaleString()}</span>
                      <span className="text-muted-foreground">of ${campaign.goal.toLocaleString()}</span>
                    </div>
                    <Progress value={(campaign.raised / campaign.goal) * 100} />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-primary" />
                      <span>{campaign.supporters} supporters</span>
                    </div>
                    <span className="text-muted-foreground">{campaign.daysLeft} days left</span>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 gap-2">
                      <DollarSign className="h-4 w-4" />
                      Donate
                    </Button>
                    <Button variant="outline" size="icon">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Why Crowdfunding?</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Mobilize your community around shared vision and goals</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Transparent funding for ministry projects and missions</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Real-time progress tracking and donor engagement</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Social sharing tools to expand your reach</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Campaign Features</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Custom funding goals and deadlines</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Regular updates to keep supporters engaged</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Donor recognition and thank-you tools</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Integration with social media platforms</span>
                </li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Faith-Based Crowdfunding</h3>
            <p className="text-muted-foreground mb-4">
              Our crowdfunding platform is designed specifically for faith communities and ministries. 
              Whether you're funding a mission trip, building project, community outreach, or special 
              ministry need, we provide the tools to rally your community around a shared vision.
            </p>
            <p className="text-muted-foreground">
              Every campaign is built on transparency, accountability, and the biblical principle of 
              generous giving. Together, we can accomplish more for God's kingdom through the power 
              of community support and collective action.
            </p>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
