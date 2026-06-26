import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, CheckCircle, Plus, ArrowLeft, Users, Calendar } from "lucide-react";
import { format } from "date-fns";
import { useVote } from "@/hooks/useVote";
import { type Ballot } from "@/services/ballotsApi";

const Vote = () => {
  const navigate = useNavigate();
  const { ballots, myBallots, loading, activeTab, setActiveTab } = useVote();

  const getVoteTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      single_choice: "Single Choice",
      multiple_choice: "Multiple Choice",
      ranked_choice: "Ranked Choice",
      approval: "Approval Voting"
    };
    return labels[type] || type;
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: "#94a3b8",
      active: "#10b981",
      closed: "#f59e0b",
      archived: "#64748b"
    };
    return colors[status] || "#64748b";
  };

  const renderBallotCard = (ballot: Ballot, showManage = false) => {
    const hasVoted = ballot.voter_rolls?.[0]?.has_voted || false;

    return (
      <Card
        key={ballot.id}
        className="p-6 hover:shadow-xl transition-shadow cursor-pointer bg-white"
        onClick={() => navigate(`/vote/${ballot.id}`)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-bold text-xl mb-2">{ballot.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {ballot.description}
            </p>
          </div>
          <Badge style={{ backgroundColor: getStatusColor(ballot.status) }}>
            {ballot.status}
          </Badge>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle className="w-4 h-4" />
            {getVoteTypeLabel(ballot.vote_type)}
          </div>
          
          {ballot.close_date && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              Closes: {format(new Date(ballot.close_date), "MMM d, yyyy h:mm a")}
            </div>
          )}

          <div className="flex items-center gap-2 text-sm">
            {ballot.is_anonymous ? (
              <Badge variant="outline">Anonymous</Badge>
            ) : (
              <Badge variant="outline">Public</Badge>
            )}
            {ballot.show_live_results && (
              <Badge variant="outline">Live Results</Badge>
            )}
          </div>
        </div>

        {!showManage && hasVoted && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2 text-green-700">
            <CheckCircle className="w-5 h-5" />
            <span className="font-semibold">You've voted</span>
          </div>
        )}

        {!showManage && !hasVoted && ballot.status === "active" && (
          <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
            Cast Your Vote
          </Button>
        )}
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-cyan-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/civic-core")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to CivicCore
        </Button>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold mb-2 text-indigo-900">Ballots</h1>
            <p className="text-xl text-muted-foreground">
              Participate in secure, verified voting
            </p>
          </div>
          <Button 
            onClick={() => navigate("/vote/create")}
            className="bg-indigo-600 hover:bg-indigo-700"
            size="lg"
          >
            <Plus className="mr-2 h-5 w-5" />
            Create Ballot
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid grid-cols-2 w-full max-w-md bg-white">
            <TabsTrigger value="active">Active Ballots</TabsTrigger>
            <TabsTrigger value="my-ballots">My Ballots</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-8">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">Loading ballots...</p>
              </div>
            ) : ballots.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 mx-auto mb-4 text-indigo-400" />
                <p className="text-lg text-muted-foreground mb-4">No active ballots</p>
                <p className="text-sm text-muted-foreground">
                  Check back later or create your own ballot
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {ballots.map((ballot) => renderBallotCard(ballot))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="my-ballots" className="mt-8">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">Loading your ballots...</p>
              </div>
            ) : myBallots.length === 0 ? (
              <div className="text-center py-12">
                <Clock className="w-16 h-16 mx-auto mb-4 text-cyan-400" />
                <p className="text-lg text-muted-foreground mb-4">You haven't created any ballots yet</p>
                <Button 
                  onClick={() => navigate("/vote/create")}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  Create Your First Ballot
                </Button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {myBallots.map((ballot) => renderBallotCard(ballot, true))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Vote;
