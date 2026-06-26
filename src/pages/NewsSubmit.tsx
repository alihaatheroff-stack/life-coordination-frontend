import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Send, Save } from "lucide-react";
import { useEmotionalAnalysis } from "@/hooks/useEmotionalAnalysis";
import { ProactiveCheckIn } from "@/components/ProactiveCheckIn";
import { useNewsSubmit } from "@/hooks/useNewsSubmit";

const NewsSubmit = () => {
  const navigate = useNavigate();
  const { analyzeText, checkInData, closeCheckIn } = useEmotionalAnalysis();
  const { loading, categories, formData, setFormData, handleSubmit } = useNewsSubmit(analyzeText);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 py-12 px-4">
      <ProactiveCheckIn
        isOpen={checkInData.shouldShow}
        onClose={closeCheckIn}
        eventId={checkInData.eventId}
        suggestedMessage={checkInData.suggestedMessage}
        emotion={checkInData.emotion}
        severity={checkInData.severity}
      />
      <div className="max-w-3xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/news")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to News
        </Button>

        <Card className="p-8 bg-white">
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Share Your Good News
            </h1>
            <p className="text-muted-foreground">
              Celebrate life's milestones, share testimonies, and inspire the community
            </p>
          </div>

          <form className="space-y-6">
            <div>
              <Label htmlFor="category">Story Category *</Label>
              <Select
                value={formData.category_id}
                onValueChange={(value) => setFormData({ ...formData, category_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name} - {category.description}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="title">Story Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Celebrating 25 Years of Marriage"
                maxLength={200}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {formData.title.length}/200 characters
              </p>
            </div>

            <div>
              <Label htmlFor="summary">Brief Summary (Optional)</Label>
              <Textarea
                id="summary"
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                placeholder="A short summary of your story..."
                rows={2}
                maxLength={300}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {formData.summary.length}/300 characters
              </p>
            </div>

            <div>
              <Label htmlFor="content">Your Story *</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Share your full story here. Be authentic, be encouraging, be you!"
                rows={12}
              />
            </div>

            <div>
              <Label className="mb-3 block">Story Visibility *</Label>
              <RadioGroup 
                value={formData.visibility}
                onValueChange={(value) => setFormData({ ...formData, visibility: value })}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <RadioGroupItem value="public" id="public" />
                  <Label htmlFor="public" className="cursor-pointer">
                    <div className="font-semibold">Public</div>
                    <div className="text-sm text-muted-foreground">
                      Visible to everyone on the internet
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="jn_community" id="jn_community" />
                  <Label htmlFor="jn_community" className="cursor-pointer">
                    <div className="font-semibold">LC Community Only</div>
                    <div className="text-sm text-muted-foreground">
                      Only visible to verified Jesus Network members
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>Note:</strong> All stories are reviewed by our team before publication to ensure they align with our community values and uplift others.
              </p>
            </div>

            <div className="flex gap-4">
              <Button 
                type="button"
                variant="outline"
                onClick={() => handleSubmit("draft")}
                disabled={loading}
                className="flex-1"
              >
                <Save className="mr-2 h-4 w-4" />
                Save as Draft
              </Button>
              <Button 
                type="button"
                onClick={() => handleSubmit("pending")}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Send className="mr-2 h-4 w-4" />
                Submit for Review
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default NewsSubmit;
