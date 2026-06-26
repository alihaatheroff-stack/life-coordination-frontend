import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { FutureModuleBanner } from "@/components/future-modules/FutureModuleBanner";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, MapPin, Briefcase, Users, Building2, Network,
  Laptop, Wrench, ShoppingCart, Truck, Palette, Code,
  GraduationCap, Heart, Star, Zap, Globe
} from "lucide-react";

const Work = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        <FutureModuleBanner
          moduleId="career"
          message="Full Career Platform launching soon — join the waiting list for the complete experience."
        />
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden mb-8 h-[320px]">
          <img 
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&h=400&fit=crop" 
            alt="Career Hub"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
            <Badge className="w-fit mb-4 bg-blue-500/20 text-blue-400 border-blue-500/30">
              <Briefcase className="w-3 h-3 mr-1" /> All-In-One Career Platform
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Career</h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-6">
              Find work, hire talent, connect with professionals. Services, freelance, 
              employment—all in one faith-centered platform.
            </p>
            <div className="flex gap-3">
              <Button size="lg" onClick={() => navigate("/work/services")}>
                <Search className="w-4 h-4 mr-2" /> Find Services
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/work/freelance")}>
                <Laptop className="w-4 h-4 mr-2" /> Freelance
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
                placeholder="Search jobs, services, or freelancers..."
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Location (or Remote)" className="pl-10 h-12" />
            </div>
            <Button size="lg" className="h-12 px-8">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </Card>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Services - Large Featured */}
          <Card 
            className="lg:col-span-2 lg:row-span-2 group cursor-pointer overflow-hidden relative"
            onClick={() => navigate("/work/services")}
          >
            <img 
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=500&fit=crop" 
              alt="Services"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="relative h-full min-h-[400px] p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-green-500/20 rounded-lg backdrop-blur-sm">
                  <Wrench className="h-6 w-6 text-green-400" />
                </div>
                <Badge variant="secondary" className="bg-green-500/20 text-green-400">Local Services</Badge>
              </div>
              <h2 className="text-2xl font-bold mb-2">On-Demand Services</h2>
              <p className="text-muted-foreground mb-4">
                Find trusted service providers for cleaning, repairs, deliveries, beauty, pet care, and more. 
                All verified and community-reviewed.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><ShoppingCart className="w-3 h-3 mr-1" /> Groceries</Badge>
                <Badge variant="outline"><Truck className="w-3 h-3 mr-1" /> Delivery</Badge>
                <Badge variant="outline"><Heart className="w-3 h-3 mr-1" /> Pet Care</Badge>
              </div>
            </div>
          </Card>

          {/* Remote Freelance */}
          <Card 
            className="lg:col-span-2 group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/work/freelance")}
          >
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=300&fit=crop" 
              alt="Remote Freelance"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-6 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-blue-500/20 text-blue-400 border-blue-500/30">Work Anywhere</Badge>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                  <Laptop className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Remote Freelance</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Find flexible remote work or hire skilled professionals for your projects.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs"><Code className="w-3 h-3 mr-1" /> Programming</Badge>
                <Badge variant="outline" className="text-xs"><Palette className="w-3 h-3 mr-1" /> Design</Badge>
                <Badge variant="outline" className="text-xs"><GraduationCap className="w-3 h-3 mr-1" /> Coaching</Badge>
              </div>
            </div>
          </Card>

          {/* RE Network */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/re-network")}
          >
            <img 
              src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=400&h=300&fit=crop" 
              alt="RE Network"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Network className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold">Professional Network</h3>
              <p className="text-sm text-muted-foreground">Connect with PSPs & experts</p>
            </div>
          </Card>

          {/* Employer Jobs */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/work/jobs")}
          >
            <img 
              src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=300&fit=crop" 
              alt="Employment"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-amber-500/20 text-amber-400 border-amber-500/30">Hiring</Badge>
              <div className="p-2 bg-amber-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Building2 className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold">Employer Jobs</h3>
              <p className="text-sm text-muted-foreground">Full-time & part-time positions</p>
            </div>
          </Card>
        </div>

        {/* Special Populations Section */}
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Heart className="h-6 w-6 text-primary" />
          Special Populations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Kids-Teens */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[180px]"
            onClick={() => navigate("/kids-teens")}
          >
            <img 
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop" 
              alt="Kids-Teens"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-pink-500/20 text-pink-400 border-pink-500/30">Ages 0-17</Badge>
              <h3 className="text-lg font-bold">Kids-Teens</h3>
              <p className="text-sm text-muted-foreground">Chores, rewards & life skills training</p>
            </div>
          </Card>

          {/* Elderly */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[180px]"
            onClick={() => navigate("/elderly")}
          >
            <img 
              src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=400&h=300&fit=crop" 
              alt="Elderly Care"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-rose-500/20 text-rose-400 border-rose-500/30">Senior Care</Badge>
              <h3 className="text-lg font-bold">Elderly</h3>
              <p className="text-sm text-muted-foreground">Compassionate care & support services</p>
            </div>
          </Card>

          {/* Marginalized */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[180px]"
            onClick={() => navigate("/marginalized")}
          >
            <img 
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop" 
              alt="Marginalized Support"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-teal-500/20 text-teal-400 border-teal-500/30">Breaking Barriers</Badge>
              <h3 className="text-lg font-bold">Marginalized</h3>
              <p className="text-sm text-muted-foreground">Job training & employment pathways</p>
            </div>
          </Card>
        </div>

        {/* Service Categories */}
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Zap className="h-6 w-6 text-primary" />
          Popular Services
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          {[
            { name: "Groceries", icon: "🛒", slug: "groceries" },
            { name: "Cleaning", icon: "🧹", slug: "cleaning" },
            { name: "Lawn Care", icon: "🌿", slug: "lawn-care" },
            { name: "Beauty", icon: "💄", slug: "beauty" },
            { name: "Pet Service", icon: "🐕", slug: "pet-service" },
            { name: "Delivery", icon: "📦", slug: "delivery" },
            { name: "Programming", icon: "💻", slug: "programming" },
          ].map((category) => (
            <Card
              key={category.slug}
              className="p-4 cursor-pointer hover:shadow-lg transition-shadow text-center hover:bg-muted/50"
              onClick={() => navigate(`/work/services?category=${category.slug}`)}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <p className="text-sm font-medium">{category.name}</p>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 text-center bg-gradient-to-br from-green-500/10 to-green-500/5">
            <p className="text-3xl font-bold text-green-500">500+</p>
            <p className="text-muted-foreground">Active Freelancers</p>
          </Card>
          <Card className="p-6 text-center bg-gradient-to-br from-blue-500/10 to-blue-500/5">
            <p className="text-3xl font-bold text-blue-500">200+</p>
            <p className="text-muted-foreground">Open Projects</p>
          </Card>
          <Card className="p-6 text-center bg-gradient-to-br from-amber-500/10 to-amber-500/5">
            <p className="text-3xl font-bold text-amber-500">95%</p>
            <p className="text-muted-foreground">Success Rate</p>
          </Card>
        </div>

        {/* CTA Section */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Globe className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Faith-Aligned Career Platform</h3>
              <p className="text-muted-foreground">
                Connect with values-aligned employers, clients, and service providers. 
                Whether you're looking for work or hiring talent, our community ensures 
                trustworthy, meaningful connections.
              </p>
            </div>
            <Button onClick={() => navigate("/work/services")}>
              <Search className="w-4 h-4 mr-2" /> Get Started
            </Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Work;
