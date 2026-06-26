import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Heart, Sparkles, Shield, ChevronRight, Compass, 
  Star, Zap, Target, Users, BookOpen, Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const compatibilityFactors = [
  { id: "doctrine", label: "Doctrine Match", icon: BookOpen },
  { id: "maturity", label: "Maturity Level", icon: Sparkles },
  { id: "goals", label: "Relationship Goals", icon: Target },
  { id: "values", label: "Core Values", icon: Heart },
];

const featuredCompatibility = [
  {
    id: 1,
    title: "Your Compatibility Score",
    subtitle: "See what makes you unique",
    badge: "Personalized",
    badgeColor: "bg-purple-500",
    gradient: "from-purple-500 via-indigo-600 to-blue-600",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Perfect Matches",
    subtitle: "90%+ compatibility",
    badge: "Premium",
    badgeColor: "bg-amber-500",
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Rising Stars",
    subtitle: "High potential matches",
    badge: "Trending",
    badgeColor: "bg-emerald-500",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
  },
];

// Mock compatibility data
const mockCompatibilityProfiles = [
  { id: 1, name: "Faithful Heart", compatibility: 98, doctrine: 95, maturity: 100, goals: 98, values: 99, badge: "thriving", readiness: "Marriage Prep" },
  { id: 2, name: "Grace Seeker", compatibility: 94, doctrine: 92, maturity: 95, goals: 94, values: 96, badge: "thriving", readiness: "Courtship" },
  { id: 3, name: "Joy Walker", compatibility: 91, doctrine: 88, maturity: 92, goals: 93, values: 91, badge: "growing", readiness: "Courtship" },
  { id: 4, name: "Peace Maker", compatibility: 89, doctrine: 90, maturity: 88, goals: 89, values: 88, badge: "persevering", readiness: "Fellowship" },
  { id: 5, name: "Hope Finder", compatibility: 86, doctrine: 85, maturity: 87, goals: 86, values: 86, badge: "growing", readiness: "Fellowship" },
  { id: 6, name: "Love Bearer", compatibility: 84, doctrine: 82, maturity: 85, goals: 84, values: 85, badge: "seeking", readiness: "Fellowship" },
];

const maturityColors: Record<string, string> = {
  seeking: "bg-blue-500",
  growing: "bg-emerald-500",
  persevering: "bg-amber-500",
  thriving: "bg-purple-500"
};

const SoulConnectCompass = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("doctrine");

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 500);
  }, []);

  const handleExpressInterest = (profileId: number) => {
    toast({
      title: "Interest expressed!",
      description: "They'll be notified of your interest",
    });
  };

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-6">
          {/* Compatibility Factor Tabs */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            {compatibilityFactors.map((factor) => (
              <Button
                key={factor.id}
                variant={activeFilter === factor.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(factor.id)}
                className={`flex items-center gap-2 rounded-full px-4 ${
                  activeFilter === factor.id 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-transparent border-border hover:bg-accent"
                }`}
              >
                <factor.icon className="h-4 w-4" />
                {factor.label}
              </Button>
            ))}
          </div>

          {/* Featured Section - Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
            <Card className="lg:col-span-5 relative overflow-hidden group cursor-pointer border-0">
              <div className={`absolute inset-0 bg-gradient-to-br ${featuredCompatibility[0].gradient} opacity-90`} />
              <img 
                src={featuredCompatibility[0].image} 
                alt={featuredCompatibility[0].title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
              />
              <div className="relative p-6 h-[280px] flex flex-col justify-between">
                <Badge className={`${featuredCompatibility[0].badgeColor} text-white w-fit`}>
                  <Compass className="h-3 w-3 mr-1" />
                  {featuredCompatibility[0].badge}
                </Badge>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{featuredCompatibility[0].title}</h3>
                  <p className="text-white/80">{featuredCompatibility[0].subtitle}</p>
                  <Button className="mt-4 bg-white/20 backdrop-blur hover:bg-white/30 text-white border-white/30">
                    Take Assessment
                  </Button>
                </div>
              </div>
            </Card>

            <div className="lg:col-span-4">
              <Card className="relative overflow-hidden group cursor-pointer h-[280px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredCompatibility[1].gradient} opacity-90`} />
                <img 
                  src={featuredCompatibility[1].image} 
                  alt={featuredCompatibility[1].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredCompatibility[1].badgeColor} text-white w-fit`}>
                    <Star className="h-3 w-3 mr-1 fill-white" />
                    {featuredCompatibility[1].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{featuredCompatibility[1].title}</h3>
                    <p className="text-white/80 text-sm">{featuredCompatibility[1].subtitle}</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className="relative overflow-hidden group cursor-pointer h-[280px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredCompatibility[2].gradient} opacity-90`} />
                <img 
                  src={featuredCompatibility[2].image} 
                  alt={featuredCompatibility[2].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredCompatibility[2].badgeColor} text-white w-fit`}>
                    <Zap className="h-3 w-3 mr-1" />
                    {featuredCompatibility[2].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{featuredCompatibility[2].title}</h3>
                    <p className="text-white/80 text-sm">{featuredCompatibility[2].subtitle}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Top Compatibility Matches */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Highest compatibility</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                See all <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCompatibilityProfiles.map((profile, idx) => (
                <Card 
                  key={profile.id}
                  className="overflow-hidden hover:shadow-lg transition-all cursor-pointer border-border"
                >
                  <div className="h-24 bg-gradient-to-br from-indigo-500 via-purple-500 to-rose-500 flex items-center justify-center relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl font-black text-white">{profile.compatibility}%</div>
                        <div className="text-white/80 text-sm">Match</div>
                      </div>
                    </div>
                    {idx < 3 && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-amber-500 text-white">
                          <Star className="h-3 w-3 mr-1 fill-white" />
                          Top {idx + 1}
                        </Badge>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-purple-500 flex items-center justify-center">
                          <Heart className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{profile.name}</h3>
                          <p className="text-xs text-muted-foreground">{profile.readiness}</p>
                        </div>
                      </div>
                      <Badge className={`${maturityColors[profile.badge]} text-white text-xs`}>
                        {profile.badge}
                      </Badge>
                    </div>

                    {/* Compatibility Breakdown */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Doctrine</span>
                        <span className="font-medium text-foreground">{profile.doctrine}%</span>
                      </div>
                      <Progress value={profile.doctrine} className="h-1.5" />
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Maturity</span>
                        <span className="font-medium text-foreground">{profile.maturity}%</span>
                      </div>
                      <Progress value={profile.maturity} className="h-1.5" />
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Goals</span>
                        <span className="font-medium text-foreground">{profile.goals}%</span>
                      </div>
                      <Progress value={profile.goals} className="h-1.5" />
                    </div>

                    <Button 
                      className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                      onClick={() => handleExpressInterest(profile.id)}
                    >
                      <Heart className="mr-2 h-4 w-4" />
                      Connect
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* How Compatibility Works */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">How we calculate compatibility</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "Doctrine Match", description: "Shared theological beliefs", icon: BookOpen, color: "from-blue-500 to-indigo-600" },
                { title: "Maturity Level", description: "Spiritual growth alignment", icon: Sparkles, color: "from-purple-500 to-violet-600" },
                { title: "Relationship Goals", description: "Compatible intentions", icon: Target, color: "from-rose-500 to-pink-600" },
                { title: "Core Values", description: "Life priorities alignment", icon: Heart, color: "from-amber-500 to-orange-600" },
              ].map((item) => (
                <Card 
                  key={item.title}
                  className={`p-6 cursor-pointer hover:scale-105 transition-transform border-0 bg-gradient-to-br ${item.color}`}
                >
                  <item.icon className="h-8 w-8 text-white mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-white/80 text-sm">{item.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA Banner */}
          <section className="mb-12">
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700">
              <div className="relative p-8 md:p-12 text-center">
                <Compass className="h-16 w-16 text-white mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Find Your Perfect Match
                </h2>
                <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
                  Our AI-powered compatibility system analyzes 40+ dimensions to find your ideal covenant partner
                </p>
                <Button 
                  size="lg" 
                  className="bg-white text-purple-700 hover:bg-white/90"
                  onClick={() => navigate("/soulconnect-discover")}
                >
                  Start Matching
                </Button>
              </div>
            </Card>
          </section>
        </div>
      </div>
    </PageLayout>
  );
};

export default SoulConnectCompass;
