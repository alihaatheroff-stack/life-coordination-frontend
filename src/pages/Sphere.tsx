import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  isAuthenticated,
  getStoredUser,
  clearTokens,
  authApi,
  getRefreshToken,
  communityApi,
  normalizeCommunityPost,
} from "@/lib/api";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Users, MessageSquare, BookOpen, Calendar, Heart, 
  Globe, TrendingUp, UserPlus, MessageCircle, Share2,
  Newspaper, Award, Sparkles, Shield, LayoutGrid, Bell,
  Compass, User, Settings, LogOut, Search, Image, Video,
  Smile, MoreHorizontal, Camera, RefreshCw, Zap, Brain
} from "lucide-react";
import { toast } from "sonner";

const Sphere = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [postContent, setPostContent] = useState("");
  const [publicPosts, setPublicPosts] = useState<any[]>([]);

  const [feedLoading, setFeedLoading] = useState(false);

  useEffect(() => {
    checkAuth();
    loadPublicPosts();
  }, []);

  const checkAuth = () => {
    setUser(isAuthenticated() ? getStoredUser() : null);
    setLoading(false);
  };

  const loadPublicPosts = async () => {
    setFeedLoading(true);
    try {
      const { data } = await communityApi.getFeed({ take: 10 });
      const items = Array.isArray(data) ? data : (data?.items ?? []);
      setPublicPosts(items.map((p: Record<string, unknown>) => normalizeCommunityPost(p)));
    } catch {
      setPublicPosts([]);
    } finally {
      setFeedLoading(false);
    }
  };

  const handlePost = async () => {
    if (!postContent.trim()) return;
    if (!isAuthenticated()) {
      toast.error("Please sign in first");
      navigate("/auth");
      return;
    }
    try {
      await communityApi.createStory({ content: postContent });
      toast.success("Post shared successfully!");
      setPostContent("");
      loadPublicPosts();
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? "Failed to post");
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageLayout>
    );
  }

  // Logged-in social feed view
  if (user) {
    return (
      <PageLayout>
        <div className="flex min-h-[calc(100vh-80px)]">
          {/* Left Sidebar */}
          <aside className="w-64 border-r bg-card/50 p-4 hidden lg:block">
            <div className="flex items-center gap-3 mb-8">
              <Globe className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl">JN-SOCIAL</span>
            </div>
            
            <nav className="space-y-1">
              {[
                { icon: LayoutGrid, label: "Feed", active: true, path: "/sphere" },
                { icon: Users, label: "My community", path: "/groups" },
                { icon: MessageSquare, label: "Messages", path: "/messages" },
                { icon: Bell, label: "Notification", path: "/messages" },
                { icon: Compass, label: "Explore", path: "/forums" },
                { icon: User, label: "Profile", path: "/my-profile" },
                { icon: Settings, label: "Settings", path: "/life-coord/settings" },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                    item.active 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
              <button
                onClick={async () => {
                  const rt = getRefreshToken();
                  if (rt) {
                    try {
                      await authApi.logout(rt);
                    } catch {
                      /* best-effort */
                    }
                  }
                  clearTokens();
                  setUser(null);
                  navigate("/landing");
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors hover:bg-muted text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-5 w-5" />
                <span className="font-medium">Logout</span>
              </button>
            </nav>
          </aside>

          {/* Main Feed */}
          <main className="flex-1 max-w-2xl mx-auto p-4 lg:p-6">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search for something here..." 
                className="pl-10 bg-card border-border/50 rounded-xl"
              />
            </div>

            {/* You Might Like Section */}
            <Card className="p-4 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">You Might Like</h3>
                <Button variant="link" className="text-primary p-0 h-auto">See All</Button>
              </div>
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">SG</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold">Sepural Gallery</p>
                  <p className="text-sm text-muted-foreground">Founder & CEO at Trophy</p>
                  <div className="flex gap-2 mt-2">
                    <Camera className="h-4 w-4 text-muted-foreground" />
                    <Globe className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button variant="outline" size="sm" className="text-xs">Ignore</Button>
                  <Button size="sm" className="text-xs">Follow</Button>
                </div>
              </div>
            </Card>

            {/* Recent Events */}
            <Card className="p-4 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Recent Event</h3>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-3">
                {[
                  { title: "Graduation Ceremony", desc: "The graduation ceremony is also sometimes called...", seen: 8, icon: "📋" },
                  { title: "Photography Ideas", desc: "Reflections. Reflections work...", seen: 12, icon: "📸" },
                ].map((event, i) => (
                  <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-lg">
                      {event.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{event.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{event.desc}</p>
                      <p className="text-xs text-muted-foreground mt-1">{event.seen} seen</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Post Composer */}
            <Card className="p-4 mb-6">
              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary/20">{user.email?.[0]?.toUpperCase() || "U"}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Input 
                    placeholder="What's happening?"
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    className="border-0 bg-muted/50 rounded-xl mb-3"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                        <Video className="h-4 w-4" /> Live
                      </button>
                      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                        <Image className="h-4 w-4" /> Photo
                      </button>
                      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                        <Smile className="h-4 w-4" /> Feeling
                      </button>
                    </div>
                    <Button size="sm" onClick={handlePost}>Post</Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Community Feed */}
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-semibold text-sm text-muted-foreground">Community Feed</h2>
                <Button variant="ghost" size="icon" onClick={loadPublicPosts} disabled={feedLoading}>
                  <RefreshCw className={`h-4 w-4 ${feedLoading ? "animate-spin" : ""}`} />
                </Button>
              </div>
              {feedLoading ? (
                <Card className="p-8 text-center">
                  <RefreshCw className="h-8 w-8 mx-auto mb-4 text-primary animate-spin" />
                  <p className="text-muted-foreground">Loading feed...</p>
                </Card>
              ) : publicPosts.length === 0 ? (
                <Card className="p-8 text-center">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
                </Card>
              ) : (
                publicPosts.map((item) => (
                  <Card key={item.id} className="p-4">
                    <div className="flex gap-3">
                      <Avatar>
                        <AvatarFallback>
                          {item.is_anonymous ? "A" : (item.title?.[0] ?? "U")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">
                              {item.is_anonymous ? "Anonymous" : item.title || "Community Member"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {item.created_at
                                ? new Date(item.created_at).toLocaleDateString()
                                : ""}
                            </p>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                        {item.title && (
                          <p className="mt-1 font-medium text-sm">{item.title}</p>
                        )}
                        <p className="mt-2 text-sm line-clamp-3">{item.content}</p>
                        <div className="flex gap-4 mt-3 pt-3 border-t">
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                            <Heart className="h-4 w-4" /> Like
                          </button>
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                            <MessageCircle className="h-4 w-4" /> Comment
                          </button>
                          <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                            <Share2 className="h-4 w-4" /> Share
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </main>

          {/* Right Sidebar */}
          <aside className="w-72 border-l bg-card/50 p-4 hidden xl:block">
            {/* Friend Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search for something here.." 
                className="pl-10 bg-muted/50 border-border/50 rounded-xl text-sm"
              />
            </div>

            {/* Suggested Friends */}
            <div className="mb-6">
              <div className="flex overflow-x-auto gap-3 pb-2">
                {["John", "Edilson", "Tonny"].map((name) => (
                  <div key={name} className="flex flex-col items-center gap-1 min-w-fit">
                    <Avatar className="h-12 w-12 border-2 border-primary">
                      <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white text-sm">
                        {name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs">{name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Friends List */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Friends</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              <ScrollArea className="h-[300px]">
                <div className="space-y-3">
                  {[
                    { name: "Eduardo Ortega", time: "2 min", online: false },
                    { name: "Jess Phillips MP", time: "", online: true },
                    { name: "Albini Vjosa", time: "12 min", online: false },
                    { name: "Afrim Konjufca", time: "", online: true },
                    { name: "Edilson Silva", time: "35 min", online: false },
                  ].map((friend) => (
                    <div key={friend.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-gradient-to-br from-amber-400 to-orange-500 text-white text-sm">
                            {friend.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        {friend.online && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></span>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{friend.name}</p>
                      </div>
                      {friend.time && (
                        <span className="text-xs text-muted-foreground">{friend.time}</span>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </aside>
        </div>
      </PageLayout>
    );
  }

  // Logged-out bento grid landing page
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden mb-8 h-[320px]">
          <img 
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&h=400&fit=crop" 
            alt="Community"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
            <Badge className="w-fit mb-4 bg-primary/20 text-primary border-primary/30">
              <Globe className="w-3 h-3 mr-1" /> Faith-Centered Community
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Sphere</h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-6">
              Your faith-centered social network. Connect with believers, join groups, 
              share testimonies, and grow together in community.
            </p>
            <div className="flex gap-3">
              <Button size="lg" onClick={() => navigate("/auth")}>
                <UserPlus className="w-4 h-4 mr-2" /> Join Now
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/forums")}>
                <MessageSquare className="w-4 h-4 mr-2" /> Explore Forums
              </Button>
            </div>
          </div>
        </div>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Groups - Large Featured */}
          <Card 
            className="lg:col-span-2 lg:row-span-2 group cursor-pointer overflow-hidden relative"
            onClick={() => navigate("/groups")}
          >
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop" 
              alt="Groups"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="relative h-full min-h-[400px] p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                  <Users className="h-6 w-6 text-blue-400" />
                </div>
                <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">Active Community</Badge>
              </div>
              <h2 className="text-2xl font-bold mb-2">Groups & Communities</h2>
              <p className="text-muted-foreground mb-4">
                Join prayer groups, Bible study circles, ministry teams, and interest-based communities.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><Users className="w-3 h-3 mr-1" /> 150+ Groups</Badge>
                <Badge variant="outline"><Heart className="w-3 h-3 mr-1" /> Prayer Warriors</Badge>
                <Badge variant="outline"><BookOpen className="w-3 h-3 mr-1" /> Bible Study</Badge>
              </div>
            </div>
          </Card>

          {/* Forums */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/forums")}
          >
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop" 
              alt="Forums"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <MessageSquare className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold">Forums</h3>
              <p className="text-sm text-muted-foreground">Discuss faith topics</p>
            </div>
          </Card>

          {/* Articles */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/articles")}
          >
            <img 
              src="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=300&fit=crop" 
              alt="Articles"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-amber-500/20 text-amber-400 border-amber-500/30">Featured</Badge>
              <div className="p-2 bg-amber-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Newspaper className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold">Articles & Blogs</h3>
              <p className="text-sm text-muted-foreground">Faith-centered content</p>
            </div>
          </Card>

          {/* Events */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events")}
          >
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop" 
              alt="Events"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-green-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Calendar className="h-5 w-5 text-green-400" />
              </div>
              <h3 className="text-lg font-bold">Community Events</h3>
              <p className="text-sm text-muted-foreground">Gatherings & meetups</p>
            </div>
          </Card>

          {/* Members */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/social")}
          >
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop" 
              alt="Members"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-pink-500/20 text-pink-400 border-pink-500/30">Connect</Badge>
              <div className="p-2 bg-pink-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <UserPlus className="h-5 w-5 text-pink-400" />
              </div>
              <h3 className="text-lg font-bold">Find Members</h3>
              <p className="text-sm text-muted-foreground">Connect with believers</p>
            </div>
          </Card>
        </div>

        {/* Trending & Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          {/* Trending Topics */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h3 className="font-bold">Trending Topics</h3>
            </div>
            <div className="space-y-3">
              {[
                { name: "Faith & Prayer", posts: 234 },
                { name: "Bible Study", posts: 189 },
                { name: "Community Service", posts: 156 },
                { name: "Marriage & Family", posts: 142 },
                { name: "Career Guidance", posts: 98 },
              ].map((topic, index) => (
                <button
                  key={topic.name}
                  className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-muted transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-muted-foreground w-4">{index + 1}</span>
                    <span className="text-sm font-medium">{topic.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{topic.posts} posts</span>
                </button>
              ))}
            </div>
          </Card>

          {/* Recent Activity - Spans 2 columns */}
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h3 className="font-bold">Recent Activity</h3>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate("/community")}>
                View All
              </Button>
            </div>
            <div className="space-y-4">
              {publicPosts.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
                </div>
              ) : (
                publicPosts.slice(0, 3).map((post) => (
                  <div key={post.id} className="flex gap-3 p-3 rounded-lg bg-muted/50">
                    <Avatar>
                      <AvatarFallback>{post.is_anonymous ? "A" : "U"}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-sm">
                        {post.is_anonymous ? "Anonymous" : "Community Member"}
                      </p>
                      <p className="text-sm text-muted-foreground line-clamp-2">{post.content}</p>
                      <div className="flex gap-4 mt-2">
                        <button className="text-xs text-muted-foreground flex items-center gap-1 hover:text-primary">
                          <Heart className="h-3 w-3" /> Like
                        </button>
                        <button className="text-xs text-muted-foreground flex items-center gap-1 hover:text-primary">
                          <MessageCircle className="h-3 w-3" /> Comment
                        </button>
                        <button className="text-xs text-muted-foreground flex items-center gap-1 hover:text-primary">
                          <Share2 className="h-3 w-3" /> Share
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* Community Guidelines */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Faith-Centered Community</h3>
              <p className="text-muted-foreground">
                Sphere is a safe space for believers to connect, share, and grow together. 
                All interactions are guided by biblical values and mutual respect. 
                Join us in building a supportive community rooted in faith.
              </p>
            </div>
            <Button onClick={() => navigate("/auth")}>
              <UserPlus className="w-4 h-4 mr-2" /> Join Community
            </Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Sphere;
