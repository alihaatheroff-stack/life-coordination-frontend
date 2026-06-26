import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useProfileQuery } from "@/hooks/queries/useProfileQuery";
import { invalidateProfile } from "@/lib/queryClient";
import { profileApi, communityApi, normalizeCommunityPost, readProfileExtras } from "@/lib/api";
import { 
  MapPin, Link as LinkIcon, Calendar, Users, Edit2, Camera,
  Heart, MessageCircle, Share2, MoreHorizontal, Image, Video,
  Smile, RefreshCw, Brain, Zap, Newspaper, Globe, Settings,
  Bell, Bookmark, Shield, Eye, EyeOff, Check, X, UserPlus,
  Home, Briefcase, HandHeart, UserCheck, Baby, FolderOpen, Code,
  Grid3X3, List, Filter, Plus, Play, ChevronDown
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { getDevModeUser, disableDevMode, isInsideLovableEditor } from "@/lib/devMode";

// Mock data
const mockFollowers = [
  { id: "1", name: "Sarah Johnson", avatar: null, initials: "SJ", mutualCount: 5 },
  { id: "2", name: "Michael Chen", avatar: null, initials: "MC", mutualCount: 3 },
  { id: "3", name: "Emily Davis", avatar: null, initials: "ED", mutualCount: 8 },
  { id: "4", name: "David Wilson", avatar: null, initials: "DW", mutualCount: 2 },
  { id: "5", name: "Jessica Brown", avatar: null, initials: "JB", mutualCount: 6 },
  { id: "6", name: "Robert Taylor", avatar: null, initials: "RT", mutualCount: 4 },
];

const mockFollowing = [
  { id: "7", name: "Pastor James Miller", avatar: null, initials: "JM", role: "Senior Pastor", verified: true },
  { id: "8", name: "Grace Community Church", avatar: null, initials: "GC", role: "Organization", verified: true },
  { id: "9", name: "Daniel Thompson", avatar: null, initials: "DT", role: "Mentor", verified: false },
  { id: "10", name: "Lisa Anderson", avatar: null, initials: "LA", role: "Small Group Leader", verified: false },
  { id: "11", name: "Kingdom Builders Ministry", avatar: null, initials: "KB", role: "Organization", verified: true },
];

const mockFriends = [
  { id: "12", name: "Matthew Scott", avatar: null, initials: "MS", status: "online" },
  { id: "13", name: "Rachel Green", avatar: null, initials: "RG", status: "offline" },
  { id: "14", name: "Christopher Lee", avatar: null, initials: "CL", status: "online" },
  { id: "15", name: "Amanda White", avatar: null, initials: "AW", status: "away" },
];

export default function MyProfile() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [posts, setPosts] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [postContent, setPostContent] = useState("");
  const [activeTab, setActiveTab] = useState("posts");
  const [isDevMode, setIsDevMode] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  
  const [editForm, setEditForm] = useState({
    display_name: "",
    bio: "",
    location: "",
    website: "",
    is_private: false
  });
  
  const [extendedProfile, setExtendedProfile] = useState<any>(null);
  const { isAuthenticated, userId, email } = useAuth();
  const { data: profileData, isLoading: profileLoading, refetch: refetchProfile } =
    useProfileQuery(isAuthenticated && !!userId);

  useEffect(() => {
    if (!isAuthenticated || !userId) {
      navigate("/auth");
      return;
    }
    void loadMyPosts();
  }, [isAuthenticated, userId, navigate]);

  useEffect(() => {
    if (!profileData) return;

    const demo = readProfileExtras(profileData, "demographics") as Record<string, string>;
    setExtendedProfile({ full_legal_name: profileData.displayName ?? profileData.name });
    setEditForm({
      display_name: String(profileData.displayName ?? profileData.name ?? email?.split("@")[0] ?? ""),
      bio: demo.bio || "",
      location: demo.location || "",
      website: demo.website || "",
      is_private: Boolean(demo.is_private),
    });
  }, [profileData, email]);

  const user = userId ? { id: userId, email } : null;
  const profile = profileData;
  const loading = profileLoading;

  const handleExitDevMode = () => {
    disableDevMode();
    toast({ title: "Dev mode disabled" });
    navigate("/auth");
  };

  const loadProfile = async () => {
    await refetchProfile();
  };

  const loadMyPosts = async () => {
    try {
      const { data } = await communityApi.getFeed({ take: 20 });
      const items = (data?.items ?? data ?? []) as Record<string, unknown>[];
      setPosts(items.map(normalizeCommunityPost));
    } catch {
      setPosts([]);
    }
  };

  const handleCreatePost = async () => {
    if (!postContent.trim() || !user) return;

    try {
      await communityApi.createStory({ body: postContent });
      toast({ title: "Success", description: "Story shared!" });
      setPostContent("");
      await loadMyPosts();
    } catch {
      toast({ title: "Error", description: "Failed to create post", variant: "destructive" });
    }
  };

  const handleSaveProfile = async () => {
    try {
      await profileApi.update({
        displayName: editForm.display_name,
        demographics: {
          extra: {
            bio: editForm.bio,
            location: editForm.location,
            website: editForm.website,
            is_private: editForm.is_private,
          },
        },
      });
      toast({ title: "Success", description: "Profile updated" });
      setIsEditing(false);
      await invalidateProfile();
      await loadProfile();
    } catch {
      toast({ title: "Error", description: "Failed to save profile", variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <PageLayout showFooter={false}>
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary" />
        </div>
      </PageLayout>
    );
  }

  const displayName = extendedProfile?.full_legal_name || profile?.email?.split("@")[0] || user?.email?.split("@")[0] || "User";
  const avatarInitial = displayName[0]?.toUpperCase();

  return (
    <PageLayout>
    <div className="min-h-screen bg-muted/30">
      
      {/* Dev Mode Banner */}
      {isDevMode && (
        <div className="bg-amber-500/20 border-b border-amber-500/30 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <Code className="h-4 w-4" />
            <span className="text-sm font-medium">Dev Mode Active</span>
          </div>
          <Button variant="ghost" size="sm" onClick={handleExitDevMode} className="h-7 text-xs">
            Exit Dev Mode
          </Button>
        </div>
      )}
      
      <main className="flex-1">
        {/* Cover Photo - Full Width Edge to Edge */}
        <div className="relative w-full">
          <div 
            className="w-full h-[200px] sm:h-[280px] md:h-[350px] bg-gradient-to-r from-primary/30 via-primary/20 to-accent/20"
            style={profile?.banner_url ? { 
              backgroundImage: `url(${profile.banner_url})`, 
              backgroundSize: "cover", 
              backgroundPosition: "center" 
            } : {}}
          >
            {/* Gradient overlay for better text visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
          
          {/* Edit Cover Photo Button */}
          <Button 
            variant="secondary" 
            size="sm" 
            className="absolute bottom-4 right-4 gap-2 bg-background/90 hover:bg-background"
            onClick={() => toast({ title: "Coming soon", description: "Cover photo upload coming soon" })}
          >
            <Camera className="h-4 w-4" /> Edit cover photo
          </Button>
        </div>

        {/* Profile Section - Full Width Container */}
        <div className="w-full bg-card border-b shadow-sm">
          <div className="max-w-[1200px] mx-auto px-4">
            {/* Profile Header */}
            <div className="flex flex-col md:flex-row gap-4 pb-4">
              {/* Avatar - Overlapping Cover Photo */}
              <div className="relative -mt-16 md:-mt-20 z-10">
                <Avatar className="h-32 w-32 md:h-40 md:w-40 border-4 border-card shadow-xl">
                  <AvatarImage src={profile?.avatar_url} />
                  <AvatarFallback className="text-4xl md:text-5xl bg-gradient-to-br from-primary to-accent text-white">
                    {avatarInitial}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="absolute bottom-2 right-2 h-9 w-9 rounded-full shadow-md"
                  onClick={() => toast({ title: "Coming soon", description: "Avatar upload coming soon" })}
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>

              {/* Name and Info */}
              <div className="flex-1 pt-2 md:pt-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold">{displayName}</h1>
                    <p className="text-muted-foreground">
                      {mockFollowers.length} followers · {mockFollowing.length} following
                    </p>
                    {/* Mutual Friends Avatars */}
                    <div className="flex items-center mt-2">
                      <div className="flex -space-x-2">
                        {mockFollowers.slice(0, 8).map((follower, i) => (
                          <Avatar key={follower.id} className="h-8 w-8 border-2 border-card">
                            <AvatarFallback className="text-xs bg-primary/20">
                              {follower.initials}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2">
                    <Button className="gap-2">
                      <Plus className="h-4 w-4" /> Add to story
                    </Button>
                    <Button variant="secondary" onClick={() => setIsEditing(!isEditing)} className="gap-2">
                      <Edit2 className="h-4 w-4" /> Edit profile
                    </Button>
                    <Button variant="secondary" size="icon">
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t" />

            {/* Navigation Tabs - Full Width */}
            <div className="flex items-center justify-between py-1">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="h-auto p-0 bg-transparent border-0 gap-0">
                  <TabsTrigger 
                    value="posts" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Posts
                  </TabsTrigger>
                  <TabsTrigger 
                    value="about" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    About
                  </TabsTrigger>
                  <TabsTrigger 
                    value="reels" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Reels
                  </TabsTrigger>
                  <TabsTrigger 
                    value="photos" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Photos
                  </TabsTrigger>
                  <TabsTrigger 
                    value="videos" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Videos
                  </TabsTrigger>
                  <TabsTrigger 
                    value="friends" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Friends
                  </TabsTrigger>
                  <TabsTrigger 
                    value="groups" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Groups
                  </TabsTrigger>
                  <TabsTrigger 
                    value="events" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Events
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="max-w-[1200px] mx-auto px-4 py-4">
          {/* Edit Profile Form */}
          {isEditing && (
            <Card className="mb-4 border-primary/20">
              <CardHeader>
                <h2 className="font-semibold">Edit Your Profile</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Display Name</Label>
                    <Input 
                      value={editForm.display_name}
                      onChange={(e) => setEditForm({ ...editForm, display_name: e.target.value })}
                      placeholder="Your display name"
                    />
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input 
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      placeholder="City, State"
                    />
                  </div>
                </div>
                <div>
                  <Label>Website</Label>
                  <Input 
                    value={editForm.website}
                    onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                    placeholder="https://yourwebsite.com"
                  />
                </div>
                <div>
                  <Label>Bio</Label>
                  <Textarea 
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    placeholder="Tell others about yourself..."
                    rows={3}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox"
                    id="private"
                    checked={editForm.is_private}
                    onChange={(e) => setEditForm({ ...editForm, is_private: e.target.checked })}
                    className="rounded"
                  />
                  <Label htmlFor="private" className="flex items-center gap-2 cursor-pointer">
                    <Shield className="h-4 w-4" /> Make profile private
                  </Label>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    <X className="h-4 w-4 mr-2" /> Cancel
                  </Button>
                  <Button onClick={handleSaveProfile}>
                    <Check className="h-4 w-4 mr-2" /> Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Two Column Layout for Posts Tab */}
          {activeTab === "posts" && (
            <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-4">
              {/* Left Column - Intro & Info */}
              <div className="space-y-4">
                {/* Intro Card */}
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-4">Intro</h3>
                    
                    {profile?.bio ? (
                      <p className="text-center text-sm mb-4">{profile.bio}</p>
                    ) : (
                      <Button variant="secondary" className="w-full mb-3">Add bio</Button>
                    )}

                    {profile?.location && (
                      <div className="flex items-center gap-3 text-sm py-2">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <span>Lives in <strong>{profile.location}</strong></span>
                      </div>
                    )}

                    {profile?.website && (
                      <div className="flex items-center gap-3 text-sm py-2">
                        <LinkIcon className="h-5 w-5 text-muted-foreground" />
                        <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          {profile.website.replace(/^https?:\/\//, "")}
                        </a>
                      </div>
                    )}

                    <div className="flex items-center gap-3 text-sm py-2">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <span>Joined {profile?.created_at ? formatDistanceToNow(new Date(profile.created_at), { addSuffix: true }) : "recently"}</span>
                    </div>

                    <Button variant="secondary" className="w-full mt-3">Edit details</Button>
                  </CardContent>
                </Card>

                {/* Photos Card */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-lg">Photos</h3>
                      <Button variant="link" size="sm" className="text-primary p-0 h-auto">See all photos</Button>
                    </div>
                    <div className="grid grid-cols-3 gap-1 rounded-lg overflow-hidden">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                        <div key={i} className="aspect-square bg-muted" />
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Friends Card */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">Friends</h3>
                        <p className="text-sm text-muted-foreground">{mockFollowers.length} friends</p>
                      </div>
                      <Button variant="link" size="sm" className="text-primary p-0 h-auto">See all friends</Button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {mockFollowers.slice(0, 9).map((friend) => (
                        <div key={friend.id} className="text-center">
                          <Avatar className="h-full w-full aspect-square rounded-lg">
                            <AvatarFallback className="rounded-lg bg-muted">
                              {friend.initials}
                            </AvatarFallback>
                          </Avatar>
                          <p className="text-xs mt-1 truncate">{friend.name.split(' ')[0]}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Posts Feed */}
              <div className="space-y-4">
                {/* Create Post Card */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={profile?.avatar_url} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {avatarInitial}
                        </AvatarFallback>
                      </Avatar>
                      <Input
                        placeholder={`What's on your mind, ${displayName.split(' ')[0]}?`}
                        value={postContent}
                        onChange={(e) => setPostContent(e.target.value)}
                        className="flex-1 bg-muted/50 border-0 rounded-full h-10"
                        onKeyDown={(e) => e.key === 'Enter' && handleCreatePost()}
                      />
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

                {/* Posts Header */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg">Posts</h3>
                      <div className="flex gap-2">
                        <Button variant="secondary" size="sm" className="gap-2">
                          <Filter className="h-4 w-4" /> Filters
                        </Button>
                        <Button variant="secondary" size="sm" className="gap-2">
                          <Settings className="h-4 w-4" /> Manage posts
                        </Button>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button 
                        variant={viewMode === "list" ? "default" : "secondary"} 
                        size="sm" 
                        className="flex-1 gap-2"
                        onClick={() => setViewMode("list")}
                      >
                        <List className="h-4 w-4" /> List view
                      </Button>
                      <Button 
                        variant={viewMode === "grid" ? "default" : "secondary"} 
                        size="sm" 
                        className="flex-1 gap-2"
                        onClick={() => setViewMode("grid")}
                      >
                        <Grid3X3 className="h-4 w-4" /> Grid view
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Posts List */}
                {posts.length === 0 ? (
                  <Card className="text-center py-12">
                    <CardContent>
                      <Newspaper className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="font-semibold mb-2">No posts yet</h3>
                      <p className="text-muted-foreground text-sm">
                        When you create posts, they'll appear here.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  posts.map((post) => (
                    <Card key={post.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-primary text-primary-foreground">
                                {avatarInitial}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-sm">{displayName}</p>
                              <p className="text-xs text-muted-foreground">
                                {post.created_at ? formatDistanceToNow(new Date(post.created_at), { addSuffix: true }) : "Just now"}
                                · <Globe className="h-3 w-3 inline" />
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-5 w-5" />
                          </Button>
                        </div>

                        <p className="mt-3 text-sm">{post.content}</p>

                        <div className="border-t mt-4 pt-3">
                          <div className="flex justify-between">
                            <Button variant="ghost" size="sm" className="flex-1 gap-2">
                              <Heart className="h-5 w-5" /> Like
                            </Button>
                            <Button variant="ghost" size="sm" className="flex-1 gap-2">
                              <MessageCircle className="h-5 w-5" /> Comment
                            </Button>
                            <Button variant="ghost" size="sm" className="flex-1 gap-2">
                              <Share2 className="h-5 w-5" /> Share
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          )}

          {/* About Tab */}
          {activeTab === "about" && (
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-6">About</h2>
                <div className="space-y-4">
                  {profile?.bio && (
                    <div>
                      <h3 className="font-medium mb-2">Bio</h3>
                      <p className="text-muted-foreground">{profile.bio}</p>
                    </div>
                  )}
                  {profile?.location && (
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <span>Lives in {profile.location}</span>
                    </div>
                  )}
                  {profile?.website && (
                    <div className="flex items-center gap-3">
                      <LinkIcon className="h-5 w-5 text-muted-foreground" />
                      <a href={profile.website} className="text-primary hover:underline">{profile.website}</a>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <span>Joined {profile?.created_at ? formatDistanceToNow(new Date(profile.created_at), { addSuffix: true }) : "recently"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Friends Tab */}
          {activeTab === "friends" && (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Friends</h2>
                  <Input placeholder="Search friends" className="max-w-xs" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {mockFollowers.map((friend) => (
                    <Card key={friend.id}>
                      <CardContent className="p-4 flex items-center gap-3">
                        <Avatar className="h-16 w-16">
                          <AvatarFallback className="bg-muted text-lg">{friend.initials}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{friend.name}</p>
                          <p className="text-xs text-muted-foreground">{friend.mutualCount} mutual friends</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Placeholder tabs */}
          {["reels", "photos", "videos", "groups", "events"].includes(activeTab) && (
            <Card className="text-center py-16">
              <CardContent>
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="font-semibold text-lg mb-2 capitalize">{activeTab}</h3>
                <p className="text-muted-foreground">This section is coming soon.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

    </div>
    </PageLayout>
  );
}
