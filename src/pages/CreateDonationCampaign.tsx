import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { PageLayout } from "@/components/layout/PageLayout";
import { Heart, Sparkles, ArrowLeft } from "lucide-react";
import { useCreateDonationCampaign } from "@/hooks/useCreateDonationCampaign";

export default function CreateDonationCampaign() {
  const navigate = useNavigate();
  const { loading, formData, setFormData, handleSubmit } = useCreateDonationCampaign();

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Button
          variant="ghost"
          onClick={() => navigate("/donations")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Campaigns
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Create a Campaign</CardTitle>
            <CardDescription>
              Share your story and receive support from the LC community
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <Label>Campaign Type</Label>
                <RadioGroup
                  value={formData.type}
                  onValueChange={(value) =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-accent">
                    <RadioGroupItem value="personal" id="personal" />
                    <Label htmlFor="personal" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Heart className="h-5 w-5" />
                        <div>
                          <div className="font-semibold">Personal Need</div>
                          <div className="text-sm text-muted-foreground">
                            Medical bills, emergencies, basic needs
                          </div>
                        </div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-accent">
                    <RadioGroupItem value="project" id="project" />
                    <Label htmlFor="project" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5" />
                        <div>
                          <div className="font-semibold">Faith Project</div>
                          <div className="text-sm text-muted-foreground">
                            Ministry launches, events, creative missions
                          </div>
                        </div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Campaign Title *</Label>
                <Input
                  id="title"
                  placeholder="Give your campaign a clear, compelling title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                  maxLength={100}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="story">Your Story *</Label>
                <Textarea
                  id="story"
                  placeholder="Share your story... What's the need? How will funds be used? Why is this important?"
                  value={formData.story}
                  onChange={(e) =>
                    setFormData({ ...formData, story: e.target.value })
                  }
                  required
                  rows={8}
                  maxLength={2000}
                />
                <p className="text-sm text-muted-foreground">
                  {formData.story.length}/2000 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goalAmount">Funding Goal (USD) *</Label>
                <Input
                  id="goalAmount"
                  type="number"
                  placeholder="5000"
                  value={formData.goalAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, goalAmount: e.target.value })
                  }
                  required
                  min="1"
                  step="0.01"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="imageUrl">Campaign Image URL (Optional)</Label>
                <Input
                  id="imageUrl"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={formData.imageUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, imageUrl: e.target.value })
                  }
                />
                <p className="text-sm text-muted-foreground">
                  Add a photo to help tell your story
                </p>
              </div>

              <div className="bg-accent p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> All campaigns are reviewed before going live
                  to ensure authenticity and alignment with community values.
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/donations")}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? "Creating..." : "Submit Campaign"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
