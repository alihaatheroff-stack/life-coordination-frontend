import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { FutureModuleBanner } from "@/components/future-modules/FutureModuleBanner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  DollarSign, Heart, TrendingUp, Landmark, CreditCard, Wallet,
  Shield, Users, Sparkles, ChevronRight, Building, Coins,
  PiggyBank, BarChart3, Clock, Globe, Zap, Lock, Star
} from "lucide-react";

const serviceTabs = [
  { id: "all", label: "All Services", icon: DollarSign },
  { id: "giving", label: "Giving", icon: Heart },
  { id: "banking", label: "Banking", icon: Landmark },
  { id: "fintech", label: "FinTech", icon: Zap },
];

const featuredServices = [
  {
    id: 1,
    title: "Tithings & Offerings",
    subtitle: "Honor God with your first fruits",
    badge: "Most Popular",
    badgeColor: "bg-amber-500",
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop",
    path: "/tithings",
  },
  {
    id: 2,
    title: "LC Donations",
    subtitle: "Support ministry and causes",
    badge: "Impact",
    badgeColor: "bg-emerald-500",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&h=400&fit=crop",
    path: "/donations",
  },
  {
    id: 3,
    title: "Crowdfunding",
    subtitle: "Fund ministry projects together",
    badge: "Community",
    badgeColor: "bg-purple-500",
    gradient: "from-purple-500 via-violet-600 to-indigo-600",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop",
    path: "/crowdfunding",
  },
];

const quickServices = [
  { name: "Tithings", icon: Heart, color: "from-rose-500 to-pink-600", path: "/tithings", description: "Faithful giving" },
  { name: "LC Donations", icon: DollarSign, color: "from-emerald-500 to-teal-600", path: "/donations", description: "Support causes" },
  { name: "Crowdfunding", icon: Users, color: "from-purple-500 to-violet-600", path: "/crowdfunding", description: "Fund projects" },
  { name: "FinTech", icon: Sparkles, color: "from-blue-500 to-indigo-600", path: "/fintech", description: "Modern finance" },
  { name: "Payment Gateway", icon: CreditCard, color: "from-cyan-500 to-blue-600", path: "/payment-gateway", description: "Process payments" },
  { name: "Credit Union", icon: Building, color: "from-amber-500 to-orange-600", path: "/credit-union", description: "Member banking" },
  { name: "Financing", icon: TrendingUp, color: "from-green-500 to-emerald-600", path: "/financing", description: "Faith-aligned loans" },
  { name: "Membership", icon: Star, color: "from-indigo-500 to-purple-600", path: "/membership", description: "Join tiers" },
  { name: "Pledge", icon: Lock, color: "from-rose-500 to-amber-600", path: "/pledge", description: "Make your pledge" },
];

const bankingServices = [
  { id: 1, name: "Digital Banking", description: "Full-service banking for faith communities", icon: Landmark, stats: "2.5% APY", path: "/banking" },
  { id: 2, name: "Credit Union", description: "Member-owned cooperative banking", icon: Building, stats: "Low rates", path: "/credit-union" },
  { id: 3, name: "Payment Gateway", description: "Seamless payment processing", icon: CreditCard, stats: "1.5% fees", path: "/payment-gateway" },
  { id: 4, name: "Godly Currency", description: "Faith-based digital currency", icon: Coins, stats: "Coming soon", path: "/godly-currency" },
];

const impactStats = [
  { label: "Total Given", value: "$2.4M", icon: DollarSign, trend: "+12%" },
  { label: "Active Donors", value: "8,432", icon: Users, trend: "+8%" },
  { label: "Projects Funded", value: "156", icon: Heart, trend: "+23%" },
  { label: "Communities", value: "42", icon: Globe, trend: "+5%" },
];

const activeCampaigns = [
  { id: 1, title: "Youth Mission Trip", raised: 12500, goal: 20000, donors: 156, daysLeft: 14 },
  { id: 2, title: "Church Building Fund", raised: 85000, goal: 150000, donors: 432, daysLeft: 45 },
  { id: 3, title: "Community Food Bank", raised: 5600, goal: 8000, donors: 89, daysLeft: 7 },
];

const features = [
  { title: "Secure Giving", description: "Bank-level encryption", icon: Shield, color: "from-emerald-500 to-teal-600" },
  { title: "Tax Receipts", description: "Automatic documentation", icon: BarChart3, color: "from-blue-500 to-indigo-600" },
  { title: "Recurring Gifts", description: "Set and forget", icon: Clock, color: "from-purple-500 to-violet-600" },
  { title: "Transparency", description: "See your impact", icon: TrendingUp, color: "from-amber-500 to-orange-600" },
];

const Treasury = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-6">
          <FutureModuleBanner
            moduleId="finance"
            message="Unified Finance Platform coming soon — explore treasury today or join the waiting list."
          />
          {/* Service Tabs */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            {serviceTabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-full px-4 ${
                  activeTab === tab.id 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-transparent border-border hover:bg-accent"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Featured Services - Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
            <Card 
              className="lg:col-span-5 relative overflow-hidden group cursor-pointer border-0"
              onClick={() => navigate(featuredServices[0].path)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${featuredServices[0].gradient} opacity-90`} />
              <img 
                src={featuredServices[0].image} 
                alt={featuredServices[0].title}
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
              />
              <div className="relative p-6 h-[320px] flex flex-col justify-between">
                <Badge className={`${featuredServices[0].badgeColor} text-white w-fit`}>
                  <Star className="h-3 w-3 mr-1 fill-white" />
                  {featuredServices[0].badge}
                </Badge>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{featuredServices[0].title}</h3>
                  <p className="text-white/80 mb-4">{featuredServices[0].subtitle}</p>
                  <Button className="bg-white/20 backdrop-blur hover:bg-white/30 text-white border-white/30">
                    Start Giving
                  </Button>
                </div>
              </div>
            </Card>

            <div className="lg:col-span-4">
              <Card 
                className="relative overflow-hidden group cursor-pointer h-[320px] border-0"
                onClick={() => navigate(featuredServices[1].path)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredServices[1].gradient} opacity-90`} />
                <img 
                  src={featuredServices[1].image} 
                  alt={featuredServices[1].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredServices[1].badgeColor} text-white w-fit`}>
                    <Heart className="h-3 w-3 mr-1" />
                    {featuredServices[1].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{featuredServices[1].title}</h3>
                    <p className="text-white/80 text-sm">{featuredServices[1].subtitle}</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card 
                className="relative overflow-hidden group cursor-pointer h-[320px] border-0"
                onClick={() => navigate(featuredServices[2].path)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredServices[2].gradient} opacity-90`} />
                <img 
                  src={featuredServices[2].image} 
                  alt={featuredServices[2].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="relative p-5 h-full flex flex-col justify-between">
                  <Badge className={`${featuredServices[2].badgeColor} text-white w-fit`}>
                    <Users className="h-3 w-3 mr-1" />
                    {featuredServices[2].badge}
                  </Badge>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{featuredServices[2].title}</h3>
                    <p className="text-white/80 text-sm">{featuredServices[2].subtitle}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Impact Stats */}
          <section className="mb-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {impactStats.map((stat) => (
                <Card key={stat.label} className="p-5 text-center border-border">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                  <Badge variant="secondary" className="mt-2 text-emerald-600 bg-emerald-100">
                    {stat.trend}
                  </Badge>
                </Card>
              ))}
            </div>
          </section>

          {/* Quick Services */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">All services</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickServices.map((service) => (
                <Card 
                  key={service.name}
                  className={`p-5 cursor-pointer hover:scale-105 transition-transform border-0 bg-gradient-to-br ${service.color}`}
                  onClick={() => navigate(service.path)}
                >
                  <service.icon className="h-8 w-8 text-white mb-3" />
                  <h3 className="font-semibold text-white">{service.name}</h3>
                  <p className="text-white/80 text-sm">{service.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* Active Campaigns */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-500" />
                <h2 className="text-2xl font-bold text-foreground">Active campaigns</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate("/crowdfunding")}>
                See all <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeCampaigns.map((campaign) => (
                <Card 
                  key={campaign.id}
                  className="p-5 hover:shadow-lg transition-all cursor-pointer border-border"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {campaign.daysLeft} days left
                    </Badge>
                    <Badge className="bg-emerald-500 text-white text-xs">
                      {campaign.donors} donors
                    </Badge>
                  </div>
                  
                  <h3 className="font-semibold text-foreground mb-3">{campaign.title}</h3>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Raised</span>
                      <span className="font-bold text-foreground">${campaign.raised.toLocaleString()}</span>
                    </div>
                    <Progress value={(campaign.raised / campaign.goal) * 100} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{Math.round((campaign.raised / campaign.goal) * 100)}% funded</span>
                      <span>Goal: ${campaign.goal.toLocaleString()}</span>
                    </div>
                  </div>

                  <Button className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                    <Heart className="mr-2 h-4 w-4" />
                    Donate
                  </Button>
                </Card>
              ))}
            </div>
          </section>

          {/* Banking Services */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Landmark className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Banking & finance</h2>
              </div>
              <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate("/banking")}>
                See all <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {bankingServices.map((service) => (
                <Card 
                  key={service.id}
                  className="p-5 hover:shadow-lg transition-all cursor-pointer border-border"
                  onClick={() => navigate(service.path)}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                  <Badge variant="secondary">{service.stats}</Badge>
                </Card>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Why choose us?</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {features.map((feature) => (
                <Card 
                  key={feature.title}
                  className={`p-6 cursor-pointer hover:scale-105 transition-transform border-0 bg-gradient-to-br ${feature.color}`}
                >
                  <feature.icon className="h-8 w-8 text-white mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-white/80 text-sm">{feature.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA Banner */}
          <section className="mb-12">
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500">
              <div className="relative p-8 md:p-12 text-center">
                <PiggyBank className="h-16 w-16 text-white mx-auto mb-4" />
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Stewardship Made Simple
                </h2>
                <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
                  Manage your giving, banking, and finances with tools built on biblical principles
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-white text-amber-700 hover:bg-white/90"
                    onClick={() => navigate("/tithings")}
                  >
                    <Heart className="mr-2 h-5 w-5" />
                    Start Giving
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                    onClick={() => navigate("/banking")}
                  >
                    Open Account
                  </Button>
                </div>
              </div>
            </Card>
          </section>
        </div>
      </div>
    </PageLayout>
  );
};

export default Treasury;
