import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, MapPin, Calendar, Users, Mountain, Dumbbell, 
  TreePine, Tent, Bike, Waves, Camera, Music, Heart, 
  Compass, Sun, Star, Plus
} from "lucide-react";

const Outdoors = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden mb-8 h-[320px]">
          <img 
            src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&h=400&fit=crop" 
            alt="Outdoor Adventures"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
            <Badge className="w-fit mb-4 bg-green-500/20 text-green-400 border-green-500/30">
              <Compass className="w-3 h-3 mr-1" /> Adventure Awaits
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Outdoors</h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-6">
              Connect with believers through outdoor adventures. From hiking to camping, 
              discover events that bring faith and nature together.
            </p>
            <div className="flex gap-3">
              <Button size="lg" onClick={() => navigate("/events")}>
                <Calendar className="w-4 h-4 mr-2" /> Browse Events
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/create-event")}>
                <Plus className="w-4 h-4 mr-2" /> Create Event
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
                placeholder="Search events..."
                className="pl-10 h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Your location" className="pl-10 h-12" />
            </div>
            <Button size="lg" className="h-12 px-8">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </Card>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Hiking - Large Featured */}
          <Card 
            className="lg:col-span-2 lg:row-span-2 group cursor-pointer overflow-hidden relative"
            onClick={() => navigate("/events?category=hiking")}
          >
            <img 
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=500&fit=crop" 
              alt="Hiking"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="relative h-full min-h-[400px] p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-green-500/20 rounded-lg backdrop-blur-sm">
                  <Mountain className="h-6 w-6 text-green-400" />
                </div>
                <Badge variant="secondary" className="bg-green-500/20 text-green-400">Most Popular</Badge>
              </div>
              <h2 className="text-2xl font-bold mb-2">Hiking Adventures</h2>
              <p className="text-muted-foreground mb-4">
                Explore trails with fellow believers. Morning hikes, sunset treks, and mountain expeditions.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><Users className="w-3 h-3 mr-1" /> 342 Members</Badge>
                <Badge variant="outline"><Calendar className="w-3 h-3 mr-1" /> 12 Events</Badge>
              </div>
            </div>
          </Card>

          {/* Camping */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events?category=camping")}
          >
            <img 
              src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=300&fit=crop" 
              alt="Camping"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-amber-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Tent className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold">Camping</h3>
              <p className="text-sm text-muted-foreground">Weekend retreats & overnight trips</p>
            </div>
          </Card>

          {/* Cycling */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events?category=cycling")}
          >
            <img 
              src="https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=400&h=300&fit=crop" 
              alt="Cycling"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Bike className="h-5 w-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold">Cycling</h3>
              <p className="text-sm text-muted-foreground">Group rides & bike tours</p>
            </div>
          </Card>

          {/* Water Sports */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events?category=water-sports")}
          >
            <img 
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop" 
              alt="Water Sports"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-cyan-500/20 text-cyan-400 border-cyan-500/30">Refreshing</Badge>
              <div className="p-2 bg-cyan-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Waves className="h-5 w-5 text-cyan-400" />
              </div>
              <h3 className="text-lg font-bold">Water Sports</h3>
              <p className="text-sm text-muted-foreground">Kayaking, swimming & more</p>
            </div>
          </Card>

          {/* Fitness */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events?category=fitness")}
          >
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop" 
              alt="Fitness"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-orange-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Dumbbell className="h-5 w-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-bold">Outdoor Fitness</h3>
              <p className="text-sm text-muted-foreground">Boot camps & group workouts</p>
            </div>
          </Card>
        </div>

        {/* Secondary Grid */}
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Star className="h-6 w-6 text-primary" />
          More Activities
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Photography */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events?category=photography")}
          >
            <img 
              src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop" 
              alt="Photography"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Camera className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold">Photography</h3>
              <p className="text-sm text-muted-foreground">Nature photography walks</p>
            </div>
          </Card>

          {/* Nature Walks */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events?category=nature")}
          >
            <img 
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop" 
              alt="Nature Walks"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-emerald-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <TreePine className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold">Nature Walks</h3>
              <p className="text-sm text-muted-foreground">Peaceful walks in creation</p>
            </div>
          </Card>

          {/* Social Events */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events?category=social")}
          >
            <img 
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=300&fit=crop" 
              alt="Social Events"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-pink-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Music className="h-5 w-5 text-pink-400" />
              </div>
              <h3 className="text-lg font-bold">Social Events</h3>
              <p className="text-sm text-muted-foreground">Gatherings & fellowships</p>
            </div>
          </Card>

          {/* Family Adventures */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/events?category=family")}
          >
            <img 
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop" 
              alt="Family Adventures"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-red-500/20 text-red-400 border-red-500/30">Family Friendly</Badge>
              <div className="p-2 bg-red-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Heart className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="text-lg font-bold">Family Adventures</h3>
              <p className="text-sm text-muted-foreground">Activities for all ages</p>
            </div>
          </Card>
        </div>

        {/* CTA Section */}
        <Card className="p-6 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-amber-500/10 border-primary/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Sun className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-1">Start Your Adventure Today</h3>
              <p className="text-muted-foreground">
                Join thousands of believers discovering outdoor activities and building lasting friendships.
              </p>
            </div>
            <Button size="lg" onClick={() => navigate("/groups")}>
              <Users className="w-4 h-4 mr-2" /> Join Groups
            </Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Outdoors;
