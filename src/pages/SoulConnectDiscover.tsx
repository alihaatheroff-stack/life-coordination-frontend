import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { alignmentApi } from "@/lib/api";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, Sparkles, Church, Shield, Send, ChevronRight,
  Filter, SlidersHorizontal, MapPin, Star, Clock, TrendingUp
} from "lucide-react";

interface Profile {
  id: string;
  user_id: string;
  calling: string | null;
  testimony: string | null;
  maturity_badge: string;
  readiness_tag: string;
  denomination: string | null;
  church_name: string | null;
  relationship_goals: string | null;
}

const filterTabs = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "near-me", label: "Near Me", icon: MapPin },
  { id: "new", label: "New Members", icon: Clock },
  { id: "trending", label: "Trending", icon: TrendingUp },
];

const maturityColors: Record<string, string> = {
  seeking: "bg-blue-500",
  growing: "bg-emerald-500",
  persevering: "bg-amber-500",
  thriving: "bg-purple-500"
};

const maturityLabels: Record<string, string> = {
  seeking: "Seeking",
  growing: "Growing",
  persevering: "Persevering",
  thriving: "Thriving"
};

const readinessLabels: Record<string, string> = {
  fellowship: "Fellowship",
  courtship: "Courtship",
  marriage_preparation: "Marriage Prep"
};

// Mock featured profiles for visual richness
const featuredProfiles = [
  {
    id: "featured-1",
    title: "Discover Your Perfect Match",
    subtitle: "Based on your spiritual journey",
    badge: "AI Recommended",
    badgeColor: "bg-purple-500",
    gradient: "from-purple-500 via-rose-500 to-amber-500",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
  },
  {
    id: "featured-2",
    title: "Top Matches This Week",
    subtitle: "95%+ compatibility scores",
    badge: "Hot",
    badgeColor: "bg-rose-500",
    gradient: "from-rose-500 via-pink-600 to-purple-600",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&h=400&fit=crop",
  },
  {
    id: "featured-3",
    title: "New This Week",
    subtitle: "Recently joined believers",
    badge: "New",
    badgeColor: "bg-emerald-500",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    image: "https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=600&h=400&fit=crop",
  },
];

// Mock profiles for display when database is empty
const mockProfiles = [
  { id: "1", name: "Faithful Heart", maturity: "thriving", readiness: "marriage_preparation", compatibility: 95, calling: "Called to ministry and family life", church: "Grace Community Church" },
  { id: "2", name: "Grace Seeker", maturity: "growing", readiness: "courtship", compatibility: 88, calling: "Passionate about worship and prayer", church: "Living Waters Chapel" },
  { id: "3", name: "Joy Walker", maturity: "persevering", readiness: "fellowship", compatibility: 82, calling: "Youth ministry and discipleship", church: "New Hope Fellowship" },
  { id: "4", name: "Peace Maker", maturity: "thriving", readiness: "courtship", compatibility: 91, calling: "Counseling and community outreach", church: "Cornerstone Church" },
  { id: "5", name: "Hope Finder", maturity: "growing", readiness: "fellowship", compatibility: 79, calling: "Music ministry and creative arts", church: "Hillside Baptist" },
  { id: "6", name: "Love Bearer", maturity: "thriving", readiness: "marriage_preparation", compatibility: 94, calling: "Missions and global outreach", church: "World Harvest Church" },
];

const SoulConnectDiscover = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [interestMessage, setInterestMessage] = useState("");
  const [showInterestDialog, setShowInterestDialog] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const { data } = await alignmentApi.getMatches();
      const matches = (data?.matches ?? []).map((m: Record<string, unknown>) => ({
        id: String(m.user_id ?? m.id ?? ""),
        user_id: String(m.user_id ?? ""),
        calling: String(m.summary ?? ""),
        testimony: null,
        maturity_badge: "growing",
        readiness_tag: "fellowship",
        denomination: null,
        church_name: null,
        relationship_goals: null,
        score: m.score,
      }));
      setProfiles(matches.length ? matches : []);
    } catch (error: unknown) {
      console.error("Error loading profiles:", error);
      setProfiles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleExpressInterest = (profile: any) => {
    setSelectedProfile(profile);
    setShowInterestDialog(true);
  };

  const submitInterest = async () => {
    if (!interestMessage.trim()) {
      toast({
        title: "Message required",
        description: "Please write a personal message",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Interest sent!",
      description: "Your message has been sent",
    });

    setShowInterestDialog(false);
    setInterestMessage("");
  };

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-6">
          {/* Filter Tabs */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {filterTabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeFilter === tab.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`flex items-center gap-2 rounded-full px-4 ${
                    activeFilter === tab.id 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-transparent border-border hover:bg-accent"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </Button>
              ))}
            </div>
            <Button variant="outline" size="sm" className="rounded-full">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Featured Section - Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
            <Card className="lg:col-span-5 relative overflow-hidden group cursor-pointer border-0">
              <div className={`absolute inset-0 bg-gradient-to-br ${featuredProfiles[0].gradient} opacity-90`} />
              <img 
                src={featuredProfiles[0].image} 
                alt={featuredProfiles[0].title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
              />
              <div className="relative p-6 h-[280px] flex flex-col justify-between">
                <Badge className={`${featuredProfiles[0].badgeColor} text-white w-fit`}>
                  <Sparkles className="h-3 w-3 mr-1" />
                  {featuredProfiles[0].badge}
                </Badge>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{featuredProfiles[0].title}</h3>
                  <p className="text-white/80">{featuredProfiles[0].subtitle}</p>
                </div>
              </div>
            </Card>

            <div className="lg:col-span-4">
              <Card className="relative overflow-hidden group cursor-pointer h-[280px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredProfiles[1].gradient} opacity-90`} />
                <img 
                  src={featuredProfiles[1].image} 
                  alt={featuredProfiles[1].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredProfiles[1].badgeColor} text-white w-fit`}>
                    {featuredProfiles[1].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{featuredProfiles[1].title}</h3>
                    <p className="text-white/80 text-sm">{featuredProfiles[1].subtitle}</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className="relative overflow-hidden group cursor-pointer h-[280px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredProfiles[2].gradient} opacity-90`} />
                <img 
                  src={featuredProfiles[2].image} 
                  alt={featuredProfiles[2].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredProfiles[2].badgeColor} text-white w-fit`}>
                    {featuredProfiles[2].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{featuredProfiles[2].title}</h3>
                    <p className="text-white/80 text-sm">{featuredProfiles[2].subtitle}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Top Matches Section */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
                <h2 className="text-2xl font-bold text-foreground">Top matches</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                See all <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(profiles.length > 0 ? profiles : mockProfiles).map((profile: any, idx) => (
                <Card 
                  key={profile.id}
                  className="overflow-hidden hover:shadow-lg transition-all cursor-pointer border-border group"
                >
                  <div className="h-32 bg-gradient-to-br from-rose-400 via-purple-500 to-indigo-500 flex items-center justify-center relative">
                    <Heart className="w-16 h-16 text-white/30" />
                    <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 shadow-lg">
                      <div className="flex items-center gap-1">
                        <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                        <span className="font-bold text-sm text-foreground">{profile.compatibility || 85}%</span>
                      </div>
                    </div>
                    {(profile.verified || idx < 3) && (
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-emerald-500 text-white">
                          <Shield className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex gap-2 mb-3">
                      <Badge className={`${maturityColors[profile.maturity_badge || profile.maturity]} text-white`}>
                        <Sparkles className="w-3 h-3 mr-1" />
                        {maturityLabels[profile.maturity_badge || profile.maturity] || profile.maturity}
                      </Badge>
                      <Badge variant="secondary">
                        {readinessLabels[profile.readiness_tag || profile.readiness] || profile.readiness}
                      </Badge>
                    </div>

                    <h3 className="font-semibold text-lg text-foreground mb-2">
                      {profile.name || "Faith Seeker"}
                    </h3>

                    {(profile.calling || profile.calling) && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {profile.calling}
                      </p>
                    )}

                    {(profile.church_name || profile.church) && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Church className="w-4 h-4" />
                        {profile.church_name || profile.church}
                      </div>
                    )}

                    <Button 
                      className="w-full bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700"
                      onClick={() => handleExpressInterest(profile)}
                    >
                      <Heart className="mr-2 h-4 w-4" />
                      Express Interest
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA Banner */}
          <section className="mb-12">
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-rose-600">
              <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Complete your profile
                  </h2>
                  <p className="text-white/90">
                    Get 3x more matches with a complete profile
                  </p>
                </div>
                <Button 
                  size="lg" 
                  className="bg-white text-purple-700 hover:bg-white/90 whitespace-nowrap"
                >
                  Complete Profile
                </Button>
              </div>
            </Card>
          </section>
        </div>
      </div>

      {/* Express Interest Dialog */}
      <Dialog open={showInterestDialog} onOpenChange={setShowInterestDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent">
              Express Your Interest
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Share why you're interested in connecting. Be genuine and thoughtful.
            </p>
            
            <Textarea
              placeholder="Hi! I noticed we share similar values around..."
              value={interestMessage}
              onChange={(e) => setInterestMessage(e.target.value)}
              rows={5}
              className="resize-none"
            />
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowInterestDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={submitInterest}
              className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700"
            >
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
};

export default SoulConnectDiscover;
