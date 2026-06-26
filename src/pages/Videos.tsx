import { useNavigate } from "react-router-dom";
import { useVideos } from "@/hooks/useVideos";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Search, Play, Upload, Home, Zap, Clock, ThumbsUp, 
  ListVideo, Film, Music2, Gamepad2, Newspaper, Trophy,
  Lightbulb, Shirt, ChefHat, Heart, Users, ChevronRight,
  Eye, Facebook, Youtube, Twitter, Rss, Twitch, Bell, Video
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Channel {
  id: string;
  channel_name: string;
  avatar_url: string | null;
  subscriber_count: number;
}

const categories = [
  { name: "WORSHIP", count: 20, icon: Heart },
  { name: "APOLOGETIC", count: 14, icon: Lightbulb },
  { name: "DELIVERANCE", count: 9, icon: Zap },
  { name: "KINDNESS", count: 8, icon: Heart },
  { name: "LOL", count: 10, icon: Film },
  { name: "REFLECTIONS", count: 10, icon: Newspaper },
  { name: "WINS", count: 15, icon: Trophy },
  { name: "TESTIMONIES", count: 12, icon: Users },
];

const categoryPills = [
  "All", "Music", "Mixes", "Podcasts", "Sermons", "Worship", 
  "Live", "Testimonies", "Bible Study", "Kids", "Praise"
];

const mockChannels: Channel[] = [
  { id: "1", channel_name: "Worship Central", avatar_url: null, subscriber_count: 13813 },
  { id: "2", channel_name: "Bible Study TV", avatar_url: null, subscriber_count: 4018 },
  { id: "3", channel_name: "Gospel Network", avatar_url: null, subscriber_count: 1930 },
  { id: "4", channel_name: "Faith Channel", avatar_url: null, subscriber_count: 8521 },
];

const Videos = () => {
  const navigate = useNavigate();
  const {
    videos,
    loading,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    filteredVideos,
    featuredVideos,
  } = useVideos();

  return (
    <div className="min-h-screen bg-background">
        {/* Top Header Bar */}
        <div className="sticky top-0 z-50 bg-card border-b border-border">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Play className="h-4 w-4 text-primary-foreground fill-current" />
                </div>
                <span className="text-xl font-bold text-foreground">JN<span className="text-primary">Videos</span></span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative flex items-center">
                <Input
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 pr-12 rounded-full bg-muted border-border"
                />
                <Button size="icon" variant="ghost" className="absolute right-1 h-8 w-8 rounded-full bg-muted-foreground/10">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button onClick={() => navigate("/videos/upload")} variant="ghost" className="gap-2">
                <Upload className="h-5 w-5" />
                <span className="hidden md:inline">Create</span>
              </Button>
              <Button size="icon" variant="ghost">
                <Bell className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex">
          {/* Left Sidebar */}
          <aside className="hidden lg:block w-64 border-r border-border bg-card min-h-[calc(100vh-60px)] sticky top-[60px]">
            <ScrollArea className="h-[calc(100vh-60px)]">
              <div className="p-4 space-y-6">
                {/* Main Navigation */}
                <div className="space-y-1">
                  <Button variant="secondary" className="w-full justify-start gap-3">
                    <Home className="h-5 w-5" />
                    Home
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-3">
                    <Zap className="h-5 w-5" />
                    Shorts
                  </Button>
                </div>

                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Categories</h3>
                  <div className="space-y-1">
                    {categories.map((cat) => (
                      <Button 
                        key={cat.name} 
                        variant="ghost" 
                        className="w-full justify-between text-muted-foreground hover:text-foreground"
                        onClick={() => setActiveCategory(cat.name)}
                      >
                        <span className="flex items-center gap-2">
                          <cat.icon className="h-4 w-4" />
                          {cat.name}
                        </span>
                        <span className="text-xs text-muted-foreground">({cat.count})</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-foreground">Subscriptions</h3>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    {mockChannels.map((channel) => (
                      <Button 
                        key={channel.id} 
                        variant="ghost" 
                        className="w-full justify-start gap-3 h-auto py-2"
                      >
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium">
                          {channel.channel_name[0]}
                        </div>
                        <div className="flex-1 text-left">
                          <p className="text-sm font-medium truncate">{channel.channel_name}</p>
                          <p className="text-xs text-muted-foreground">{channel.subscriber_count.toLocaleString()} views</p>
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Top Channels</h3>
                  <div className="space-y-2">
                    {mockChannels.slice(0, 3).map((channel, idx) => (
                      <div key={channel.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-primary-foreground">
                          {channel.channel_name[0]}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{channel.channel_name}</p>
                          <p className="text-xs text-muted-foreground">
                            <Eye className="h-3 w-3 inline mr-1" />
                            {channel.subscriber_count.toLocaleString()} views
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Category Pills */}
            <div className="sticky top-[60px] z-40 bg-background border-b border-border px-4 py-3">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {categoryPills.map((pill) => (
                  <Button
                    key={pill}
                    variant={activeCategory === pill ? "default" : "secondary"}
                    size="sm"
                    className="rounded-full whitespace-nowrap"
                    onClick={() => setActiveCategory(pill)}
                  >
                    {pill}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex">
              {/* Videos Content */}
              <div className="flex-1 p-4 lg:p-6">
                {/* Featured Videos Section */}
                <section className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-foreground">Featured Videos</h2>
                    <Button variant="outline" size="sm">MORE</Button>
                  </div>
                  
                  {/* Bento Grid for Featured */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Large Featured Video */}
                    <div 
                      className="lg:col-span-2 lg:row-span-2 relative rounded-xl overflow-hidden cursor-pointer group"
                      onClick={() => featuredVideos[0] && navigate(`/videos/watch/${featuredVideos[0].id}`)}
                    >
                      <div className="aspect-video lg:aspect-[16/10] bg-gradient-to-br from-primary/30 to-accent/30">
                        {featuredVideos[0]?.thumbnail_url ? (
                          <img 
                            src={featuredVideos[0].thumbnail_url} 
                            alt={featuredVideos[0].title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Play className="h-20 w-20 text-primary/50" />
                          </div>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-primary-foreground">EDITOR'S CHOICE</Badge>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-xl font-bold text-white mb-2">{featuredVideos[0]?.title || "Featured Video"}</h3>
                        <p className="text-sm text-white/70">{featuredVideos[0]?.created_at ? formatDistanceToNow(new Date(featuredVideos[0].created_at), { addSuffix: true }) : "Today"}</p>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                        <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
                          <Play className="h-8 w-8 text-primary-foreground fill-current" />
                        </div>
                      </div>
                    </div>

                    {/* Smaller Featured Videos */}
                    {featuredVideos.slice(1, 3).map((video, idx) => (
                      <div 
                        key={video.id}
                        className="relative rounded-xl overflow-hidden cursor-pointer group"
                        onClick={() => navigate(`/videos/watch/${video.id}`)}
                      >
                        <div className="aspect-video bg-gradient-to-br from-secondary/30 to-muted">
                          {video.thumbnail_url ? (
                            <img 
                              src={video.thumbnail_url} 
                              alt={video.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Play className="h-12 w-12 text-muted-foreground/50" />
                            </div>
                          )}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <div className="absolute top-3 right-3">
                          <Badge variant="secondary" className="bg-accent text-accent-foreground">
                            {idx === 0 ? "TRENDING" : "NEW"}
                          </Badge>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-sm font-semibold text-white line-clamp-2">{video.title}</h3>
                          <p className="text-xs text-white/70 mt-1">{formatDistanceToNow(new Date(video.created_at), { addSuffix: true })}</p>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                          <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
                            <Play className="h-6 w-6 text-primary-foreground fill-current" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Latest Videos Section */}
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-foreground">Latest</h2>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <ChevronRight className="h-4 w-4 rotate-180" />
                      </Button>
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Card key={i} className="animate-pulse">
                          <div className="aspect-video bg-muted rounded-t-lg"></div>
                          <div className="p-4 space-y-2">
                            <div className="h-4 bg-muted rounded w-3/4"></div>
                            <div className="h-3 bg-muted rounded w-1/2"></div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {(filteredVideos.length > 0 ? filteredVideos : featuredVideos).map((video) => (
                        <Card
                          key={video.id}
                          className="cursor-pointer hover:shadow-lg transition-all group border-0 bg-transparent"
                          onClick={() => navigate(`/videos/watch/${video.id}`)}
                        >
                          <div className="relative aspect-video bg-muted rounded-xl overflow-hidden">
                            {video.thumbnail_url ? (
                              <img
                                src={video.thumbnail_url}
                                alt={video.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                                <Play className="h-12 w-12 text-primary/50" />
                              </div>
                            )}
                            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                              3:45
                            </div>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Play className="h-6 w-6 text-primary-foreground fill-current" />
                              </div>
                            </div>
                          </div>

                          <div className="pt-3 flex gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium shrink-0">
                              {video.video_channels.channel_name[0]}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-foreground line-clamp-2 text-sm leading-tight mb-1">
                                {video.title}
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                {video.video_channels.channel_name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {video.view_count.toLocaleString()} views • {formatDistanceToNow(new Date(video.created_at), { addSuffix: true })}
                              </p>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}

                  {!loading && filteredVideos.length === 0 && videos.length === 0 && (
                    <Card className="p-12 text-center bg-card">
                      <Video className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-xl font-semibold mb-2">No videos found</h3>
                      <p className="text-muted-foreground mb-6">
                        {searchQuery ? "Try a different search term" : "Be the first to upload a video!"}
                      </p>
                      <Button onClick={() => navigate("/videos/upload")}>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Your First Video
                      </Button>
                    </Card>
                  )}
                </section>
              </div>

              {/* Right Sidebar */}
              <aside className="hidden xl:block w-80 border-l border-border bg-card p-4 min-h-[calc(100vh-120px)]">
                {/* Connect With Us */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-foreground mb-4">Connect With Us</h3>
                  <div className="flex gap-2">
                    <Button size="icon" className="rounded-full bg-blue-600 hover:bg-blue-700">
                      <Facebook className="h-4 w-4" />
                    </Button>
                    <Button size="icon" className="rounded-full bg-red-600 hover:bg-red-700">
                      <Youtube className="h-4 w-4" />
                    </Button>
                    <Button size="icon" className="rounded-full bg-sky-500 hover:bg-sky-600">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button size="icon" className="rounded-full bg-orange-500 hover:bg-orange-600">
                      <Rss className="h-4 w-4" />
                    </Button>
                    <Button size="icon" className="rounded-full bg-purple-600 hover:bg-purple-700">
                      <Twitch className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Promo Banner */}
                <Card className="mb-6 overflow-hidden">
                  <div className="bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 p-6 text-center">
                    <h4 className="text-lg font-bold mb-2">Start Your Channel</h4>
                    <p className="text-sm text-muted-foreground mb-4">Share your faith with the world</p>
                    <Button onClick={() => navigate("/videos/create-channel")} className="w-full">
                      Create Channel
                    </Button>
                  </div>
                </Card>

                {/* Latest Videos Sidebar */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Latest Videos
                  </h3>
                  <div className="space-y-3">
                    {featuredVideos.slice(0, 3).map((video) => (
                      <div 
                        key={video.id}
                        className="flex gap-3 cursor-pointer hover:bg-muted p-2 rounded-lg transition-colors"
                        onClick={() => navigate(`/videos/watch/${video.id}`)}
                      >
                        <div className="w-24 h-14 rounded-lg overflow-hidden bg-muted shrink-0">
                          {video.thumbnail_url ? (
                            <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Play className="h-6 w-6 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium line-clamp-2 leading-tight">{video.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{video.view_count.toLocaleString()} views</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Videos */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Trophy className="h-4 w-4" />
                    Top Videos
                  </h3>
                  <div className="space-y-3">
                    {featuredVideos.slice(0, 3).map((video, idx) => (
                      <div 
                        key={video.id}
                        className="flex gap-3 cursor-pointer hover:bg-muted p-2 rounded-lg transition-colors"
                        onClick={() => navigate(`/videos/watch/${video.id}`)}
                      >
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold shrink-0">
                          {idx + 1}
                        </div>
                        <div className="w-20 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                          {video.thumbnail_url ? (
                            <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Play className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-medium line-clamp-2 leading-tight">{video.title}</h4>
                          <p className="text-xs text-muted-foreground">{video.view_count.toLocaleString()} views</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
  );
};

export default Videos;
