import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { useVoting } from "@/hooks/useVoting";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Vote, Shield, Users, FileCheck, TrendingUp, Lock, Clock,
  Plus, ChevronRight, Star, Sparkles, CheckCircle, BarChart3,
  Calendar, Globe, Building, Zap
} from "lucide-react";

const voteTypes = [
  { id: "all", label: "All Ballots", icon: Vote },
  { id: "active", label: "Active Now", icon: Zap },
  { id: "upcoming", label: "Upcoming", icon: Calendar },
  { id: "completed", label: "Completed", icon: CheckCircle },
];

const featuredBallots = [
  {
    id: 1,
    title: "Community Leadership 2025",
    subtitle: "Vote for your next community leaders",
    badge: "Ending Soon",
    badgeColor: "bg-rose-500",
    gradient: "from-indigo-500 via-purple-600 to-rose-500",
    image: "https://images.unsplash.com/photo-1494172961521-33799ddd43a5?w=600&h=400&fit=crop",
    voters: 1247,
    endDate: "Dec 15",
  },
  {
    id: 2,
    title: "Ministry Budget Allocation",
    subtitle: "Help decide resource priorities",
    badge: "New",
    badgeColor: "bg-emerald-500",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop",
    voters: 432,
    endDate: "Dec 20",
  },
  {
    id: 3,
    title: "Event Planning Poll",
    subtitle: "Choose next quarter's events",
    badge: "Popular",
    badgeColor: "bg-amber-500",
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop",
    voters: 856,
    endDate: "Dec 18",
  },
];

const activeBallots = [
  { id: 1, title: "Youth Ministry Direction", type: "Single Choice", votes: 234, total: 500, status: "active", endsIn: "2 days" },
  { id: 2, title: "Worship Style Survey", type: "Multiple Choice", votes: 567, total: 800, status: "active", endsIn: "5 days" },
  { id: 3, title: "Outreach Program Priority", type: "Ranked Choice", votes: 189, total: 400, status: "active", endsIn: "1 week" },
  { id: 4, title: "Building Renovation Options", type: "Approval", votes: 421, total: 600, status: "active", endsIn: "3 days" },
  { id: 5, title: "Small Group Topics", type: "Multiple Choice", votes: 312, total: 450, status: "active", endsIn: "4 days" },
  { id: 6, title: "Service Time Preferences", type: "Single Choice", votes: 678, total: 1000, status: "active", endsIn: "6 days" },
];

const features = [
  { title: "ID Verified", description: "One person, one vote guaranteed", icon: Shield, color: "from-indigo-500 to-purple-600" },
  { title: "Flexible Types", description: "Single, multiple, ranked choice", icon: FileCheck, color: "from-cyan-500 to-blue-600" },
  { title: "Privacy Control", description: "Anonymous or public voting", icon: Lock, color: "from-violet-500 to-purple-600" },
  { title: "Live Results", description: "Real-time or hidden until close", icon: TrendingUp, color: "from-emerald-500 to-teal-600" },
];

const recentResults = [
  { title: "New Logo Selection", winner: "Option B - Modern Cross", votes: 1234, date: "Nov 28" },
  { title: "Annual Retreat Location", winner: "Mountain Lodge", votes: 867, date: "Nov 25" },
  { title: "Charity Partner Selection", winner: "Local Food Bank", votes: 1456, date: "Nov 20" },
];

const Voting = () => {
  const navigate = useNavigate();
  const { activeFilter, setActiveFilter, handleVote } = useVoting();

  const handleCreateBallot = () => {
    navigate("/create-ballot");
  };

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-6">
          {/* Vote Type Tabs */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {voteTypes.map((type) => (
                <Button
                  key={type.id}
                  variant={activeFilter === type.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveFilter(type.id)}
                  className={`flex items-center gap-2 rounded-full px-4 ${
                    activeFilter === type.id 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-transparent border-border hover:bg-accent"
                  }`}
                >
                  <type.icon className="h-4 w-4" />
                  {type.label}
                </Button>
              ))}
            </div>
            <Button onClick={handleCreateBallot} className="rounded-full">
              <Plus className="h-4 w-4 mr-2" />
              Create Ballot
            </Button>
          </div>

          {/* Featured Ballots - Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
            <Card className="lg:col-span-5 relative overflow-hidden group cursor-pointer border-0">
              <div className={`absolute inset-0 bg-gradient-to-br ${featuredBallots[0].gradient} opacity-90`} />
              <img 
                src={featuredBallots[0].image} 
                alt={featuredBallots[0].title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
              />
              <div className="relative p-6 h-[320px] flex flex-col justify-between">
                <Badge className={`${featuredBallots[0].badgeColor} text-white w-fit`}>
                  <Clock className="h-3 w-3 mr-1" />
                  {featuredBallots[0].badge}
                </Badge>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{featuredBallots[0].title}</h3>
                  <p className="text-white/80 mb-3">{featuredBallots[0].subtitle}</p>
                  <div className="flex items-center gap-4 text-white/70 text-sm">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {featuredBallots[0].voters} voted
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Ends {featuredBallots[0].endDate}
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            <div className="lg:col-span-4">
              <Card className="relative overflow-hidden group cursor-pointer h-[320px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredBallots[1].gradient} opacity-90`} />
                <img 
                  src={featuredBallots[1].image} 
                  alt={featuredBallots[1].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredBallots[1].badgeColor} text-white w-fit`}>
                    <Sparkles className="h-3 w-3 mr-1" />
                    {featuredBallots[1].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{featuredBallots[1].title}</h3>
                    <p className="text-white/80 text-sm mb-2">{featuredBallots[1].subtitle}</p>
                    <div className="flex items-center gap-3 text-white/70 text-xs">
                      <span>{featuredBallots[1].voters} voted</span>
                      <span>Ends {featuredBallots[1].endDate}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className="relative overflow-hidden group cursor-pointer h-[320px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredBallots[2].gradient} opacity-90`} />
                <img 
                  src={featuredBallots[2].image} 
                  alt={featuredBallots[2].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredBallots[2].badgeColor} text-white w-fit`}>
                    <Star className="h-3 w-3 mr-1 fill-white" />
                    {featuredBallots[2].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{featuredBallots[2].title}</h3>
                    <p className="text-white/80 text-sm">{featuredBallots[2].subtitle}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Active Ballots */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-500" />
                <h2 className="text-2xl font-bold text-foreground">Active ballots</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                See all <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeBallots.map((ballot) => (
                <Card 
                  key={ballot.id}
                  className="p-5 hover:shadow-lg transition-all cursor-pointer border-border"
                  onClick={() => handleVote(ballot.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {ballot.type}
                    </Badge>
                    <Badge className="bg-emerald-500 text-white text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      {ballot.endsIn}
                    </Badge>
                  </div>
                  
                  <h3 className="font-semibold text-foreground mb-3">{ballot.title}</h3>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Participation</span>
                      <span className="font-medium text-foreground">{Math.round((ballot.votes / ballot.total) * 100)}%</span>
                    </div>
                    <Progress value={(ballot.votes / ballot.total) * 100} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{ballot.votes} votes</span>
                      <span>{ballot.total} eligible</span>
                    </div>
                  </div>

                  <Button className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
                    <Vote className="mr-2 h-4 w-4" />
                    Cast Vote
                  </Button>
                </Card>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Built for integrity</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {features.map((feature) => (
                <Card 
                  key={feature.title}
                  className={`p-6 cursor-pointer hover:scale-105 transition-transform border-0 bg-gradient-to-br ${feature.color}`}
                >
                  <feature.icon className="h-8 w-8 text-white mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-white/80 text-sm">{feature.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* Recent Results */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Recent results</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                View all <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentResults.map((result, idx) => (
                <Card 
                  key={idx}
                  className="p-5 hover:bg-accent/50 transition-colors cursor-pointer border-border"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                    <Badge variant="secondary" className="text-xs">{result.date}</Badge>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{result.title}</h3>
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    <span className="text-muted-foreground">Winner:</span>
                    <span className="font-medium text-foreground">{result.winner}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{result.votes} total votes</p>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA Banner */}
          <section className="mb-12">
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-600">
              <div className="relative p-8 md:p-12 text-center">
                <Shield className="h-16 w-16 text-white mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Trusted Decision-Making
                </h2>
                <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
                  No data mining. No advertising. Just secure, transparent governance for your community.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-white text-indigo-700 hover:bg-white/90"
                    onClick={handleCreateBallot}
                  >
                    <Plus className="mr-2 h-5 w-5" />
                    Create Your First Ballot
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </Card>
          </section>
        </div>
      </div>
    </PageLayout>
  );
};

export default Voting;
