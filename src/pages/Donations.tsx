import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Plus, Target, TrendingUp } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { useDonations } from "@/hooks/useDonations";

export default function Donations() {
  const navigate = useNavigate();
  const { campaigns: filteredCampaigns, loading, setFilter, calculateProgress } = useDonations();

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Donation Campaigns</h1>
            <p className="text-muted-foreground">
              Support personal needs and faith-driven projects in the LC community
            </p>
          </div>
          <Button onClick={() => navigate("/donations/create")} size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Create Campaign
          </Button>
        </div>

        <Tabs defaultValue="all" className="mb-8" onValueChange={(v) => setFilter(v as "all" | "personal" | "project")}>
          <TabsList>
            <TabsTrigger value="all">All Campaigns</TabsTrigger>
            <TabsTrigger value="personal">Personal Needs</TabsTrigger>
            <TabsTrigger value="project">Faith Projects</TabsTrigger>
          </TabsList>
        </Tabs>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading campaigns...</p>
          </div>
        ) : filteredCampaigns.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No campaigns yet</h3>
            <p className="text-muted-foreground mb-4">
              Be the first to create a campaign and share your story
            </p>
            <Button onClick={() => navigate("/donations/create")}>
              Create Campaign
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.map((campaign) => (
              <Card
                key={campaign.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate(`/donations/${campaign.id}`)}
              >
                {campaign.image_url && (
                  <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                    <img
                      src={campaign.image_url}
                      alt={campaign.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant={campaign.type === "personal" ? "secondary" : "default"}>
                      {campaign.type === "personal" ? "Personal Need" : "Faith Project"}
                    </Badge>
                    <Badge variant="outline">
                      <Target className="h-3 w-3 mr-1" />
                      ${campaign.goal_amount.toLocaleString()}
                    </Badge>
                  </div>
                  <CardTitle className="line-clamp-2">{campaign.title}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {campaign.story}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold">
                        ${campaign.current_amount.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">
                        {calculateProgress(campaign.current_amount, campaign.goal_amount).toFixed(0)}%
                      </span>
                    </div>
                    <Progress
                      value={calculateProgress(campaign.current_amount, campaign.goal_amount)}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Link to Impact Page */}
        <div className="mt-12 text-center">
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => navigate("/donation-impact")}
            className="gap-2"
          >
            <TrendingUp className="h-5 w-5" />
            See the impact of your giving →
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}
