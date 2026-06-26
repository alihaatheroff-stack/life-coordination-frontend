import { useNavigate } from "react-router-dom";
import { CoordinatorLayout } from "@/components/coordinator/CoordinatorLayout";
import { useNews } from "@/hooks/useNews";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Search, TrendingUp, Clock, ChevronRight, ExternalLink,
  Newspaper, Globe, Landmark, Briefcase, Cpu, Film, Trophy,
  FlaskConical, HeartPulse, MapPin, Star, Plus, Bookmark,
  MoreVertical, Share2, ThumbsDown, Eye
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

/* ── category config ── */
const CATEGORIES = [
  { id: "for-you",    label: "For you",        icon: Star },
  { id: "following",  label: "Following",      icon: Plus },
  { id: "showcase",   label: "News Showcase",  icon: Newspaper },
  { id: "us",         label: "U.S.",           icon: Landmark },
  { id: "world",      label: "World",          icon: Globe },
  { id: "local",      label: "Local",          icon: MapPin },
  { id: "business",   label: "Business",       icon: Briefcase },
  { id: "technology", label: "Technology",      icon: Cpu },
  { id: "entertainment", label: "Entertainment", icon: Film },
  { id: "sports",     label: "Sports",         icon: Trophy },
  { id: "science",    label: "Science",        icon: FlaskConical },
  { id: "health",     label: "Health",         icon: HeartPulse },
] as const;

type CategoryId = typeof CATEGORIES[number]["id"];

/* ── sample data ── */
interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceIcon: string;
  image: string;
  timeAgo: string;
  category: CategoryId;
  isTopStory?: boolean;
}

const SAMPLE: NewsItem[] = [
  { id: "1", title: "Global Markets Rally as Trade Tensions Ease", summary: "Major stock indices surged worldwide as new agreements reduce tariff uncertainty for key sectors.", source: "Reuters", sourceIcon: "R", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600", timeAgo: "2h ago", category: "business", isTopStory: true },
  { id: "2", title: "SpaceX Completes Successful Starship Test Flight", summary: "The latest test marks a significant milestone toward fully reusable space transportation systems.", source: "Space News", sourceIcon: "S", image: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=600", timeAgo: "4h ago", category: "technology", isTopStory: true },
  { id: "3", title: "Healthcare Workers Call for Better Mental Health Support", summary: "A new survey reveals rising burnout rates among frontline medical professionals.", source: "Health Today", sourceIcon: "H", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600", timeAgo: "5h ago", category: "health" },
  { id: "4", title: "Summer Olympics Preview: Athletes to Watch", summary: "From track and field to swimming, these competitors are expected to dominate the games.", source: "ESPN", sourceIcon: "E", image: "https://images.unsplash.com/photo-1461896836934-bd45ba24e716?w=600", timeAgo: "3h ago", category: "sports", isTopStory: true },
  { id: "5", title: "New Study Reveals High CO2 Levels in Urban Areas", summary: "Scientists warn that rising carbon dioxide concentrations in cities demand urgent policy action.", source: "Nature", sourceIcon: "N", image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600", timeAgo: "6h ago", category: "science" },
  { id: "6", title: "Award Season Kicks Off with Surprise Nominations", summary: "Several indie films earn major nods while blockbusters face an uphill battle.", source: "Variety", sourceIcon: "V", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600", timeAgo: "1h ago", category: "entertainment" },
  { id: "7", title: "Congress Debates New Infrastructure Spending Bill", summary: "Lawmakers weigh billions in funding for roads, bridges, and broadband expansion.", source: "AP News", sourceIcon: "A", image: "https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?w=600", timeAgo: "7h ago", category: "us" },
  { id: "8", title: "European Leaders Meet to Discuss Energy Security", summary: "The summit focuses on reducing fossil fuel dependence and accelerating renewable energy adoption.", source: "BBC", sourceIcon: "B", image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=600", timeAgo: "8h ago", category: "world" },
  { id: "9", title: "Local Community Garden Wins National Award", summary: "The volunteer-run project in downtown has transformed an empty lot into a green oasis.", source: "Local Herald", sourceIcon: "L", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600", timeAgo: "12h ago", category: "local" },
  { id: "10", title: "AI Breakthrough: New Model Understands Complex Reasoning", summary: "Researchers demonstrate a system that can solve multi-step math and logic problems with human-level accuracy.", source: "MIT Review", sourceIcon: "M", image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600", timeAgo: "30m ago", category: "technology" },
  { id: "11", title: "Church Community Raises Record Funds for Disaster Relief", summary: "Faith-based organizations mobilize quickly to support affected families across multiple states.", source: "Faith Wire", sourceIcon: "F", image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600", timeAgo: "9h ago", category: "for-you" },
  { id: "12", title: "NBA Playoffs: Underdog Team Stuns Champions", summary: "In a dramatic overtime finish, the eighth seed pulls off one of the biggest upsets in playoff history.", source: "ESPN", sourceIcon: "E", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600", timeAgo: "2h ago", category: "sports" },
];

/* ── components ── */

function SourceBadge({ name, icon }: { name: string; icon: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      <span className="w-4 h-4 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold">
        {icon}
      </span>
      {name}
    </span>
  );
}

function StoryActions({ id }: { id: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem><Bookmark className="h-4 w-4 mr-2" /> Save for later</DropdownMenuItem>
        <DropdownMenuItem><Share2 className="h-4 w-4 mr-2" /> Share</DropdownMenuItem>
        <DropdownMenuItem><ThumbsDown className="h-4 w-4 mr-2" /> Not interested</DropdownMenuItem>
        <DropdownMenuItem><Eye className="h-4 w-4 mr-2" /> Full coverage</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function TopStoryCard({ story, large }: { story: NewsItem; large?: boolean }) {
  const navigate = useNavigate();
  return (
    <Card
      className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all border-0 bg-card"
      onClick={() => navigate(`/news/${story.id}`)}
    >
      <CardContent className={`p-0 ${large ? "flex flex-col md:flex-row" : ""}`}>
        <div className={large ? "md:w-1/2 aspect-video md:aspect-auto" : "aspect-video"}>
          <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
        </div>
        <div className={`p-4 flex flex-col justify-between ${large ? "md:w-1/2" : ""}`}>
          <div>
            <SourceBadge name={story.source} icon={story.sourceIcon} />
            <h3 className={`font-semibold mt-2 leading-snug line-clamp-3 group-hover:text-primary transition-colors ${large ? "text-xl md:text-2xl" : "text-base"}`}>
              {story.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{story.summary}</p>
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" /> {story.timeAgo}
            </span>
            <StoryActions id={story.id} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CompactStoryRow({ story }: { story: NewsItem }) {
  const navigate = useNavigate();
  return (
    <div
      className="group flex gap-4 py-4 cursor-pointer hover:bg-muted/30 px-2 rounded-lg transition-colors"
      onClick={() => navigate(`/news/${story.id}`)}
    >
      <div className="flex-1 min-w-0">
        <SourceBadge name={story.source} icon={story.sourceIcon} />
        <h4 className="font-medium mt-1 line-clamp-2 group-hover:text-primary transition-colors text-sm">
          {story.title}
        </h4>
        <span className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
          <Clock className="h-3 w-3" /> {story.timeAgo}
        </span>
      </div>
      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
        <img src={story.image} alt="" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}

/* ── main page ── */
const News = () => {
  const navigate = useNavigate();
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    showSearch,
    setShowSearch,
  } = useNews();

  const filtered = SAMPLE.filter((s) => {
    const matchCat = activeCategory === "for-you" || activeCategory === "following" || activeCategory === "showcase" || s.category === activeCategory;
    const matchSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const topStories = filtered.filter((s) => s.isTopStory);
  const restStories = filtered.filter((s) => !s.isTopStory);

  return (
    <CoordinatorLayout>
    <div className="min-h-screen bg-background">
      {/* ── page header ── */}
      <div className="border-b bg-card shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          {/* top row */}
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <Newspaper className="h-7 w-7 text-primary" />
              <h1 className="text-xl font-bold tracking-tight">LC News</h1>
            </div>

            <div className="flex items-center gap-2">
              {showSearch && (
                <Input
                  autoFocus
                  placeholder="Search news…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-56 h-9"
                />
              )}
              <Button variant="ghost" size="icon" onClick={() => setShowSearch(!showSearch)}>
                <Search className="h-5 w-5" />
              </Button>
              <Button size="sm" onClick={() => navigate("/news-submit")} className="gap-1.5 hidden sm:flex">
                <Plus className="h-4 w-4" /> Submit Story
              </Button>
            </div>
          </div>

          {/* category tabs */}
          <ScrollArea className="w-full">
            <nav className="flex items-center gap-1 pb-2" role="tablist">
              {CATEGORIES.map(({ id, label, icon: Icon }) => {
                const active = activeCategory === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium whitespace-nowrap rounded-full transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                );
              })}
            </nav>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      </div>

      {/* ── body ── */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Top Stories */}
        {topStories.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Top stories</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {topStories[0] && (
                <div className="lg:col-span-2">
                  <TopStoryCard story={topStories[0]} large />
                </div>
              )}
              <div className="flex flex-col gap-4">
                {topStories.slice(1, 3).map((s) => (
                  <TopStoryCard key={s.id} story={s} />
                ))}
              </div>
            </div>
          </section>
        )}

        <Separator className="mb-8" />

        {/* Category content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* main feed */}
          <div className="lg:col-span-2 space-y-1">
            <h2 className="text-lg font-semibold mb-2 capitalize flex items-center gap-2">
              {CATEGORIES.find((c) => c.id === activeCategory)?.label ?? "News"}
            </h2>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Newspaper className="h-12 w-12 mx-auto mb-4 opacity-30" />
                <p className="font-medium">No stories yet</p>
                <p className="text-sm mt-1">Check back soon or try a different category</p>
              </div>
            ) : (
              <div className="divide-y">
                {filtered.map((story) => (
                  <CompactStoryRow key={story.id} story={story} />
                ))}
              </div>
            )}
          </div>

          {/* sidebar */}
          <aside className="space-y-6">
            {/* Local News */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4 text-primary" />
                  <h3 className="font-semibold text-sm">Local News</h3>
                </div>
                {SAMPLE.filter((s) => s.category === "local").slice(0, 3).map((s) => (
                  <div
                    key={s.id}
                    className="py-2 cursor-pointer hover:text-primary transition-colors"
                    onClick={() => navigate(`/news/${s.id}`)}
                  >
                    <SourceBadge name={s.source} icon={s.sourceIcon} />
                    <p className="text-sm font-medium mt-0.5 line-clamp-2">{s.title}</p>
                    <span className="text-xs text-muted-foreground">{s.timeAgo}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Fact Check */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                  <FlaskConical className="h-4 w-4 text-primary" /> Science Picks
                </h3>
                {SAMPLE.filter((s) => s.category === "science").slice(0, 2).map((s) => (
                  <div
                    key={s.id}
                    className="py-2 cursor-pointer hover:text-primary transition-colors"
                    onClick={() => navigate(`/news/${s.id}`)}
                  >
                    <p className="text-sm font-medium line-clamp-2">{s.title}</p>
                    <span className="text-xs text-muted-foreground">{s.timeAgo} · {s.source}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Weather placeholder */}
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
              <CardContent className="p-4 text-center">
                <p className="text-4xl mb-1">☀️</p>
                <p className="font-semibold">72°F</p>
                <p className="text-xs text-muted-foreground">Your Local Weather</p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
    </CoordinatorLayout>
  );
};

export default News;
