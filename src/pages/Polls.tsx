import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Plus, BarChart3, Clock, X } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { formatDistanceToNow } from "date-fns";
import { usePolls } from "@/hooks/usePolls";

export default function Polls() {
  const {
    polls,
    loading,
    showCreateDialog,
    setShowCreateDialog,
    newPoll,
    setNewPoll,
    pollOptions,
    handleCreatePoll,
    handleVote,
    addOption,
    removeOption,
    updateOption,
  } = usePolls();

  const isExpired = (expiresAt: string | null) => {
    if (!expiresAt) return false;
    return new Date(expiresAt) < new Date();
  };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Polls & Surveys</h1>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Poll
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Poll</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                <div>
                  <Label>Poll Title</Label>
                  <Input
                    value={newPoll.title}
                    onChange={(e) => setNewPoll({ ...newPoll, title: e.target.value })}
                    placeholder="What's your question?"
                  />
                </div>
                <div>
                  <Label>Description (Optional)</Label>
                  <Textarea
                    value={newPoll.description}
                    onChange={(e) => setNewPoll({ ...newPoll, description: e.target.value })}
                    placeholder="Add context to your poll"
                  />
                </div>
                <div>
                  <Label>Options</Label>
                  <div className="space-y-2">
                    {pollOptions.map((option, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={option}
                          onChange={(e) => updateOption(index, e.target.value)}
                          placeholder={`Option ${index + 1}`}
                        />
                        {pollOptions.length > 2 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeOption(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                  {pollOptions.length < 10 && (
                    <Button variant="outline" size="sm" onClick={addOption} className="mt-2">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Option
                    </Button>
                  )}
                </div>
                <div>
                  <Label>Expires At (Optional)</Label>
                  <Input
                    type="datetime-local"
                    value={newPoll.expires_at}
                    onChange={(e) => setNewPoll({ ...newPoll, expires_at: e.target.value })}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={newPoll.is_multiple_choice}
                    onCheckedChange={(checked) => setNewPoll({ ...newPoll, is_multiple_choice: checked })}
                  />
                  <Label>Allow multiple selections</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={newPoll.is_anonymous}
                    onCheckedChange={(checked) => setNewPoll({ ...newPoll, is_anonymous: checked })}
                  />
                  <Label>Anonymous voting</Label>
                </div>
                <Button onClick={() => void handleCreatePoll()} className="w-full">
                  Create Poll
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading polls...</div>
        ) : polls.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No polls yet. Create the first one!
          </div>
        ) : (
          <div className="space-y-6">
            {polls.map((poll) => {
              const expired = isExpired(poll.expires_at);
              return (
                <Card key={poll.id} className="p-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-xl font-semibold">{poll.title}</h3>
                        <div className="flex gap-2">
                          {poll.is_anonymous && (
                            <Badge variant="secondary">Anonymous</Badge>
                          )}
                          {poll.is_multiple_choice && (
                            <Badge variant="secondary">Multiple Choice</Badge>
                          )}
                          {expired && (
                            <Badge variant="destructive">Expired</Badge>
                          )}
                        </div>
                      </div>
                      {poll.description && (
                        <p className="text-muted-foreground mt-2">{poll.description}</p>
                      )}
                      {poll.expires_at && !expired && (
                        <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          Expires {formatDistanceToNow(new Date(poll.expires_at), { addSuffix: true })}
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      {poll.options.map((option) => {
                        const percentage = poll.total_votes > 0
                          ? (option.vote_count / poll.total_votes) * 100
                          : 0;
                        const isVoted = poll.user_votes.includes(option.id);

                        return (
                          <div key={option.id} className="space-y-2">
                            <Button
                              variant={isVoted ? "default" : "outline"}
                              className="w-full justify-start text-left h-auto py-3"
                              onClick={() => !expired && void handleVote(poll.id, option.id)}
                              disabled={expired}
                            >
                              <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                  <span>{option.option_text}</span>
                                  <span className="text-sm">
                                    {option.vote_count} votes ({percentage.toFixed(1)}%)
                                  </span>
                                </div>
                                {poll.has_voted && (
                                  <Progress value={percentage} className="h-2" />
                                )}
                              </div>
                            </Button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2 border-t">
                      <div className="flex items-center gap-1">
                        <BarChart3 className="w-4 h-4" />
                        {poll.total_votes} total votes
                      </div>
                      <span>•</span>
                      <span>
                        Created {formatDistanceToNow(new Date(poll.created_at), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
