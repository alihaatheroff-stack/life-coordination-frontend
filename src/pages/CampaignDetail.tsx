import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Heart, Users, Calendar, ShieldCheck } from "lucide-react";
import { format } from "date-fns";
import { useCampaignDetail } from "@/hooks/useCampaignDetail";

const CampaignDetail = () => {
  const navigate = useNavigate();
  const {
    campaign,
    donations,
    loading,
    donating,
    donationForm,
    setDonationForm,
    handleDonate,
    progressPercentage,
  } = useCampaignDetail();

  if (loading || !campaign) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8 text-center">
          Loading campaign...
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
              <div className="flex items-start gap-3 mb-4">
                <h1 className="text-4xl font-bold flex-1">{campaign.title}</h1>
                <Badge variant={campaign.type === "personal" ? "default" : "secondary"}>
                  {campaign.type === "personal" ? "Personal Need" : "Faith Project"}
                </Badge>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Started {format(new Date(campaign.created_at), "MMM d, yyyy")}
                </div>
                <div className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4" />
                  LC Verified
                </div>
              </div>

              <div className="prose prose-sm max-w-none">
                <p className="whitespace-pre-wrap">{campaign.story}</p>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <Users className="h-6 w-6" />
                Supporters ({donations.length})
              </h2>
              {donations.length === 0 ? (
                <p className="text-muted-foreground">
                  Be the first to support this campaign!
                </p>
              ) : (
                <div className="space-y-4">
                  {donations.map((donation) => (
                    <Card key={donation.id}>
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-semibold">
                            {donation.is_anonymous ? "Anonymous" : "Supporter"}
                          </span>
                          <span className="text-lg font-bold">
                            ${donation.amount.toLocaleString()}
                          </span>
                        </div>
                        {donation.message && (
                          <p className="text-sm text-muted-foreground italic">
                            "{donation.message}"
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-2">
                          {format(new Date(donation.created_at), "MMM d, yyyy")}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-3xl font-bold">
                  ${campaign.current_amount.toLocaleString()}
                </CardTitle>
                <p className="text-muted-foreground">
                  raised of ${campaign.goal_amount.toLocaleString()} goal
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Progress value={progressPercentage} className="h-3" />
                  <p className="text-sm text-muted-foreground mt-2">
                    {progressPercentage.toFixed(0)}% funded
                  </p>
                </div>

                <Separator />

                <form onSubmit={handleDonate} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Donation Amount ($)</Label>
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
                    <Label htmlFor="message">
                      Message of Encouragement (Optional)
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Share a prayer or word of encouragement..."
                      value={donationForm.message}
                      onChange={(e) =>
                        setDonationForm({ ...donationForm, message: e.target.value })
                      }
                      rows={3}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="anonymous"
                      checked={donationForm.isAnonymous}
                      onCheckedChange={(checked) =>
                        setDonationForm({
                          ...donationForm,
                          isAnonymous: checked as boolean,
                        })
                      }
                    />
                    <Label htmlFor="anonymous" className="font-normal cursor-pointer">
                      Give anonymously
                    </Label>
                  </div>

                  <Button type="submit" disabled={donating} className="w-full" size="lg">
                    <Heart className="mr-2 h-5 w-5" />
                    {donating ? "Processing..." : "Donate Now"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Stripe integration pending - payment processing will be enabled soon
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default CampaignDetail;
