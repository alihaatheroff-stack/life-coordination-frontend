import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, Users, Shield, Sparkles, PawPrint, Book, 
  ChevronRight, Star, Compass, MessageCircle, Video,
  Crown, Zap, Clock, TrendingUp, Search
} from "lucide-react";

const connectionTypes = [
  { id: "fellowship", label: "Fellowship", icon: Users },
  { id: "courtship", label: "Courtship", icon: Heart },
  { id: "marriage", label: "Marriage Prep", icon: Crown },
  { id: "pet-mates", label: "Pet Mates", icon: PawPrint },
];

const featuredStories = [
  {
    id: 1,
    title: "Found My Forever Person",
    subtitle: "Sarah & David's Journey",
    badge: "Success Story",
    badgeColor: "bg-rose-500",
    gradient: "from-rose-400 via-pink-500 to-purple-600",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
    size: "large",
  },
  {
    id: 2,
    title: "Pet Playdate Success!",
    subtitle: "Our dogs brought us together",
    badge: "Pet Connection",
    badgeColor: "bg-amber-500",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop",
    size: "medium",
  },
  {
    id: 3,
    title: "Faith First Dating",
    subtitle: "How we put God at center",
    badge: "Featured",
    badgeColor: "bg-purple-500",
    gradient: "from-purple-500 via-violet-600 to-indigo-700",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&h=400&fit=crop",
    size: "medium",
  },
];

const quickActions = [
  { name: "Discover", icon: Compass, color: "from-purple-500 to-pink-500", path: "/soulconnect-discover" },
  { name: "Compatibility", icon: Heart, color: "from-rose-500 to-orange-500", path: "/soulconnect-compass" },
  { name: "Messages", icon: MessageCircle, color: "from-blue-500 to-cyan-500", path: "/messages" },
  { name: "Video Date", icon: Video, color: "from-green-500 to-emerald-500", path: "/video-chat" },
];

const featuredProfiles = [
  { id: 1, name: "Faithful Heart", maturity: "Thriving", readiness: "Marriage Prep", compatibility: 95, verified: true },
  { id: 2, name: "Grace Seeker", maturity: "Growing", readiness: "Courtship", compatibility: 88, verified: true },
  { id: 3, name: "Joy Walker", maturity: "Persevering", readiness: "Fellowship", compatibility: 82, verified: true },
  { id: 4, name: "Peace Maker", maturity: "Thriving", readiness: "Courtship", compatibility: 91, verified: true },
  { id: 5, name: "Hope Finder", maturity: "Growing", readiness: "Fellowship", compatibility: 79, verified: true },
  { id: 6, name: "Love Bearer", maturity: "Thriving", readiness: "Marriage Prep", compatibility: 94, verified: true },
];

const coreValues = [
  { title: "Verified & Safe", description: "ID-verified through JN's trusted security", icon: Shield, color: "from-emerald-500 to-teal-600" },
  { title: "Spiritual Alignment", description: "Match on doctrine & maturity level", icon: Book, color: "from-purple-500 to-indigo-600" },
  { title: "Pet-Inclusive", description: "Showcase your furry family members", icon: PawPrint, color: "from-amber-500 to-orange-600" },
  { title: "Purposeful", description: "Intentional connections, not swipes", icon: Heart, color: "from-rose-500 to-pink-600" },
];

const newMembers = [
  { name: "Light Seeker", badge: "New", icon: "✨" },
  { name: "Faith Journey", badge: "Verified", icon: "🛡️" },
  { name: "Blessed Path", badge: "New", icon: "🌟" },
  { name: "Grace Filled", badge: "Active", icon: "💫" },
  { name: "Love Witness", badge: "New", icon: "💝" },
  { name: "Hope Eternal", badge: "Verified", icon: "🙏" },
];

const SoulConnect = () => {
  const navigate = useNavigate();
  const [activeType, setActiveType] = useState("fellowship");

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-6">
          {/* Connection Type Tabs */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            {connectionTypes.map((type) => (
              <Button
                key={type.id}
                variant={activeType === type.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveType(type.id)}
                className={`flex items-center gap-2 rounded-full px-4 ${
                  activeType === type.id 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-transparent border-border hover:bg-accent"
                }`}
              >
                <type.icon className="h-4 w-4" />
                {type.label}
              </Button>
            ))}
          </div>

          {/* Featured Stories - Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
            {/* Large Featured Card */}
            <Card className="lg:col-span-5 relative overflow-hidden group cursor-pointer border-0">
              <div className={`absolute inset-0 bg-gradient-to-br ${featuredStories[0].gradient} opacity-90`} />
              <img 
                src={featuredStories[0].image} 
                alt={featuredStories[0].title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
              />
              <div className="relative p-6 h-[320px] flex flex-col justify-between">
                <Badge className={`${featuredStories[0].badgeColor} text-white w-fit`}>
                  {featuredStories[0].badge}
                </Badge>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {featuredStories[0].title}
                  </h3>
                  <p className="text-white/80">{featuredStories[0].subtitle}</p>
                </div>
              </div>
            </Card>

            {/* Medium Featured Cards */}
            <div className="lg:col-span-4">
              <Card className="relative overflow-hidden group cursor-pointer h-[320px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredStories[1].gradient} opacity-90`} />
                <img 
                  src={featuredStories[1].image} 
                  alt={featuredStories[1].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredStories[1].badgeColor} text-white w-fit`}>
                    {featuredStories[1].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {featuredStories[1].title}
                    </h3>
                    <p className="text-white/80 text-sm">{featuredStories[1].subtitle}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <PawPrint className="h-5 w-5 text-white" />
                      <span className="text-white/80 text-sm">Pet-powered love story</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Third Featured Card */}
            <div className="lg:col-span-3">
              <Card className="relative overflow-hidden group cursor-pointer h-[320px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredStories[2].gradient} opacity-90`} />
                <img 
                  src={featuredStories[2].image} 
                  alt={featuredStories[2].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredStories[2].badgeColor} text-white w-fit`}>
                    {featuredStories[2].badge}
                  </Badge>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {featuredStories[2].title}
                    </h3>
                    <p className="text-white/80 text-sm">{featuredStories[2].subtitle}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Quick Actions */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Quick actions</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action) => (
                <Card 
                  key={action.name}
                  className={`p-6 cursor-pointer hover:scale-105 transition-transform border-0 bg-gradient-to-br ${action.color}`}
                  onClick={() => navigate(action.path)}
                >
                  <action.icon className="h-8 w-8 text-white mb-3" />
                  <h3 className="text-lg font-semibold text-white">{action.name}</h3>
                </Card>
              ))}
            </div>
          </section>

          {/* Featured Profiles */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Top matches for you</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate("/soulconnect-discover")}>
                See all <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredProfiles.map((profile) => (
                <Card 
                  key={profile.id}
                  className="flex items-center gap-4 p-4 hover:bg-accent/50 transition-colors cursor-pointer border-border"
                >
                  <span className="text-muted-foreground font-medium w-6">{profile.id}</span>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-purple-500 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground truncate">{profile.name}</h3>
                      {profile.verified && <Shield className="h-4 w-4 text-primary" />}
                    </div>
                    <p className="text-sm text-muted-foreground">{profile.maturity} • {profile.readiness}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-rose-500">
                    <Heart className="h-3 w-3 fill-rose-500" />
                    {profile.compatibility}%
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Core Values */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Why SoulConnect?</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {coreValues.map((value) => (
                <Card 
                  key={value.title}
                  className={`p-6 cursor-pointer hover:scale-105 transition-transform border-0 bg-gradient-to-br ${value.color}`}
                >
                  <value.icon className="h-8 w-8 text-white mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-1">{value.title}</h3>
                  <p className="text-white/80 text-sm">{value.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* New Members */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">New to SoulConnect</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                See more <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {newMembers.map((member, idx) => (
                <Card 
                  key={idx}
                  className="p-4 text-center hover:bg-accent/50 transition-colors cursor-pointer border-border"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-rose-400 to-purple-500 flex items-center justify-center text-3xl mb-3">
                    {member.icon}
                  </div>
                  <h3 className="font-medium text-foreground text-sm truncate">{member.name}</h3>
                  <Badge variant="secondary" className="mt-2 text-xs">{member.badge}</Badge>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA Banner */}
          <section className="mb-12">
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-purple-600 via-rose-600 to-amber-600">
              <div className="relative p-8 md:p-12 text-center">
                <Heart className="h-16 w-16 text-white mx-auto mb-4 fill-white/20" />
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  You Are Valued. You Are Seen.
                </h2>
                <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
                  Not a commodity to swipe. A whole soul on a sacred journey.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-white text-purple-700 hover:bg-white/90"
                    onClick={() => navigate("/soulconnect-discover")}
                  >
                    Start Your Journey
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                    onClick={() => navigate("/register")}
                  >
                    Create Profile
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

export default SoulConnect;
