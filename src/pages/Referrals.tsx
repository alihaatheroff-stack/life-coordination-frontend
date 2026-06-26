import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, MapPin, Star, Award, Building2, Users, 
  Briefcase, Home, Wrench, DollarSign, Heart, 
  Shield, CheckCircle, Phone
} from "lucide-react";

const Referrals = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden mb-8 h-[320px]">
          <img 
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=400&fit=crop" 
            alt="Professional Directory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
            <Badge className="w-fit mb-4 bg-amber-500/20 text-amber-400 border-amber-500/30">
              <Award className="w-3 h-3 mr-1" /> Verified Professionals
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Directory</h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-6">
              Find trusted, faith-aligned professionals. Real estate agents, contractors, 
              consultants, and service providers—all verified and reviewed.
            </p>
            <div className="flex gap-3">
              <Button size="lg" onClick={() => navigate("/create-psp-profile")}>
                <Users className="w-4 h-4 mr-2" /> Become a PSP
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/re-network")}>
                <Building2 className="w-4 h-4 mr-2" /> RE Network
              </Button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <Card className="p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search professionals..."
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Location" className="pl-10 h-12" />
            </div>
            <Button size="lg" className="h-12 px-8">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </Card>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Real Estate - Large Featured */}
          <Card 
            className="lg:col-span-2 lg:row-span-2 group cursor-pointer overflow-hidden relative"
            onClick={() => navigate("/re-network")}
          >
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=500&fit=crop" 
              alt="Real Estate"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="relative h-full min-h-[400px] p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                  <Home className="h-6 w-6 text-blue-400" />
                </div>
                <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">Top Category</Badge>
              </div>
              <h2 className="text-2xl font-bold mb-2">Real Estate Network</h2>
              <p className="text-muted-foreground mb-4">
                Connect with trusted real estate agents, mortgage consultants, property managers, and investors.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><Users className="w-3 h-3 mr-1" /> 200+ Agents</Badge>
                <Badge variant="outline"><Star className="w-3 h-3 mr-1" /> 4.9 Avg Rating</Badge>
                <Badge variant="outline"><CheckCircle className="w-3 h-3 mr-1" /> Verified</Badge>
              </div>
            </div>
          </Card>

          {/* Contractors */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/referrals?category=contractors")}
          >
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop" 
              alt="Contractors"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-orange-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Wrench className="h-5 w-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-bold">Contractors</h3>
              <p className="text-sm text-muted-foreground">Home improvement & repairs</p>
            </div>
          </Card>

          {/* Financial Services */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/referrals?category=financial")}
          >
            <img 
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop" 
              alt="Financial Services"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-green-500/20 text-green-400 border-green-500/30">Popular</Badge>
              <div className="p-2 bg-green-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <DollarSign className="h-5 w-5 text-green-400" />
              </div>
              <h3 className="text-lg font-bold">Financial Services</h3>
              <p className="text-sm text-muted-foreground">Advisors & consultants</p>
            </div>
          </Card>

          {/* Business Services */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/referrals?category=business")}
          >
            <img 
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=300&fit=crop" 
              alt="Business Services"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Briefcase className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold">Business Services</h3>
              <p className="text-sm text-muted-foreground">Consulting & strategy</p>
            </div>
          </Card>

          {/* Healthcare */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/referrals?category=healthcare")}
          >
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop" 
              alt="Healthcare"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-red-500/20 text-red-400 border-red-500/30">Essential</Badge>
              <div className="p-2 bg-red-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Heart className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="text-lg font-bold">Healthcare</h3>
              <p className="text-sm text-muted-foreground">Medical professionals</p>
            </div>
          </Card>
        </div>

        {/* Featured PSPs */}
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Star className="h-6 w-6 text-primary" />
          Featured Professionals
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { id: "550e8400-e29b-41d4-a716-446655440001", name: "Thomas Powell", title: "Real Estate Agent", rating: 5.0, reviews: 127, location: "Los Angeles, CA" },
            { id: "550e8400-e29b-41d4-a716-446655440002", name: "Sarah Martinez", title: "Mortgage Consultant", rating: 4.9, reviews: 89, location: "Miami, FL" },
            { id: "550e8400-e29b-41d4-a716-446655440003", name: "Michael Chen", title: "General Contractor", rating: 4.8, reviews: 156, location: "Austin, TX" },
          ].map((pro) => (
            <Link key={pro.id} to={`/psp/${pro.id}`}>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold">{pro.name}</h3>
                    <p className="text-sm text-muted-foreground">{pro.title}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium">{pro.rating}</span>
                  <span className="text-muted-foreground text-sm">({pro.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {pro.location}
                </div>
                <div className="flex gap-2 mt-4">
                  <Badge variant="secondary"><CheckCircle className="w-3 h-3 mr-1" /> Verified</Badge>
                  <Badge variant="outline"><Award className="w-3 h-3 mr-1" /> Top Rated</Badge>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Trust Section */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Verified & Trusted</h3>
              <p className="text-muted-foreground">
                All professionals in our directory are ID-verified and community-reviewed. 
                We ensure you connect with trustworthy, faith-aligned service providers 
                who share your values.
              </p>
            </div>
            <Button onClick={() => navigate("/create-psp-profile")}>
              <Users className="w-4 h-4 mr-2" /> Join as Professional
            </Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Referrals;
