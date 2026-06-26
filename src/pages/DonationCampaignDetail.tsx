import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { PageLayout } from "@/components/layout/PageLayout";
import { ArrowLeft, Heart, Target, Users, Calendar } from "lucide-react";
import { format } from "date-fns";
import { useDonationCampaignDetail } from "@/hooks/useDonationCampaignDetail";

export default function DonationCampaignDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    campaign,
    donations,
    loading,
    donating,
    donationForm,
    setDonationForm,
    handleDonate,
    progress,
  } = useDonationCampaignDetail(id);

  if (loading) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8">
          <p className="text-center">Loading campaign...</p>
        </div>
      </PageLayout>
    );
  }

  if (!campaign) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Campaign not found</h2>
          <Button onClick={() => navigate("/donations")}>
            Back to Campaigns
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Button
          variant="ghost"
          onClick={() => navigate("/donations")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Campaigns
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {campaign.image_url && (
              <div className="aspect-video w-full overflow-hidden rounded-lg">
                <img
                  src={campaign.image_url}
                  alt={campaign.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant={campaign.type === "personal" ? "secondary" : "default"}>
                  {campaign.type === "personal" ? "Personal Need" : "Faith Project"}
                </Badge>
                <Badge variant="outline">
                  <Calendar className="h-3 w-3 mr-1" />
                  {format(new Date(campaign.created_at), "MMM d, yyyy")}
                </Badge>
              </div>
              <h1 className="text-4xl font-bold mb-4">{campaign.title}</h1>
              <p className="text-lg whitespace-pre-wrap">{campaign.story}</p>
            </div>

            <Separator />

            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Users className="h-6 w-6" />
                Supporters ({donations.length})
              </h2>
              {donations.length === 0 ? (
                <p className="text-muted-foreground">Be the first to support this campaign!</p>
              ) : (
                <div className="space-y-4">
                  {donations.map((donation) => (
                    <Card key={donation.id}>
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-semibold">
                            {donation.is_anonymous ? "Anonymous" : "Supporter"}
                          </p>
                          <Badge>${donation.amount.toLocaleString()}</Badge>
                        </div>
                        {donation.message && (
                          <p className="text-sm text-muted-foreground italic">
                            "{donation.message}"
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-2">
                          {format(new Date(donation.created_at), "MMM d, yyyy 'at' h:mm a")}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Campaign Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-2xl">
                      ${campaign.current_amount.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground">
                      of ${campaign.goal_amount.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={progress} className="h-3" />
                  <p className="text-sm text-muted-foreground mt-2">
                    {progress.toFixed(0)}% funded
                  </p>
                </div>
                <Separator />
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Supporters</span>
                    <span className="font-semibold">{donations.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Support This Campaign
                </CardTitle>
                <CardDescription>
                  Every gift makes a difference
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleDonate} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Donation Amount (USD) *</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="50"
                      value={donationForm.amount}
                      onChange={(e) =>
                        setDonationForm({ ...donationForm, amount: e.target.value })
                      }
                      required
                      min="1"
                      step="0.01"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Encouragement Message (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Add a prayer or encouraging note..."
                      value={donationForm.message}
                      onChange={(e) =>
                        setDonationForm({ ...donationForm, message: e.target.value })
                      }
                      rows={3}
                    />
                  </div>

                  <div className="bg-accent p-3 rounded-lg text-sm">
                    <p className="font-semibold mb-1">Note: Stripe Integration Pending</p>
                    <p className="text-muted-foreground">
                      Payment processing will be enabled once Stripe credentials are configured.
                    </p>
                  </div>

                  <Button type="submit" disabled={donating} className="w-full">
                    {donating ? "Processing..." : "Donate Now"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
