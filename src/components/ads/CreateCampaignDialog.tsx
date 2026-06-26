import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CreateCampaignDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateCampaignDialog = ({ open, onOpenChange }: CreateCampaignDialogProps) => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    adFormat: "native",
    platform: "",
    headline: "",
    description: "",
    targetUrl: "",
    imageUrl: "",
    budget: "",
    duration: "",
  });

  const handleSubmit = () => {
    toast({
      title: "Campaign Created!",
      description: "Your campaign has been submitted for review.",
    });
    onOpenChange(false);
    setStep(1);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Campaign</DialogTitle>
          <DialogDescription>
            Set up your advertising campaign in a few simple steps
          </DialogDescription>
        </DialogHeader>

        <Tabs value={`step${step}`} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="step1" onClick={() => setStep(1)}>Basic</TabsTrigger>
            <TabsTrigger value="step2" onClick={() => setStep(2)}>Creative</TabsTrigger>
            <TabsTrigger value="step3" onClick={() => setStep(3)}>Targeting</TabsTrigger>
            <TabsTrigger value="step4" onClick={() => setStep(4)}>Budget</TabsTrigger>
          </TabsList>

          <TabsContent value="step1" className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="name">Campaign Name</Label>
              <Input
                id="name"
                placeholder="Summer Sale 2024"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="adFormat">Ad Format</Label>
              <Select value={formData.adFormat} onValueChange={(value) => setFormData({ ...formData, adFormat: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select ad format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="native">Native Ad (Recommended)</SelectItem>
                  <SelectItem value="banner">Banner Ad</SelectItem>
                  <SelectItem value="video">Video Ad</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => setStep(2)}>Next</Button>
            </div>
          </TabsContent>

          <TabsContent value="step2" className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="headline">Headline</Label>
              <Input
                id="headline"
                placeholder="Eye-catching headline"
                maxLength={50}
                value={formData.headline}
                onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">{formData.headline.length}/50 characters</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Compelling description of your offer"
                maxLength={150}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">{formData.description.length}/150 characters</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetUrl">Target URL</Label>
              <Input
                id="targetUrl"
                placeholder="https://yourbusiness.com"
                value={formData.targetUrl}
                onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Ad Image</Label>
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">
                  PNG, JPG up to 2MB (Recommended: 1200x630px)
                </p>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)}>Next</Button>
            </div>
          </TabsContent>

          <TabsContent value="step3" className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="platform">Platform Section</Label>
              <Select value={formData.platform} onValueChange={(value) => setFormData({ ...formData, platform: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Where should this ad appear?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Platforms</SelectItem>
                  <SelectItem value="newsfeed">News Feed</SelectItem>
                  <SelectItem value="articles">Articles</SelectItem>
                  <SelectItem value="videos">Video Platform</SelectItem>
                  <SelectItem value="marketplace">Marketplace</SelectItem>
                  <SelectItem value="forums">Forums</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Geographic Targeting</Label>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Worldwide</SelectItem>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="ca">Canada</SelectItem>
                  <SelectItem value="au">Australia</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Demographic Targeting</Label>
              <div className="space-y-3 border rounded-lg p-4">
                <div className="space-y-2">
                  <Label className="text-sm font-normal">Age Range</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue placeholder="Min age" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Ages</SelectItem>
                        <SelectItem value="18">18+</SelectItem>
                        <SelectItem value="25">25+</SelectItem>
                        <SelectItem value="35">35+</SelectItem>
                        <SelectItem value="45">45+</SelectItem>
                        <SelectItem value="55">55+</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue placeholder="Max age" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">No Max</SelectItem>
                        <SelectItem value="24">24</SelectItem>
                        <SelectItem value="34">34</SelectItem>
                        <SelectItem value="44">44</SelectItem>
                        <SelectItem value="54">54</SelectItem>
                        <SelectItem value="65">65+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-normal">Interests</Label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Select interests" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Interests</SelectItem>
                      <SelectItem value="faith">Faith & Spirituality</SelectItem>
                      <SelectItem value="business">Business & Career</SelectItem>
                      <SelectItem value="family">Family & Relationships</SelectItem>
                      <SelectItem value="health">Health & Wellness</SelectItem>
                      <SelectItem value="community">Community Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-normal">User Type</Label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Target audience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="believers">Believers</SelectItem>
                      <SelectItem value="seekers">Non-Believers/Seekers</SelectItem>
                      <SelectItem value="professionals">Professionals</SelectItem>
                      <SelectItem value="clients">Clients</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
              <Button onClick={() => setStep(4)}>Next</Button>
            </div>
          </TabsContent>

          <TabsContent value="step4" className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="budget">Daily Budget</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="budget"
                  type="number"
                  placeholder="50.00"
                  className="pl-7"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>
              <p className="text-xs text-muted-foreground">Minimum $10/day</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Campaign Duration</Label>
              <Select value={formData.duration} onValueChange={(value) => setFormData({ ...formData, duration: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="How long should this run?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">1 Week</SelectItem>
                  <SelectItem value="14">2 Weeks</SelectItem>
                  <SelectItem value="30">1 Month</SelectItem>
                  <SelectItem value="90">3 Months</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Estimated Reach</h4>
              <p className="text-2xl font-bold mb-1">50,000 - 100,000</p>
              <p className="text-sm text-muted-foreground">impressions per day</p>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(3)}>Back</Button>
              <Button onClick={handleSubmit}>Create Campaign</Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
