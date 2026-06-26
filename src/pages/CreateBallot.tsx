import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Plus, Trash2, Send } from "lucide-react";
import { useCreateBallot } from "@/hooks/useCreateBallot";

const CreateBallot = () => {
  const navigate = useNavigate();
  const {
    loading,
    formData,
    setFormData,
    options,
    addOption,
    removeOption,
    updateOption,
    handleSubmit,
  } = useCreateBallot();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/vote")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to CivicCore
        </Button>

        <Card className="p-8 bg-white">
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-slate-800 to-blue-900 bg-clip-text text-transparent">
              Create Ballot
            </h1>
            <p className="text-muted-foreground">
              Create a secure, verified vote for your organization or community
            </p>
          </div>

          <form className="space-y-6">
            <div>
              <Label htmlFor="title">Ballot Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Annual Budget Approval"
                maxLength={200}
              />
            </div>

            <div>
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Vote on the proposed budget for the upcoming fiscal year..."
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="vote_type">Vote Type *</Label>
              <Select
                value={formData.vote_type}
                onValueChange={(value) => setFormData({ ...formData, vote_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single_choice">Single Choice - One option only</SelectItem>
                  <SelectItem value="multiple_choice">Multiple Choice - Select many</SelectItem>
                  <SelectItem value="ranked_choice">Ranked Choice - Rank by preference</SelectItem>
                  <SelectItem value="approval">Approval Voting - Approve/Reject each</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <Label>Ballot Options *</Label>
                <Button type="button" variant="outline" size="sm" onClick={addOption}>
                  <Plus className="w-4 h-4 mr-1" />
                  Add Option
                </Button>
              </div>
              
              <div className="space-y-3">
                {options.map((option, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                      className="flex-1"
                    />
                    {options.length > 2 && (
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="icon"
                        onClick={() => removeOption(index)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="open_date">Open Date (Optional)</Label>
                <Input
                  id="open_date"
                  type="datetime-local"
                  value={formData.open_date}
                  onChange={(e) => setFormData({ ...formData, open_date: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="close_date">Close Date (Optional)</Label>
                <Input
                  id="close_date"
                  type="datetime-local"
                  value={formData.close_date}
                  onChange={(e) => setFormData({ ...formData, close_date: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Anonymous Voting</Label>
                  <p className="text-sm text-muted-foreground">Hide voter identities from results</p>
                </div>
                <Switch
                  checked={formData.is_anonymous}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_anonymous: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Live Results</Label>
                  <p className="text-sm text-muted-foreground">Display results in real-time</p>
                </div>
                <Switch
                  checked={formData.show_live_results}
                  onCheckedChange={(checked) => setFormData({ ...formData, show_live_results: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Allow Discussion</Label>
                  <p className="text-sm text-muted-foreground">Enable comments and questions</p>
                </div>
                <Switch
                  checked={formData.allow_discussion}
                  onCheckedChange={(checked) => setFormData({ ...formData, allow_discussion: checked })}
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button 
                type="button"
                variant="outline"
                onClick={() => handleSubmit("draft")}
                disabled={loading}
                className="flex-1"
              >
                Save as Draft
              </Button>
              <Button 
                type="button"
                onClick={() => handleSubmit("active")}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-slate-800 to-blue-900 hover:from-slate-900 hover:to-blue-950"
              >
                <Send className="mr-2 h-4 w-4" />
                Publish Ballot
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default CreateBallot;
