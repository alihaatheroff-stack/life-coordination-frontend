import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  MessageSquare, Phone, Video, Users, Youtube, Building, 
  Smartphone, Satellite, Shield, Lock, Globe, Zap, 
  Radio, Wifi, Cloud, Server, Monitor, Mail,
  PhoneCall, VideoIcon, UserPlus, Play, Tv, Settings
} from "lucide-react";

export default function Communications() {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-violet-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">

        {/* Hero */}
        <div className="bg-gradient-to-br from-sky-600 via-blue-700 to-violet-800 dark:from-sky-800 dark:via-blue-900 dark:to-violet-950">
          <div className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="p-3 bg-white/10 rounded-2xl shrink-0">
                <Radio className="h-8 w-8 text-white" />
              </div>
              <div>
                <p className="text-sky-200 text-xs font-medium uppercase tracking-widest mb-1">Secure &amp; Encrypted</p>
                <h1 className="text-2xl font-bold text-white">LC Communications Hub</h1>
                <p className="text-sky-200 text-sm mt-0.5">All channels · verified &amp; end-to-end encrypted</p>
              </div>
            </div>
            <Button
              onClick={() => navigate("/messenger")}
              className="bg-white text-sky-700 hover:bg-sky-50 font-semibold gap-2 shadow-md shrink-0"
            >
              <MessageSquare className="h-4 w-4" /> Open Messenger
            </Button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Messenger - Large Featured */}
          <Card
            className="lg:col-span-2 lg:row-span-2 group cursor-pointer overflow-hidden relative border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/messenger")}
          >
            <img 
              src="https://images.unsplash.com/photo-1611746872915-64382b5c2a42?w=600&h=500&fit=crop" 
              alt="Messenger"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="relative h-full min-h-[400px] p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                  <MessageSquare className="h-6 w-6 text-blue-400" />
                </div>
                <Badge variant="secondary" className="bg-green-500/20 text-green-400">Live Sync</Badge>
              </div>
              <h2 className="text-2xl font-bold mb-2">Live Phone & Messenger Sync</h2>
              <p className="text-muted-foreground mb-4">
                End-to-end encrypted messaging with verified contacts. Real-time sync across all devices.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><Lock className="w-3 h-3 mr-1" /> E2E Encrypted</Badge>
                <Badge variant="outline"><Users className="w-3 h-3 mr-1" /> Group Chats</Badge>
                <Badge variant="outline"><Zap className="w-3 h-3 mr-1" /> Instant Delivery</Badge>
              </div>
            </div>
          </Card>

          {/* Email */}
          <Card
            className="group cursor-pointer overflow-hidden relative min-h-[200px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/email")}
          >
            <img 
              src="https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=300&fit=crop" 
              alt="Email"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-emerald-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Mail className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold">E-Mail</h3>
              <p className="text-sm text-muted-foreground">Clean, secure email client</p>
            </div>
          </Card>

          {/* Conference Calling */}
          <Card
            className="group cursor-pointer overflow-hidden relative min-h-[200px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/conference-calling")}
          >
            <img 
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&h=300&fit=crop" 
              alt="Conference Calling"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <PhoneCall className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold">Conference Calling</h3>
              <p className="text-sm text-muted-foreground">Multi-person voice & video</p>
            </div>
          </Card>

          {/* New People / Random Chat — featured */}
          <Card
            className="lg:col-span-2 group cursor-pointer overflow-hidden relative min-h-[200px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/random-chat")}
          >
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop"
              alt="Meet New People"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/65 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mr-1.5 animate-pulse" />
                  Verified Believers
                </Badge>
                <Badge className="bg-sky-500/20 text-sky-400 border-sky-500/30">
                  AI-Matched
                </Badge>
              </div>
              <div className="p-2 bg-orange-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <UserPlus className="h-5 w-5 text-orange-400" />
              </div>
              <h3 className="text-xl font-bold">Meet New People</h3>
              <p className="text-sm text-muted-foreground">
                Smart-matched video chat with faith-centered believers. Doctrine, denomination & interest aligned.
              </p>
            </div>
          </Card>

          {/* A-Z Video Rooms */}
          <Card
            className="group cursor-pointer overflow-hidden relative min-h-[200px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/video-rooms")}
          >
            <img 
              src="https://images.unsplash.com/photo-1609234656388-0ff363383899?w=400&h=300&fit=crop" 
              alt="Video Rooms"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-red-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Video className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="text-lg font-bold">A-Z Video Rooms</h3>
              <p className="text-sm text-muted-foreground">Faith-based video rooms</p>
            </div>
          </Card>
        </div>

        {/* Secondary Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Video Conferencing - Featured */}
          <Card
            className="md:col-span-2 group cursor-pointer overflow-hidden relative min-h-[280px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/video-conferencing")}
          >
            <img 
              src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=400&fit=crop" 
              alt="Video Conferencing"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="relative h-full p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg backdrop-blur-sm">
                  <VideoIcon className="h-6 w-6 text-indigo-400" />
                </div>
                <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-400">HD Quality</Badge>
              </div>
              <h2 className="text-xl font-bold mb-2">Video Conferencing</h2>
              <p className="text-muted-foreground mb-3">
                Professional meetings with moderation, screen sharing, and recording capabilities.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><Monitor className="w-3 h-3 mr-1" /> Screen Share</Badge>
                <Badge variant="outline"><Users className="w-3 h-3 mr-1" /> Breakout Rooms</Badge>
              </div>
            </div>
          </Card>

          {/* Remote Access */}
          <Card
            className="group cursor-pointer overflow-hidden relative min-h-[280px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/remote-access")}
          >
            <img 
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=400&fit=crop" 
              alt="Remote Access"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-teal-500/20 text-teal-400 border-teal-500/30">Secure</Badge>
              <div className="p-2 bg-teal-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Settings className="h-5 w-5 text-teal-400" />
              </div>
              <h3 className="text-lg font-bold">Remote Access Tool</h3>
              <p className="text-sm text-muted-foreground">Device-to-device control</p>
            </div>
          </Card>

          {/* YouTube Alternative */}
          <Card
            className="group cursor-pointer overflow-hidden relative min-h-[280px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/videos")}
          >
            <img 
              src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=400&fit=crop" 
              alt="Video Platform"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-red-500/20 text-red-400 border-red-500/30">Monetized</Badge>
              <div className="p-2 bg-red-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Play className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="text-lg font-bold">Video Platform</h3>
              <p className="text-sm text-muted-foreground">Faith-centered video sharing</p>
            </div>
          </Card>
        </div>

        {/* Infrastructure Section */}
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground">
          <Globe className="h-6 w-6 text-sky-500" />
          Independent Infrastructure
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Platforms */}
          <Card
            className="group cursor-pointer overflow-hidden relative min-h-[240px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/platforms")}
          >
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=350&fit=crop" 
              alt="Platforms"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Building className="h-5 w-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold">Platforms</h3>
              <p className="text-sm text-muted-foreground">Made by believers, for believers</p>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline" className="text-xs"><Server className="w-3 h-3 mr-1" /> Self-Hosted</Badge>
              </div>
            </div>
          </Card>

          {/* Gadgets */}
          <Card
            className="group cursor-pointer overflow-hidden relative min-h-[240px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/gadgets")}
          >
            <img 
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=350&fit=crop" 
              alt="Gadgets"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-green-500/20 text-green-400 border-green-500/30">GPS Enabled</Badge>
              <div className="p-2 bg-green-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Smartphone className="h-5 w-5 text-green-400" />
              </div>
              <h3 className="text-lg font-bold">Gadgets</h3>
              <p className="text-sm text-muted-foreground">Full-platform sync devices</p>
            </div>
          </Card>

          {/* Satellite + Edge Cloud */}
          <Card
            className="group cursor-pointer overflow-hidden relative min-h-[240px] border-border shadow-sm hover:shadow-md transition-shadow"
            onClick={() => navigate("/satellite-cloud")}
          >
            <img 
              src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=350&fit=crop" 
              alt="Satellite Cloud"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-purple-500/20 text-purple-400 border-purple-500/30">Independent</Badge>
              <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Satellite className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold">Satellite + Edge Cloud</h3>
              <p className="text-sm text-muted-foreground">No Big Tech dependency</p>
            </div>
          </Card>
        </div>

        {/* Data Sovereignty Notice */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Your Data, Your Control</h3>
              <p className="text-muted-foreground mb-4">
                All communications are encrypted and owned by you. We never mine your data for advertising. 
                Your information enriches a private data pool exclusively for improving platform services and 
                building future ethical AI tools.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary"><Lock className="w-3 h-3 mr-1" /> Zero Data Mining</Badge>
                <Badge variant="secondary"><Cloud className="w-3 h-3 mr-1" /> Private Cloud</Badge>
                <Badge variant="secondary"><Wifi className="w-3 h-3 mr-1" /> Secure Network</Badge>
              </div>
            </div>
          </div>
        </Card>
        </div>
      </div>
    </PageLayout>
  );
}
