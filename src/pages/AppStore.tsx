import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Smartphone, Tablet, Monitor, Watch, Car, Headphones, 
  Star, Download, TrendingUp, Sparkles, Clock, Gift,
  ChevronRight, Play
} from "lucide-react";

const deviceTabs = [
  { id: "phone", label: "Phone", icon: Smartphone },
  { id: "tablet", label: "Tablet", icon: Tablet },
  { id: "tv", label: "TV", icon: Monitor },
  { id: "watch", label: "Watch", icon: Watch },
  { id: "car", label: "Car", icon: Car },
  { id: "headset", label: "XR Headset", icon: Headphones },
];

const featuredApps = [
  {
    id: 1,
    title: "Relive your best moments of 2025",
    subtitle: "Your fave music, photos, and more",
    badge: "Trending",
    badgeColor: "bg-emerald-500",
    gradient: "from-amber-400 via-orange-400 to-rose-500",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&h=400&fit=crop",
    size: "large",
  },
  {
    id: 2,
    title: "Enjoy Super Fan discount and get LIVE Fest votes!",
    subtitle: "FaithStream - Videos, Shop & L...",
    badge: "Ends on 12/22",
    badgeColor: "bg-rose-500",
    appName: "FaithStream Pte. Ltd.",
    gradient: "from-purple-600 via-violet-600 to-indigo-700",
    image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=600&h=400&fit=crop",
    size: "medium",
  },
  {
    id: 3,
    title: "2025 Wrapped",
    subtitle: "Worship Music & More",
    badge: "Update available",
    badgeColor: "bg-blue-500",
    appName: "HolyTunes AB",
    gradient: "from-rose-500 via-red-500 to-orange-500",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    size: "medium",
  },
];

const chartFilters = ["Top free", "Top grossing", "Top paid"];

const topApps = [
  { rank: 1, name: "FaithGPT", category: "Productivity", icon: "🤖", rating: 4.8 },
  { rank: 2, name: "Prayer Journal", category: "Lifestyle", icon: "📖", rating: 4.9 },
  { rank: 3, name: "Worship Music", category: "Music", icon: "🎵", rating: 4.7 },
  { rank: 4, name: "Bible Lite", category: "Books", icon: "📚", rating: 4.8 },
  { rank: 5, name: "Daily Devotion", category: "Lifestyle", icon: "✨", rating: 4.6 },
  { rank: 6, name: "Church Finder", category: "Social", icon: "⛪", rating: 4.5 },
  { rank: 7, name: "FaithConnect", category: "Social", icon: "🤝", rating: 4.7 },
  { rank: 8, name: "Sermon Notes", category: "Productivity", icon: "📝", rating: 4.4 },
  { rank: 9, name: "Hymnal Plus", category: "Music", icon: "🎼", rating: 4.6 },
];

const categories = [
  { name: "Games", icon: "🎮", color: "from-purple-500 to-pink-500" },
  { name: "Apps", icon: "📱", color: "from-blue-500 to-cyan-500" },
  { name: "Books", icon: "📚", color: "from-amber-500 to-orange-500" },
  { name: "Kids", icon: "👶", color: "from-green-500 to-emerald-500" },
];

const editorsPicks = [
  {
    id: 1,
    name: "Scripture Memory",
    developer: "Faith Apps Inc.",
    icon: "📜",
    rating: 4.9,
    downloads: "1M+",
    image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=300&h=200&fit=crop",
  },
  {
    id: 2,
    name: "Community Connect",
    developer: "Church Tech",
    icon: "🏘️",
    rating: 4.7,
    downloads: "500K+",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&h=200&fit=crop",
  },
  {
    id: 3,
    name: "Meditation & Prayer",
    developer: "Peaceful Apps",
    icon: "🧘",
    rating: 4.8,
    downloads: "2M+",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=200&fit=crop",
  },
];

export default function AppStore() {
  const [activeDevice, setActiveDevice] = useState("phone");
  const [activeChart, setActiveChart] = useState("Top free");

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-6">
          {/* Device Tabs */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            {deviceTabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeDevice === tab.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveDevice(tab.id)}
                className={`flex items-center gap-2 rounded-full px-4 ${
                  activeDevice === tab.id 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-transparent border-border hover:bg-accent"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Featured Apps - Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
            {/* Large Featured Card */}
            <Card className="lg:col-span-5 relative overflow-hidden group cursor-pointer border-0">
              <div className={`absolute inset-0 bg-gradient-to-br ${featuredApps[0].gradient} opacity-90`} />
              <img 
                src={featuredApps[0].image} 
                alt={featuredApps[0].title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
              />
              <div className="relative p-6 h-[320px] flex flex-col justify-between">
                <Badge className={`${featuredApps[0].badgeColor} text-white w-fit`}>
                  {featuredApps[0].badge}
                </Badge>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {featuredApps[0].title}
                  </h3>
                  <p className="text-white/80">{featuredApps[0].subtitle}</p>
                </div>
              </div>
            </Card>

            {/* Medium Featured Cards */}
            <div className="lg:col-span-4">
              <Card className="relative overflow-hidden group cursor-pointer h-[320px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredApps[1].gradient} opacity-90`} />
                <img 
                  src={featuredApps[1].image} 
                  alt={featuredApps[1].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredApps[1].badgeColor} text-white w-fit`}>
                    {featuredApps[1].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {featuredApps[1].title}
                    </h3>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
                        📺
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm truncate">{featuredApps[1].subtitle}</p>
                        <p className="text-white/60 text-xs">{featuredApps[1].appName}</p>
                      </div>
                      <Button size="sm" variant="secondary" className="rounded-full text-xs">
                        Install
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Third Featured Card */}
            <div className="lg:col-span-3">
              <Card className="relative overflow-hidden group cursor-pointer h-[320px] border-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredApps[2].gradient} opacity-90`} />
                <img 
                  src={featuredApps[2].image} 
                  alt={featuredApps[2].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredApps[2].badgeColor} text-white w-fit`}>
                    {featuredApps[2].badge}
                  </Badge>
                  <div>
                    <h3 className="text-3xl font-black text-white mb-2">
                      {featuredApps[2].title}
                    </h3>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-lg">
                        🎵
                      </div>
                      <div>
                        <p className="text-white text-xs">{featuredApps[2].subtitle}</p>
                        <p className="text-white/60 text-xs">{featuredApps[2].appName}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Top Charts Section */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Top charts</h2>
              <Button variant="ghost" size="sm" className="text-primary">
                See more <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            {/* Chart Filters */}
            <div className="flex gap-2 mb-6">
              {chartFilters.map((filter) => (
                <Button
                  key={filter}
                  variant={activeChart === filter ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveChart(filter)}
                  className={`rounded-full ${
                    activeChart === filter 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-transparent border-border hover:bg-accent"
                  }`}
                >
                  {filter}
                </Button>
              ))}
            </div>

            {/* Apps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {topApps.map((app) => (
                <Card 
                  key={app.rank}
                  className="flex items-center gap-4 p-4 hover:bg-accent/50 transition-colors cursor-pointer border-border"
                >
                  <span className="text-muted-foreground font-medium w-6">{app.rank}</span>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-2xl">
                    {app.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground truncate">{app.name}</h3>
                    <p className="text-sm text-muted-foreground">{app.category}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {app.rating}
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Categories */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Browse by category</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Card 
                  key={category.name}
                  className={`p-6 cursor-pointer hover:scale-105 transition-transform border-0 bg-gradient-to-br ${category.color}`}
                >
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                </Card>
              ))}
            </div>
          </section>

          {/* Editor's Picks */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Editor's picks</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                See more <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {editorsPicks.map((app) => (
                <Card 
                  key={app.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer border-border"
                >
                  <div className="relative h-36">
                    <img 
                      src={app.image} 
                      alt={app.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-2xl">
                        {app.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground">{app.name}</h3>
                        <p className="text-sm text-muted-foreground">{app.developer}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {app.rating}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Download className="h-3 w-3" />
                        {app.downloads}
                      </div>
                      <Button size="sm" className="rounded-full">
                        Install
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* New Releases */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">New releases</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                See more <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: "Faith Tracker", icon: "📊", category: "Health" },
                { name: "Verse Daily", icon: "✝️", category: "Books" },
                { name: "Worship Keys", icon: "🎹", category: "Music" },
                { name: "Family Bible", icon: "👨‍👩‍👧‍👦", category: "Education" },
                { name: "Church Events", icon: "📅", category: "Social" },
                { name: "Grace Notes", icon: "🎶", category: "Music" },
              ].map((app, idx) => (
                <Card 
                  key={idx}
                  className="p-4 text-center hover:bg-accent/50 transition-colors cursor-pointer border-border"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-3xl mb-3">
                    {app.icon}
                  </div>
                  <h3 className="font-medium text-foreground text-sm truncate">{app.name}</h3>
                  <p className="text-xs text-muted-foreground">{app.category}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}
