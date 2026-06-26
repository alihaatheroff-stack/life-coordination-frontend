import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useProfileQuery } from "@/hooks/queries/useProfileQuery";
import { communityApi, normalizeCommunityPost, getProfileApiErrorMessage } from "@/lib/api";
import { 
  Image, Video, Smile, Heart, MessageCircle, Share2, MoreHorizontal,
  Users, Calendar, Bookmark, Play, Newspaper, ShoppingBag, Brain,
  Church, BookOpen, Globe, Bell, Settings, ChevronRight, Plus,
  RefreshCw, ThumbsUp, Send
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
// Left sidebar shortcuts
const leftSidebarItems = [
  { icon: Users, label: "Friends", href: "/sphere" },
  { icon: Users, label: "Groups", href: "/groups" },
  { icon: Calendar, label: "Events", href: "/out-doors" },
  { icon: Bookmark, label: "Saved", href: "/my-profile" },
  { icon: Play, label: "Videos", href: "/videos" },
  { icon: Newspaper, label: "News", href: "/news" },
  { icon: ShoppingBag, label: "Marketplace", href: "/shop" },
  { icon: Brain, label: "AI Assistant", href: "/system" },
  { icon: Church, label: "Community", href: "/community" },
  { icon: BookOpen, label: "Bible", href: "/bible" },
  { icon: Globe, label: "Forums", href: "/forums" },
];

// Right sidebar - mock friend suggestions and sponsored content
const friendSuggestions = [
  { id: "1", name: "Sarah Johnson", initials: "SJ", mutualFriends: 5 },
  { id: "2", name: "Michael Chen", initials: "MC", mutualFriends: 3 },
  { id: "3", name: "Emily Davis", initials: "ED", mutualFriends: 8 },
];

const upcomingEvents = [
  { id: "1", title: "Sunday Service", date: "Tomorrow, 10:00 AM", location: "Main Chapel" },
  { id: "2", title: "Bible Study Group", date: "Wed, 7:00 PM", location: "Room 203" },
  { id: "3", title: "Youth Fellowship", date: "Fri, 6:00 PM", location: "Fellowship Hall" },
];

export default function Home() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [postContent, setPostContent] = useState("");
  const [isDevMode, setIsDevMode] = useState(false);

  const { isAuthenticated, userId, email } = useAuth();
  const { data: profile, isLoading: loading } = useProfileQuery(
    isAuthenticated && !!userId
  );
  const user = userId ? { id: userId, email } : null;
  const extendedProfile = profile ? { full_legal_name: profile.name } : null;

  const [feed, setFeed] = useState<any[]>([]);
  const [feedLoading, setFeedLoading] = useState(false);

  const refreshFeed = async () => {
    setFeedLoading(true);
    try {
      const { data } = await communityApi.getFeed({ take: 20 });
      const items = (data?.items ?? data ?? []) as Record<string, unknown>[];
      setFeed(items.map(normalizeCommunityPost));
    } catch {
      setFeed([]);
    } finally {
      setFeedLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated || !userId) {
      navigate("/auth");
      return;
    }
    void refreshFeed();
  }, [isAuthenticated, userId, navigate]);

  const handleCreatePost = async () => {
    if (!postContent.trim() || !user) return;

    try {
      await communityApi.createStory({ body: postContent });
      toast({ title: "Success", description: "Post shared!" });
      setPostContent("");
      await refreshFeed();
    } catch (error: unknown) {
      toast({
        title: "Error",
        description: getProfileApiErrorMessage(error, "Failed to create post"),
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </PageLayout>
    );
  }

  const displayName = extendedProfile?.full_legal_name || profile?.email?.split("@")[0] || user?.email?.split("@")[0] || "User";
  const avatarInitial = displayName[0]?.toUpperCase();

  return (
    <PageLayout>
      <div className="min-h-screen bg-muted/30">
        <div className="max-w-[1920px] mx-auto">
          {/* Three Column Layout */}
          <div className="flex">
            {/* Left Sidebar - Fixed */}
            <aside className="hidden lg:block w-[280px] xl:w-[320px] shrink-0 sticky top-0 h-screen overflow-y-auto py-4 px-2">
              <ScrollArea className="h-full pr-2">
                {/* User Quick Profile */}
                <button 
                  onClick={() => navigate("/my-profile")}
                  className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-muted transition-colors mb-2"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={profile?.avatar_url} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                      {avatarInitial}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-sm">{displayName}</span>
                </button>

                {/* Navigation Items */}
                <nav className="space-y-1">
                  {leftSidebarItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => navigate(item.href)}
                      className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-muted transition-colors text-left"
                    >
                      <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
                </nav>

                {/* See More */}
                <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-muted transition-colors mt-1">
                  <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
                    <ChevronRight className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium">See more</span>
                </button>

                <div className="border-t my-4" />

                {/* Your Shortcuts */}
                <h3 className="text-muted-foreground text-sm font-medium px-2 mb-2">Your shortcuts</h3>
                <div className="space-y-1">
                  <button 
                    onClick={() => navigate("/system")}
                    className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Brain className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-sm font-medium">Life Coordination</span>
                  </button>
                  <button 
                    onClick={() => navigate("/dashboard")}
                    className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                      <Settings className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-sm font-medium">My Dashboard</span>
                  </button>
                </div>
              </ScrollArea>
            </aside>

            {/* Main Feed - Center Column */}
            <main className="flex-1 max-w-[680px] mx-auto py-4 px-4">
              {/* Create Post Card */}
              <Card className="mb-4 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={profile?.avatar_url} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {avatarInitial}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex gap-2 flex-1">
                      <Input
                        placeholder={`What's on your mind, ${displayName.split(' ')[0]}?`}
                        value={postContent}
                        onChange={(e) => setPostContent(e.target.value)}
                        className="flex-1 bg-muted/50 border-0 rounded-full h-10"
                        onKeyDown={(e) => e.key === "Enter" && handleCreatePost()}
                      />
                      <Button
                        size="sm"
                        className="rounded-full h-10 px-4 shrink-0"
                        onClick={handleCreatePost}
                        disabled={!postContent.trim()}
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="border-t mt-3 pt-3">
                    <div className="flex justify-between">
                      <Button variant="ghost" size="sm" className="flex-1 gap-2">
                        <Video className="h-5 w-5 text-red-500" />
                        <span className="hidden sm:inline">Live video</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1 gap-2">
                        <Image className="h-5 w-5 text-green-500" />
                        <span className="hidden sm:inline">Photo/video</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1 gap-2">
                        <Smile className="h-5 w-5 text-amber-500" />
                        <span className="hidden sm:inline">Feeling/activity</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Create Story Card */}
              <Card className="mb-4 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-12 w-12 border-2 border-primary">
                        <AvatarFallback className="bg-muted">
                          <Plus className="h-6 w-6 text-primary" />
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Create story</p>
                      <p className="text-xs text-muted-foreground">Share a photo or write something.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Feed Refresh */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg">News Feed</h2>
                <Button variant="ghost" size="sm" onClick={refreshFeed} disabled={feedLoading}>
                  <RefreshCw className={`h-4 w-4 mr-2 ${feedLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </div>

              {/* Feed Posts */}
              {feedLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-4">
                        <div className="flex gap-3">
                          <div className="h-10 w-10 rounded-full bg-muted" />
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-muted rounded w-1/3" />
                            <div className="h-3 bg-muted rounded w-1/4" />
                          </div>
                        </div>
                        <div className="mt-4 space-y-2">
                          <div className="h-4 bg-muted rounded w-full" />
                          <div className="h-4 bg-muted rounded w-2/3" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : feed.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <Newspaper className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="font-semibold mb-2">No posts yet</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Start connecting with others to see their posts here.
                    </p>
                    <Button onClick={() => navigate("/random-chat")}>
                      Meet New People
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {feed.map((post: any) => (
                    <Card key={post.id} className="shadow-sm">
                      <CardContent className="p-4">
                        {/* Post Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-primary/10 text-primary">
                                {post.author?.[0]?.toUpperCase() || "U"}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-sm">{post.author || "Anonymous"}</p>
                              <p className="text-xs text-muted-foreground">
                                {post.created_at ? formatDistanceToNow(new Date(post.created_at), { addSuffix: true }) : "Just now"}
                                {post.source && <span className="ml-1">· {post.source}</span>}
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-5 w-5" />
                          </Button>
                        </div>

                        {/* Post Content */}
                        <div className="mt-3">
                          {post.title && <h3 className="font-semibold mb-1">{post.title}</h3>}
                          <p className="text-sm">{post.content}</p>
                        </div>

                        {/* Post Actions */}
                        <div className="border-t mt-4 pt-3">
                          <div className="flex justify-between">
                            <Button variant="ghost" size="sm" className="flex-1 gap-2">
                              <ThumbsUp className="h-5 w-5" />
                              <span className="hidden sm:inline">Like</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="flex-1 gap-2">
                              <MessageCircle className="h-5 w-5" />
                              <span className="hidden sm:inline">Comment</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="flex-1 gap-2">
                              <Share2 className="h-5 w-5" />
                              <span className="hidden sm:inline">Share</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="flex-1 gap-2">
                              <Send className="h-5 w-5" />
                              <span className="hidden sm:inline">Send</span>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </main>

            {/* Right Sidebar - Fixed */}
            <aside className="hidden xl:block w-[280px] xl:w-[320px] shrink-0 sticky top-0 h-screen overflow-y-auto py-4 px-2">
              <ScrollArea className="h-full pl-2">
                {/* Sponsored Section */}
                <div className="mb-6">
                  <h3 className="text-muted-foreground text-sm font-medium px-2 mb-3">Sponsored</h3>
                  <div className="space-y-3">
                    <div className="p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                      <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 mb-2" />
                      <p className="text-sm font-medium">Faith-Based Resources</p>
                      <p className="text-xs text-muted-foreground">jesusnetwork.org</p>
                    </div>
                  </div>
                </div>

                <div className="border-t my-4" />

                {/* Friend Requests / Suggestions */}
                <div className="mb-6">
                  <div className="flex items-center justify-between px-2 mb-3">
                    <h3 className="text-muted-foreground text-sm font-medium">Friend suggestions</h3>
                    <Button variant="link" size="sm" className="text-primary p-0 h-auto">
                      See all
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {friendSuggestions.map((friend) => (
                      <div key={friend.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary text-sm">
                            {friend.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{friend.name}</p>
                          <p className="text-xs text-muted-foreground">{friend.mutualFriends} mutual friends</p>
                        </div>
                        <Button size="sm" className="h-8">
                          Add
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t my-4" />

                {/* Upcoming Events */}
                <div className="mb-6">
                  <div className="flex items-center justify-between px-2 mb-3">
                    <h3 className="text-muted-foreground text-sm font-medium">Upcoming events</h3>
                    <Button variant="link" size="sm" className="text-primary p-0 h-auto" onClick={() => navigate("/out-doors")}>
                      See all
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                        <div className="flex gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex flex-col items-center justify-center text-white">
                            <Calendar className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{event.title}</p>
                            <p className="text-xs text-muted-foreground">{event.date}</p>
                            <p className="text-xs text-muted-foreground">{event.location}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t my-4" />

                {/* Contacts / Online Friends */}
                <div>
                  <div className="flex items-center justify-between px-2 mb-3">
                    <h3 className="text-muted-foreground text-sm font-medium">Contacts</h3>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Video className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Bell className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {friendSuggestions.map((friend) => (
                      <button
                        key={friend.id}
                        className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-muted transition-colors"
                      >
                        <div className="relative">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback className="bg-primary/10 text-primary text-sm">
                              {friend.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                        </div>
                        <span className="text-sm font-medium">{friend.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </ScrollArea>
            </aside>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
