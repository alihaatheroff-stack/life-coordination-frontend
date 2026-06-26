import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CoordinatorLayout } from "@/components/coordinator/CoordinatorLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Globe, Users, Shield, Heart, BookOpen, Church, 
  Sparkles, Target, Coins, Building2, Calendar,
  MessageSquare, Video, FileText, Cloud, Mail,
  Search, ShoppingCart, Briefcase, Home, MapPin,
  Vote, ArrowRight, CheckCircle2, Star, Zap,
  Tent, Play, Bot, Rocket, Award, HandHeart,
  Cross, Flame, ChevronRight, ChevronLeft, TrendingUp,
  Laptop, Phone, Cpu, Database
} from "lucide-react";

const featuredCards = [
  {
    id: 1,
    title: "Unite 2.4 Billion Christians",
    subtitle: "One Church, One Body of Christ — Together We Rise",
    badge: "Our Mission",
    badgeColor: "bg-sky-500",
    gradient: "from-sky-600 via-blue-700 to-indigo-800",
    image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800",
  },
  {
    id: 2,
    title: "Turn the Tide Against Secular Influence",
    subtitle: "Offering daily truth, clarity, and restoration",
    badge: "The Problem",
    badgeColor: "bg-rose-500",
    gradient: "from-rose-600 via-red-700 to-orange-800",
    image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800",
  },
  {
    id: 3,
    title: "40+ Alternative Platforms",
    subtitle: "A sovereign network for spiritual growth",
    badge: "The Solution",
    badgeColor: "bg-emerald-500",
    gradient: "from-emerald-600 via-teal-700 to-cyan-800",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
  },
  {
    id: 4,
    title: "Life Coordination System",
    subtitle: "Your personalized spiritual journey",
    badge: "Core System",
    badgeColor: "bg-purple-500",
    gradient: "from-purple-600 via-violet-700 to-indigo-800",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800",
  },
];

const platforms = [
  { name: "Life Coordination", icon: Target, category: "Core" },
  { name: "Outdoors", icon: Tent, category: "Community" },
  { name: "Directory & Search", icon: Search, category: "Discovery" },
  { name: "eCommerce", icon: ShoppingCart, category: "Commerce" },
  { name: "Career Hub", icon: Briefcase, category: "Work" },
  { name: "Real Estate", icon: Home, category: "Living" },
  { name: "Voting", icon: Vote, category: "Governance" },
  { name: "Maps", icon: MapPin, category: "Navigation" },
  { name: "Documents", icon: FileText, category: "Office" },
  { name: "Drive", icon: Cloud, category: "Storage" },
  { name: "Video Call", icon: Video, category: "Communication" },
  { name: "Calendar", icon: Calendar, category: "Organization" },
  { name: "Messaging", icon: MessageSquare, category: "Chat" },
  { name: "Email", icon: Mail, category: "Communication" },
  { name: "Video Streaming", icon: Play, category: "Media" },
  { name: "AI Evolution", icon: Bot, category: "Technology" },
];

const journeySteps = [
  { step: 1, title: "Current State", desc: "Thriving, Persevering, Neutral, Challenged" },
  { step: 2, title: "Work-Life Balance", desc: "Spirit, Soul, Body harmony" },
  { step: 3, title: "A-Z Categories", desc: "Choose your focus topics" },
  { step: 4, title: "Learn", desc: "Structured learning paths" },
  { step: 5, title: "Instructor Guidance", desc: "Personal check-ins" },
  { step: 6, title: "Bible Foundation", desc: "Scripture engagement" },
  { step: 7, title: "Step Devotionals", desc: "Daily guided growth" },
  { step: 8, title: "Series", desc: "Multi-part teachings" },
  { step: 9, title: "Reflections", desc: "Scripture prompts" },
  { step: 10, title: "Practice", desc: "Live it out" },
];

const maturityLevels = [
  { level: 1, title: "Explorer", desc: "Detox from secular content", color: "from-slate-500 to-slate-600" },
  { level: 2, title: "Learner", desc: "Accept Jesus as Lord", color: "from-blue-500 to-blue-600" },
  { level: 3, title: "Witness", desc: "Watch deliverance testimonies", color: "from-cyan-500 to-cyan-600" },
  { level: 4, title: "Delivered", desc: "Experience personal freedom", color: "from-emerald-500 to-emerald-600" },
  { level: 5, title: "Evangelist", desc: "Bring others to Christ", color: "from-purple-500 to-purple-600" },
  { level: 6, title: "Minister", desc: "Deliver others", color: "from-amber-500 to-amber-600" },
];

const fundingTiers = [
  { 
    name: "MVP Phase", 
    platforms: "34+", 
    cost: "$2,000", 
    total: "$68,000", 
    users: "500K each",
    timeline: "8-12 weeks",
    icon: Rocket,
    color: "from-sky-500 to-blue-600"
  },
  { 
    name: "Full Version", 
    platforms: "40+", 
    cost: "$10,000", 
    total: "$400,000", 
    users: "Unlimited",
    timeline: "12-24 weeks",
    icon: Award,
    color: "from-amber-500 to-orange-600"
  },
];

export default function Vision() {
  const navigate = useNavigate();
  const [tickerIndex, setTickerIndex] = useState(0);

  const tickerMessages = [
    "Unite 2.4 billion Christians as One Body of Christ",
    "40+ alternative platforms under one sovereign network",
    "Life Coordination: Your personalized spiritual journey",
    "Turn the tide against decades of secular influence",
  ];

  return (
    <CoordinatorLayout>
    <div className="min-h-screen bg-[#0a1628]">
      {/* News Ticker */}
      <div className="bg-[#1e3a5f] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <span className="font-bold text-sm uppercase tracking-wider whitespace-nowrap text-sky-400">
            Our Vision
          </span>
          <span className="text-white/30">|</span>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm truncate">
              {tickerMessages[tickerIndex % tickerMessages.length]}
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm">
            <span className="opacity-70">Join the Movement</span>
            <Button 
              size="sm" 
              className="bg-sky-500 hover:bg-sky-600 text-white rounded-full"
              onClick={() => navigate("/register")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-[#0f2137] border-b border-white/10 py-4 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center">
              <Cross className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Jesus Network</h1>
          </div>
          <div className="hidden lg:flex items-center gap-6 text-white/80">
            <Link to="/" className="hover:text-sky-400 transition-colors">Home</Link>
            <span className="text-sky-400">Vision</span>
            <Link to="/system" className="hover:text-sky-400 transition-colors">Life Coordination</Link>
            <Link to="/donations" className="hover:text-sky-400 transition-colors">Donate</Link>
          </div>
          <Button 
            onClick={() => navigate("/register")}
            className="bg-sky-500 hover:bg-sky-600 text-white"
          >
            Join Now
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section - Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-12">
          {/* Main Featured - Left Side */}
          <div className="relative cursor-pointer group">
            <div className="relative h-[500px] rounded-xl overflow-hidden">
              <img 
                src={featuredCards[0].image} 
                alt={featuredCards[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <Badge className="mb-4 bg-sky-500 hover:bg-sky-600 text-white border-0">
                {featuredCards[0].badge}
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                {featuredCards[0].title}
              </h2>
              <p className="text-white/80 text-lg mb-4">{featuredCards[0].subtitle}</p>
              <div className="flex items-center gap-4">
                <Button className="bg-sky-500 hover:bg-sky-600" onClick={() => navigate("/register")}>
                  <HandHeart className="mr-2 h-4 w-4" />
                  Join the Movement
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  Learn More
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side Grid */}
          <div className="flex flex-col gap-4">
            {/* Top Right - Large Card */}
            <div className="relative h-[240px] rounded-xl overflow-hidden cursor-pointer group">
              <img 
                src={featuredCards[1].image} 
                alt={featuredCards[1].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <Badge className={`mb-3 ${featuredCards[1].badgeColor} text-white border-0`}>
                  {featuredCards[1].badge}
                </Badge>
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                  {featuredCards[1].title}
                </h3>
                <p className="text-white/70 text-sm">{featuredCards[1].subtitle}</p>
              </div>
            </div>
            
            {/* Bottom Right - Two Smaller Cards */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              {featuredCards.slice(2, 4).map((card) => (
                <div 
                  key={card.id}
                  className="relative h-[240px] rounded-xl overflow-hidden cursor-pointer group"
                >
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <Badge className={`mb-2 ${card.badgeColor} text-white border-0 text-xs`}>
                      {card.badge}
                    </Badge>
                    <h3 className="text-base font-bold text-white line-clamp-2">
                      {card.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* The Challenge Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Zap className="h-6 w-6 text-rose-400" />
              The Challenge We Face
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                title: "Unchecked Content", 
                desc: "20-30+ years of immoral content flooding internet environments due to careless platform oversight.",
                icon: "🌑",
                color: "from-rose-500/20 to-rose-600/10"
              },
              { 
                title: "Spiritual Compromise", 
                desc: "Secular flood cluttering minds with confusion, noise — seeping into churches daily without notice.",
                icon: "⚡",
                color: "from-amber-500/20 to-amber-600/10"
              },
              { 
                title: "Fragmented Body", 
                desc: "2.4 billion Christians scattered without unified digital alternatives or holy spaces online.",
                icon: "🔗",
                color: "from-slate-500/20 to-slate-600/10"
              },
            ].map((item, idx) => (
              <Card 
                key={idx}
                className={`bg-gradient-to-br ${item.color} border-white/10 p-6 hover:border-white/20 transition-colors`}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Platforms Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Building2 className="h-6 w-6 text-emerald-400" />
              40+ Alternative Platforms
            </h2>
            <Button variant="ghost" size="sm" className="text-sky-400 hover:text-sky-300">
              View All <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {platforms.map((platform, idx) => (
              <Card 
                key={idx}
                className="bg-[#1e3a5f]/50 border-white/10 p-4 text-center hover:bg-[#1e3a5f] hover:border-sky-500/30 transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-sky-500/20 to-sky-600/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <platform.icon className="h-5 w-5 text-sky-400" />
                </div>
                <h3 className="text-xs font-medium text-white truncate">{platform.name}</h3>
                <p className="text-[10px] text-white/40">{platform.category}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Life Coordination Journey */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Target className="h-6 w-6 text-purple-400" />
              Life Coordination Journey
            </h2>
            <Button 
              className="bg-purple-500 hover:bg-purple-600"
              onClick={() => navigate("/system")}
            >
              Start Journey <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {journeySteps.map((step) => (
              <Card 
                key={step.step}
                className="bg-[#1e3a5f]/30 border-white/10 p-4 hover:border-purple-500/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-xs font-bold">
                    {step.step}
                  </div>
                  <span className="text-[10px] text-white/40">Step {step.step}</span>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{step.title}</h3>
                <p className="text-xs text-white/50">{step.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Maturity Levels */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Star className="h-6 w-6 text-amber-400" />
              Maturity Levels
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {maturityLevels.map((level) => (
              <Card 
                key={level.level}
                className={`bg-gradient-to-br ${level.color} border-0 p-5 text-center hover:scale-105 transition-transform cursor-pointer`}
              >
                <div className="text-3xl font-black text-white mb-2">{level.level}</div>
                <h3 className="font-bold text-white mb-1">{level.title}</h3>
                <p className="text-xs text-white/80">{level.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Demographics Section */}
        <div className="mb-12">
          <Card className="bg-gradient-to-br from-[#1e3a5f] to-[#0f2137] border-white/10 p-8">
            <div className="flex items-center gap-2 mb-6">
              <Users className="h-6 w-6 text-sky-400" />
              <h2 className="text-2xl font-bold text-white">Personalized for Everyone</h2>
            </div>
            
            <p className="text-white/70 mb-8 max-w-3xl">
              Life Coordination honors every background — using demographic insights to provide a spiritual 
              journey tailored specifically for you. No one is excluded.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { 
                  title: "Your Doctrine, Your Way",
                  items: ["Multiple Bible versions", "Visual or text formats", "Maturity-appropriate content"],
                  icon: BookOpen,
                  color: "text-sky-400"
                },
                { 
                  title: "Every Life Stage",
                  items: ["Age-appropriate resources", "Economic status support", "Marital guidance paths"],
                  icon: Heart,
                  color: "text-rose-400"
                },
                { 
                  title: "All Faith Journeys",
                  items: ["Seekers welcome", "Respectful dialogue", "Truth with love"],
                  icon: Globe,
                  color: "text-emerald-400"
                },
              ].map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <section.icon className={`h-5 w-5 ${section.color}`} />
                    <h3 className="font-bold text-white">{section.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-white/60">
                        <CheckCircle2 className={`h-4 w-4 ${section.color}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Funding Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Coins className="h-6 w-6 text-amber-400" />
              Funding Vision
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {fundingTiers.map((tier, idx) => (
              <Card 
                key={idx}
                className={`bg-gradient-to-br ${tier.color} border-0 p-6 hover:scale-[1.02] transition-transform`}
              >
                <div className="flex items-center justify-between mb-4">
                  <Badge className="bg-white/20 text-white border-0 text-lg px-4 py-1">
                    {tier.name}
                  </Badge>
                  <tier.icon className="h-8 w-8 text-white/80" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-white/60 text-xs">Platforms</p>
                    <p className="text-white font-bold text-lg">{tier.platforms}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Cost Each</p>
                    <p className="text-white font-bold text-lg">{tier.cost}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Users Supported</p>
                    <p className="text-white font-bold text-lg">{tier.users}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Timeline</p>
                    <p className="text-white font-bold text-lg">{tier.timeline}</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-white/20">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Total Goal</span>
                    <span className="text-2xl font-black text-white">{tier.total}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-white/60 mb-4">
              If all 2.4 billion Christians gave just $1 a day, we could achieve revival in a year or less.
            </p>
            <Button 
              size="lg" 
              className="bg-amber-500 hover:bg-amber-600"
              onClick={() => navigate("/donations")}
            >
              <HandHeart className="mr-2 h-5 w-5" />
              Support Our Mission
            </Button>
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="mb-12">
          <Card className="bg-[#1e3a5f]/50 border-sky-500/20 p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-sky-500/20 flex items-center justify-center">
                <Shield className="h-8 w-8 text-sky-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Access & Privacy</h2>
                <p className="text-white/60">Built for trust and spiritual freedom</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { title: "Fully Private", desc: "Your data stays yours" },
                { title: "No Ads", desc: "No data selling ever" },
                { title: "Secure Progress", desc: "Saved across devices" },
                { title: "Spiritual Freedom", desc: "Explore without restriction" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-sky-400 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <p className="text-sm text-white/50">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="rounded-2xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Join the 2.4 Billion Strong
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            The hour is urgent. The call is clear. The mission is divine. 
            Together, we will see God's Kingdom established on Earth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-sky-600 hover:bg-white/90"
              onClick={() => navigate("/register")}
            >
              <Cross className="mr-2 h-5 w-5" />
              Make Your Pledge Today
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate("/system")}
            >
              <ArrowRight className="mr-2 h-5 w-5" />
              Start Your Journey
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#0f2137] border-t border-white/10 py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center text-white/50 text-sm">
          <p>© 2025 Jesus Network. All rights reserved. Built for the glory of God.</p>
        </div>
      </div>
    </div>
    </CoordinatorLayout>
  );
}
