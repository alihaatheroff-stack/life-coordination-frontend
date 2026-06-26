import { useParams, useNavigate, Link } from "react-router-dom";
import { useVideoWatch } from "@/hooks/useVideoWatch";
import { type VideoDetail } from "@/services/videosApi";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  ThumbsUp, MessageCircle, Share2, Bell, Play, Search, 
  Upload, Menu, Home, Flame, Users, Clock, Library,
  ChevronRight, ChevronLeft
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const VideoEmbed = ({ video }: { video: VideoDetail }) => {
  const { external_platform, external_video_id, video_url } = video;

  // If it's an uploaded video, show native player
  if (!external_platform || video.video_source === 'upload') {
    return (
      <video 
        controls 
        autoPlay
        className="w-full h-full" 
        src={video_url || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"}
        poster={video.thumbnail_url || undefined}
      >
        Your browser does not support the video tag.
      </video>
    );
  }

  // External platform embeds
  switch (external_platform) {
    case 'youtube':
      return (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${external_video_id}?autoplay=1`}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      );
    case 'vimeo':
      return (
        <iframe
          className="w-full h-full"
          src={`https://player.vimeo.com/video/${external_video_id}?autoplay=1`}
          title={video.title}
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      );
    case 'dailymotion':
      return (
        <iframe
          className="w-full h-full"
          src={`https://www.dailymotion.com/embed/video/${external_video_id}?autoplay=1`}
          title={video.title}
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      );
    case 'facebook':
      return (
        <iframe
          className="w-full h-full"
          src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(video.external_url || '')}&autoplay=true`}
          title={video.title}
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      );
    default:
      return (
        <video 
          controls 
          autoPlay
          className="w-full h-full" 
          src={video_url || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"}
          poster={video.thumbnail_url || undefined}
        >
          Your browser does not support the video tag.
        </video>
      );
  }
};

const VideoWatch = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    video,
    loading,
    comment,
    setComment,
    isLiked,
    isSubscribed,
    suggestedVideos,
    searchQuery,
    setSearchQuery,
    handleLike,
    handleSubscribe,
    handleSearch,
  } = useVideoWatch(id);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="sticky top-0 z-50 bg-card border-b border-border">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
              <Link to="/videos" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center">
                  <Play className="h-4 w-4 text-white fill-white" />
                </div>
                <span className="text-xl font-bold hidden sm:block">JesusTV</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center h-[70vh]">
          <div className="animate-pulse space-y-4 w-full max-w-4xl px-4">
            <div className="aspect-video bg-muted rounded-lg"></div>
            <div className="h-8 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!video) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header Bar */}
      <div className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left - Logo */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
            <Link to="/videos" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center">
                <Play className="h-4 w-4 text-white fill-white" />
              </div>
              <span className="text-xl font-bold hidden sm:block">JesusTV</span>
            </Link>
          </div>

          {/* Center - Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-4">
            <div className="flex">
              <Input
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-r-none border-r-0"
              />
              <Button type="submit" variant="secondary" className="rounded-l-none px-6">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>

          {/* Right - Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate("/videos/upload")}>
              <Upload className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="px-4 py-2 flex items-center gap-2 text-sm border-t border-border">
          <Link to="/videos" className="text-muted-foreground hover:text-foreground">Home</Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Videos</span>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <span className="truncate max-w-xs">{video.title}</span>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-muted-foreground">LIGHT</span>
            <div className="w-8 h-4 bg-muted rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content - Theater Layout with 12-column grid like Landing page */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="grid grid-cols-12 gap-3">
            {/* Left Side Banners - 2 Tall Rectangles */}
            <div className="col-span-2 hidden lg:flex flex-col gap-3">
              <div 
                className="relative flex-1 min-h-[220px] rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => navigate("/sphere")}
              >
                <img 
                  src="/images/church-community.jpg" 
                  alt="Sphere" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-white text-sm font-semibold">Best Selling</span>
                  <p className="text-white/70 text-xs">Video Theme</p>
                </div>
              </div>
              <div 
                className="relative flex-1 min-h-[220px] rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => navigate("/advertise")}
              >
                <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 mx-auto mb-3 bg-white/10 rounded-lg flex items-center justify-center">
                      <Play className="h-8 w-8 text-white/50" />
                    </div>
                    <p className="text-white text-sm font-semibold">YOUR AD</p>
                    <p className="text-white/50 text-xs">HERE</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Center - Video Player (8 columns) */}
            <div className="col-span-12 lg:col-span-8">
              {/* Video Player Container */}
              <div className="rounded-xl overflow-hidden">
                <div className="aspect-video bg-black">
                  <VideoEmbed video={video} />
                </div>
              </div>
            </div>

            {/* Right Side Banners - 2 Tall Rectangles */}
            <div className="col-span-2 hidden lg:flex flex-col gap-3">
              <div 
                className="relative flex-1 min-h-[220px] rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => navigate("/treasury")}
              >
                <img 
                  src="/images/faith-centered.jpg" 
                  alt="Treasury" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-white text-sm font-semibold">Best Selling</span>
                  <p className="text-white/70 text-xs">Video Theme</p>
                </div>
              </div>
              <div 
                className="relative flex-1 min-h-[220px] rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => navigate("/advertise")}
              >
                <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 mx-auto mb-3 bg-white/10 rounded-lg flex items-center justify-center">
                      <Play className="h-8 w-8 text-white/50" />
                    </div>
                    <p className="text-white text-sm font-semibold">YOUR AD</p>
                    <p className="text-white/50 text-xs">HERE</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Info Section - Below the video player area */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Title and Actions */}
          <div>
            <h1 className="text-2xl font-bold mb-3">{video.title}</h1>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-muted-foreground">
                {video.view_count.toLocaleString()} views • {formatDistanceToNow(new Date(video.created_at), { addSuffix: true })}
              </span>
              <div className="flex gap-2">
                <Button variant={isLiked ? "default" : "outline"} size="sm" onClick={handleLike}>
                  <ThumbsUp className="mr-2 h-4 w-4" />
                  {video.like_count}
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>
          </div>

          {/* Tags */}
          {video.tags && video.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {video.tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Channel Info Card */}
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {video.video_channels.avatar_url ? (
                  <img
                    src={video.video_channels.avatar_url}
                    alt={video.video_channels.channel_name}
                    className="w-12 h-12 rounded-full"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-lg font-bold">
                    {video.video_channels.channel_name[0]}
                  </div>
                )}
                <div>
                  <h3 className="font-semibold">{video.video_channels.channel_name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {video.video_channels.subscriber_count.toLocaleString()} subscribers
                  </p>
                </div>
              </div>
              <Button variant={isSubscribed ? "outline" : "default"} onClick={handleSubscribe}>
                {isSubscribed ? (
                  <>
                    <Bell className="mr-2 h-4 w-4" />
                    Subscribed
                  </>
                ) : (
                  "Subscribe"
                )}
              </Button>
            </div>
            {video.description && (
              <p className="mt-4 text-sm whitespace-pre-wrap">{video.description}</p>
            )}
          </Card>

          {/* Ad Banner */}
          <div className="bg-muted/30 border border-dashed border-muted-foreground/30 rounded-lg p-6 text-center">
            <p className="text-muted-foreground">YOUR AD HERE - Banner Space</p>
          </div>

          {/* Suggested Videos Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">Suggested Videos</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {suggestedVideos.map((vid: any, index) => (
                <Card 
                  key={vid.id || index} 
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => vid.id !== "1" && navigate(`/videos/watch/${vid.id}`)}
                >
                  <div className="aspect-video bg-muted relative">
                    {vid.thumbnail_url ? (
                      <img src={vid.thumbnail_url} alt={vid.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                        <Play className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1 rounded">
                      {Math.floor(Math.random() * 20) + 1}:{Math.floor(Math.random() * 60).toString().padStart(2, '0')}
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-medium text-sm line-clamp-2">{vid.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {vid.video_channels?.channel_name || vid.channel}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {vid.view_count?.toLocaleString() || vid.views} views
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Another Ad Section */}
          <div className="bg-muted/30 border border-dashed border-muted-foreground/30 rounded-lg p-6 text-center">
            <p className="text-muted-foreground">YOUR AD HERE - Video Section</p>
          </div>

          {/* Comments Section */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Comments
            </h3>
            <div className="space-y-4">
              <Textarea 
                placeholder="Add a comment..." 
                value={comment} 
                onChange={(e) => setComment(e.target.value)} 
              />
              <Button size="sm">Post Comment</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VideoWatch;
