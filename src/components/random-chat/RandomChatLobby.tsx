import { useState, useEffect, type RefObject } from "react";
import type { NavigateFunction } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Video, MessageSquare, Loader2, Users, Heart, Shield, Sparkles, Globe, Star,
  Crown, Zap, BookOpen, Quote, MapPin, Play, Phone, Search, AtSign, UserPlus,
  Calendar, Coffee, Wifi, HeartHandshake, ArrowRight, Check,
} from "lucide-react";
import meetPeopleHero from "@/assets/meet-people-hero.jpg";
import videoChatConnection from "@/assets/video-chat-connection.jpg";
import prayerGroupVideo from "@/assets/prayer-group-video.jpg";
import {
  testimonials,
  featuredConnections,
  onlineNow,
  sphereFriends,
  soulConnectIntegration,
} from "@/components/random-chat/randomChatConstants";

type ToastFn = (props: { title: string; description?: string }) => void;

export interface RandomChatLobbyProps {
  chatMode: string;
  isSearching: boolean;
  findMatch: () => void;
  localVideoRef: RefObject<HTMLVideoElement | null>;
  showInvitePanel: boolean;
  setShowInvitePanel: (open: boolean) => void;
  inviteSearch: string;
  setInviteSearch: (value: string) => void;
  toast: ToastFn;
  navigate: NavigateFunction;
}

export function RandomChatLobby({
  chatMode,
  isSearching,
  findMatch,
  localVideoRef,
  showInvitePanel,
  setShowInvitePanel,
  inviteSearch,
  setInviteSearch,
  toast,
  navigate,
}: RandomChatLobbyProps) {
  const [filteredFriends, setFilteredFriends] = useState(sphereFriends);

  useEffect(() => {
    if (inviteSearch.trim()) {
      const search = inviteSearch.toLowerCase();
      setFilteredFriends(
        sphereFriends.filter(
          (f) =>
            f.name.toLowerCase().includes(search) ||
            f.username.toLowerCase().includes(search)
        )
      );
    } else {
      setFilteredFriends(sphereFriends);
    }
  }, [inviteSearch]);

  return (
    <>
      {/* Hero Section */}
      <div className="relative mb-12 rounded-3xl overflow-hidden border border-primary/20">
        <div className="absolute inset-0">
          <img src={meetPeopleHero} alt="Faith community connecting" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        </div>
        <div className="relative z-10 grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
          {/* Left - Content */}
          <div className="flex flex-col justify-center">
            <Badge className="w-fit mb-4 bg-primary/20 text-primary border-primary/30">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered Faith Matching
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Meet New Believers
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-lg">
              Connect with verified believers from around the world. Our smart matching 
              considers your doctrine, interests, and spiritual maturity for meaningful conversations.
            </p>
            
            <div className="flex flex-wrap gap-3 mb-8">
              <Badge variant="outline" className="px-3 py-1">
                <Shield className="w-3 h-3 mr-1" /> ID Verified
              </Badge>
              <Badge variant="outline" className="px-3 py-1">
                <Heart className="w-3 h-3 mr-1" /> Faith-Centered
              </Badge>
              <Badge variant="outline" className="px-3 py-1">
                <Zap className="w-3 h-3 mr-1" /> Instant Connect
              </Badge>
            </div>
      
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                onClick={findMatch}
                disabled={isSearching}
                size="lg"
                className="text-lg px-8"
              >
                {isSearching ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Finding Your Match...
                  </>
                ) : (
                  <>
                    <Users className="mr-2 h-5 w-5" />
                    Start Connecting
                  </>
                )}
              </Button>
            </div>
          </div>
      
          {/* Right - Camera Preview */}
          {chatMode === 'video' && (
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md">
                <div className="aspect-video bg-black rounded-2xl overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20">
                  <video
                    ref={localVideoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <Badge className="bg-green-500/80 text-white border-0">
                      <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                      Camera Ready
                    </Badge>
                    <Badge variant="secondary" className="bg-black/50 text-white border-0">
                      You
                    </Badge>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/20 rounded-full blur-xl" />
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Match Levels Bento Grid */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Smart Matching Levels</h2>
            <p className="text-muted-foreground">AI matches you based on compatibility</p>
          </div>
          <Badge variant="secondary" className="hidden sm:flex">
            <Sparkles className="w-3 h-3 mr-1" />
            Powered by DeepSeek AI
          </Badge>
        </div>
      
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Perfect Match */}
          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 border-yellow-500/30 bg-gradient-to-br from-yellow-500/10 to-amber-500/5">
            <div className="p-6">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Crown className="w-6 h-6 text-yellow-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">Perfect Match</h3>
              <p className="text-sm text-muted-foreground mb-3">Same doctrine, denomination & shared interests</p>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
            </div>
            <div className="absolute top-2 right-2">
              <Badge className="bg-yellow-500 text-black text-xs">90%+ Match</Badge>
            </div>
          </Card>
      
          {/* Strong Match */}
          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 border-green-500/30 bg-gradient-to-br from-green-500/10 to-emerald-500/5">
            <div className="p-6">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">Strong Match</h3>
              <p className="text-sm text-muted-foreground mb-3">Compatible beliefs & similar maturity level</p>
              <div className="flex gap-1">
                {[1,2,3,4].map(i => (
                  <Star key={i} className="w-4 h-4 fill-green-500 text-green-500" />
                ))}
                <Star className="w-4 h-4 text-muted-foreground/30" />
              </div>
            </div>
            <div className="absolute top-2 right-2">
              <Badge className="bg-green-500 text-white text-xs">70%+ Match</Badge>
            </div>
          </Card>
      
          {/* Good Match */}
          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-sky-500/5">
            <div className="p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">Good Match</h3>
              <p className="text-sm text-muted-foreground mb-3">Shared interests or complementary journey</p>
              <div className="flex gap-1">
                {[1,2,3].map(i => (
                  <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                ))}
                {[1,2].map(i => (
                  <Star key={i} className="w-4 h-4 text-muted-foreground/30" />
                ))}
              </div>
            </div>
            <div className="absolute top-2 right-2">
              <Badge className="bg-blue-500 text-white text-xs">50%+ Match</Badge>
            </div>
          </Card>
      
          {/* Discovery Match */}
          <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-violet-500/5">
            <div className="p-6">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">Discovery</h3>
              <p className="text-sm text-muted-foreground mb-3">Meet believers from different backgrounds</p>
              <div className="flex gap-1">
                {[1,2].map(i => (
                  <Star key={i} className="w-4 h-4 fill-purple-500 text-purple-500" />
                ))}
                {[1,2,3].map(i => (
                  <Star key={i} className="w-4 h-4 text-muted-foreground/30" />
                ))}
              </div>
            </div>
            <div className="absolute top-2 right-2">
              <Badge className="bg-purple-500 text-white text-xs">New Friends</Badge>
            </div>
          </Card>
        </div>
      </div>
      
      {/* Invite a Friend from Sphere - Direct Call */}
      <div className="mb-12">
        <Card className="overflow-hidden border-2 border-dashed border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="p-6 md:p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left - Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Invite Someone to Call</h2>
                    <p className="text-muted-foreground">Tag a friend from Sphere for direct video call</p>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6">
                  Know someone you'd like to connect with? Search by name or @username from your 
                  Sphere connections and invite them to a private video call. Perfect for:
                </p>
                
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>Prayer sessions</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>Bible study</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>Mentorship calls</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    <span>Family catch-ups</span>
                  </div>
                </div>
      
                <Button 
                  onClick={() => setShowInvitePanel(!showInvitePanel)}
                  size="lg"
                  variant={showInvitePanel ? "secondary" : "default"}
                >
                  <UserPlus className="mr-2 h-5 w-5" />
                  {showInvitePanel ? "Hide Invite Panel" : "Invite from Sphere"}
                </Button>
              </div>
      
              {/* Right - Invite Search Panel */}
              {showInvitePanel && (
                <div className="flex-1 lg:max-w-md">
                  <Card className="p-4 bg-card">
                    <div className="relative mb-4">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search by name or @username..."
                        value={inviteSearch}
                        onChange={(e) => setInviteSearch(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {filteredFriends.map((friend) => (
                        <div 
                          key={friend.id}
                          className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-lg">
                                {friend.avatar}
                              </div>
                              {friend.online && (
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{friend.name}</p>
                              <p className="text-xs text-muted-foreground flex items-center gap-1">
                                <AtSign className="w-3 h-3" />
                                {friend.username.slice(1)}
                                <span className="mx-1">•</span>
                                {friend.relation}
                              </p>
                            </div>
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => {
                              toast({
                                title: "Invitation Sent!",
                                description: `Video call invite sent to ${friend.name}`,
                              });
                            }}
                          >
                            <Phone className="w-4 h-4 mr-1" />
                            Call
                          </Button>
                        </div>
                      ))}
                      
                      {filteredFriends.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">No friends found matching "{inviteSearch}"</p>
                        </div>
                      )}
                    </div>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
      
      {/* SoulConnect Integration - Dating Complement */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Heart className="w-6 h-6 text-pink-500" />
              From Random Chat to SoulConnect
            </h2>
            <p className="text-muted-foreground">How online meetings complement our dating platform</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => navigate('/soulconnect')}
            className="hidden md:flex border-pink-500/30 text-pink-600 hover:bg-pink-500/10"
          >
            Visit SoulConnect
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      
        <div className="grid md:grid-cols-3 gap-6">
          {soulConnectIntegration.map((step, idx) => (
            <Card key={idx} className={`relative overflow-hidden group hover:shadow-xl transition-all ${step.bgColor} border-${step.color.split('-')[1]}-500/20`}>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-10 h-10 rounded-full ${step.bgColor} flex items-center justify-center font-bold ${step.color}`}>
                    {idx + 1}
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${step.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <step.icon className={`w-6 h-6 ${step.color}`} />
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              {idx < 2 && (
                <div className="absolute top-1/2 -right-4 w-8 h-8 hidden md:flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-muted-foreground/30" />
                </div>
              )}
            </Card>
          ))}
        </div>
      
        <Card className="mt-6 p-6 bg-gradient-to-r from-pink-500/10 via-red-500/10 to-orange-500/10 border-pink-500/20">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-2">Found Someone Special?</h3>
              <p className="text-muted-foreground">
                If you meet someone in random chat who might be a potential match for dating, 
                you can view their SoulConnect profile for deeper compatibility insights.
              </p>
            </div>
            <Button 
              onClick={() => navigate('/soulconnect')}
              className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600"
            >
              <Heart className="mr-2 h-4 w-4" />
              Explore SoulConnect
            </Button>
          </div>
        </Card>
      </div>
      
      {/* Features Bento Grid */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Why Connect Online Here?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Large Feature Card */}
          <Card className="md:row-span-2 relative overflow-hidden group bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="absolute inset-0 bg-[url('/images/church-community.jpg')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                  <Wifi className="w-7 h-7 text-primary" />
                </div>
                <Badge className="mb-4 bg-primary/20 text-primary border-0">Online First</Badge>
                <h3 className="text-2xl font-bold mb-3">Meet Strangers Who Become Friends</h3>
                <p className="text-muted-foreground">
                  Every great friendship starts with a first meeting. Connect with believers worldwide
                  from the comfort of your home. No travel, no awkwardness - just genuine online fellowship.
                </p>
              </div>
              <div className="mt-6 flex gap-2 flex-wrap">
                <Badge variant="secondary">Video Calls</Badge>
                <Badge variant="secondary">Text Chat</Badge>
                <Badge variant="secondary">Global Reach</Badge>
              </div>
            </div>
          </Card>
      
          {/* Smaller Feature Cards */}
          <Card className="p-6 group hover:shadow-lg transition-all bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-bold text-lg mb-2">Safe Online Space</h3>
            <p className="text-sm text-muted-foreground">
              All users are verified. Moderation, reporting, and blocking keep online conversations safe and respectful.
            </p>
          </Card>
      
          <Card className="p-6 group hover:shadow-lg transition-all bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Globe className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="font-bold text-lg mb-2">Borderless Fellowship</h3>
            <p className="text-sm text-muted-foreground">
              Connect with believers from 40+ countries. Meet people you'd never encounter otherwise.
            </p>
          </Card>
      
          <Card className="p-6 group hover:shadow-lg transition-all bg-gradient-to-br from-orange-500/10 to-orange-500/5 border-orange-500/20">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="font-bold text-lg mb-2">Schedule Calls</h3>
            <p className="text-sm text-muted-foreground">
              Met someone you want to talk to again? Schedule future calls and build ongoing relationships.
            </p>
          </Card>
      
          <Card className="p-6 group hover:shadow-lg transition-all bg-gradient-to-br from-pink-500/10 to-pink-500/5 border-pink-500/20">
            <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Heart className="w-6 h-6 text-pink-500" />
            </div>
            <h3 className="font-bold text-lg mb-2">Dating Gateway</h3>
            <p className="text-sm text-muted-foreground">
              Discovered a potential match? Seamlessly transition to SoulConnect for deeper compatibility matching.
            </p>
          </Card>
        </div>
      </div>
      
      {/* Featured Connections - Image Grid */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Ways to Connect Online</h2>
            <p className="text-muted-foreground">Find the connection style that fits you</p>
          </div>
        </div>
      
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredConnections.map((connection, idx) => (
            <Card 
              key={idx}
              className="relative overflow-hidden group cursor-pointer aspect-[4/5] hover:shadow-2xl transition-all duration-300"
              onClick={findMatch}
            >
              <img 
                src={connection.image} 
                alt={connection.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${connection.gradient} opacity-70 group-hover:opacity-80 transition-opacity`} />
              <div className="absolute top-3 left-3">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <connection.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="absolute top-3 right-3">
                <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                  {connection.badge}
                </Badge>
              </div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
                <h3 className="font-bold text-xl mb-1">{connection.title}</h3>
                <p className="text-sm text-white/80">{connection.subtitle}</p>
                <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-4 h-4" />
                  <span className="text-sm">Connect Now</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Believers Online Now - Enhanced */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Believers Online Now</h2>
            <p className="text-muted-foreground">First-time online connections waiting for you</p>
          </div>
          <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
            <Wifi className="w-3 h-3 mr-1" />
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
            {onlineNow.length} Online
          </Badge>
        </div>
      
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {onlineNow.map((user, idx) => (
            <Card 
              key={idx} 
              className="p-4 text-center group hover:shadow-lg transition-all cursor-pointer hover:border-primary/50"
              onClick={findMatch}
            >
              <div className="relative w-16 h-16 mx-auto mb-3">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-2xl">
                  {user.avatar}
                </div>
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-background" />
              </div>
              <h4 className="font-semibold text-sm">{user.name}</h4>
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                <MapPin className="w-3 h-3" />
                {user.country}
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-1">
                {user.interests.slice(0, 1).map((interest, i) => (
                  <Badge key={i} variant="outline" className="text-[10px] px-1.5 py-0">
                    {interest}
                  </Badge>
                ))}
              </div>
              <div className="mt-2 flex justify-center gap-0.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div 
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full ${i < user.maturity ? 'bg-primary' : 'bg-muted'}`}
                  />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Online Connection Stories */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">First-Time Online Meetings</h2>
            <p className="text-muted-foreground">Stories from believers who met as strangers online</p>
          </div>
        </div>
      
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="overflow-hidden group hover:shadow-xl transition-all">
              <div className="relative h-48">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-blue-500/80 text-white border-0 text-[10px]">
                    <Wifi className="w-3 h-3 mr-1" />
                    {testimonial.connectionType}
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <Badge className="bg-primary/80 text-white border-0 mb-2">
                    {testimonial.matchType}
                  </Badge>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-white/70 text-sm flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {testimonial.location}
                  </p>
                </div>
              </div>
              <div className="p-4">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <div className="relative">
                  <Quote className="absolute -top-1 -left-1 w-6 h-6 text-primary/20" />
                  <p className="text-sm text-muted-foreground pl-4">
                    {testimonial.quote}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Large Connection Image */}
      <div className="mb-12">
        <Card className="overflow-hidden">
          <div className="relative h-80">
            <img 
              src={videoChatConnection} 
              alt="Video chat connection"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-center max-w-xl">
              <Badge className="w-fit mb-4 bg-white/20 text-white border-0">
                <Heart className="w-3 h-3 mr-1" />
                Real Connections
              </Badge>
              <h2 className="text-3xl font-bold text-white mb-4">
                More Than Just a Video Call
              </h2>
              <p className="text-white/80 mb-6">
                Every conversation is an opportunity to grow in faith, share testimonies, 
                pray together, and build lasting friendships with believers worldwide.
              </p>
              <Button 
                onClick={findMatch}
                size="lg"
                className="w-fit"
              >
                <Users className="mr-2 h-5 w-5" />
                Find Your Connection
              </Button>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Stats Section */}
      <div className="mb-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-transparent">
          <div className="text-4xl font-bold text-primary mb-2">10K+</div>
          <p className="text-sm text-muted-foreground">Verified Believers</p>
        </Card>
        <Card className="p-6 text-center bg-gradient-to-br from-green-500/5 to-transparent">
          <div className="text-4xl font-bold text-green-500 mb-2">50K+</div>
          <p className="text-sm text-muted-foreground">Connections Made</p>
        </Card>
        <Card className="p-6 text-center bg-gradient-to-br from-blue-500/5 to-transparent">
          <div className="text-4xl font-bold text-blue-500 mb-2">40+</div>
          <p className="text-sm text-muted-foreground">Countries</p>
        </Card>
        <Card className="p-6 text-center bg-gradient-to-br from-purple-500/5 to-transparent">
          <div className="text-4xl font-bold text-purple-500 mb-2">95%</div>
          <p className="text-sm text-muted-foreground">Positive Ratings</p>
        </Card>
      </div>
      
      {/* Final CTA */}
      <Card className="relative overflow-hidden mb-8">
        <div className="absolute inset-0">
          <img src={prayerGroupVideo} alt="Prayer group" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
        </div>
        <div className="relative z-10 p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Meet Your Next Faith Friend?</h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">
            Join thousands of believers connecting daily. Your next meaningful conversation is just one click away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={findMatch}
              disabled={isSearching}
              size="lg"
              variant="secondary"
              className="text-lg px-12"
            >
              {isSearching ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Finding Match...
                </>
              ) : (
                <>
                  <Video className="mr-2 h-5 w-5" />
                  Video Chat
                </>
              )}
            </Button>
            <Button 
              onClick={() => navigate('/random-chat/live?mode=text')}
              size="lg"
              variant="outline"
              className="text-lg px-12 bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <MessageSquare className="mr-2 h-5 w-5" />
              Text Chat
            </Button>
          </div>
        </div>
      </Card>
    </>
  );
}
