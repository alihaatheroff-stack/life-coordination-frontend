import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Mountain, Users, Dumbbell, Palette, Heart, MapPin, Calendar, Shield } from "lucide-react";

const GatherLocal = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/90 to-blue-600/90" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold mb-6">GatherLocal</h1>
          <p className="text-2xl mb-4">Connect Through Real-World Adventures</p>
          <p className="text-xl mb-8 opacity-90">
            Discover local activities, meet verified people, and experience the outdoors together
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100"
              onClick={() => navigate("/events")}
            >
              Explore Events
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate("/events/create")}
            >
              Create Activity
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">What You Can Do</h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            From mountain trails to coffee shops, find your next adventure
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Adventure */}
            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Mountain className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Adventure</h3>
              <p className="text-muted-foreground mb-4">
                Hiking, kayaking, camping, and outdoor exploration with local enthusiasts
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• Trail recommendations</li>
                <li>• Group hikes & climbs</li>
                <li>• Water activities</li>
              </ul>
            </div>

            {/* Social */}
            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Social</h3>
              <p className="text-muted-foreground mb-4">
                Coffee meetups, dinners, board game nights, and casual gatherings
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• Local hangouts</li>
                <li>• Book clubs</li>
                <li>• Game nights</li>
              </ul>
            </div>

            {/* Fitness */}
            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <Dumbbell className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Fitness</h3>
              <p className="text-muted-foreground mb-4">
                Running clubs, yoga sessions, pickup sports, and group workouts
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• Running groups</li>
                <li>• Yoga & meditation</li>
                <li>• Team sports</li>
              </ul>
            </div>

            {/* Creative */}
            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Palette className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Creative</h3>
              <p className="text-muted-foreground mb-4">
                Photography walks, art sessions, and creative workshops
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• Photo expeditions</li>
                <li>• Art meetups</li>
                <li>• Craft workshops</li>
              </ul>
            </div>

            {/* Volunteer */}
            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Volunteer</h3>
              <p className="text-muted-foreground mb-4">
                Park clean-ups, community projects, and environmental initiatives
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• Trail maintenance</li>
                <li>• Beach clean-ups</li>
                <li>• Community gardens</li>
              </ul>
            </div>

            {/* All Categories */}
            <div className="bg-gradient-to-br from-green-600 to-blue-600 rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">& Much More</h3>
              <p className="mb-4 opacity-90">
                Whatever brings people together outdoors and in the community
              </p>
              <Button 
                className="w-full bg-white text-green-600 hover:bg-gray-100"
                onClick={() => navigate("/events")}
              >
                Browse All Events
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">Built on Trust</h2>
          <p className="text-xl text-muted-foreground mb-8">
            GatherLocal is powered by verified identity and community ratings
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h3 className="font-bold text-lg mb-2">ID Verification</h3>
              <p className="text-muted-foreground">
                Event creators can require verified users only, ensuring safe meetups
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Rating System</h3>
              <p className="text-muted-foreground">
                Rate events and organizers to build a trusted community
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Secure Messaging</h3>
              <p className="text-muted-foreground">
                Coordinate details with encrypted group chats
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <MapPin className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">Your Local Adventure Awaits</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands discovering the best of their local area
          </p>
          <Button 
            size="lg" 
            className="bg-white text-green-600 hover:bg-gray-100"
            onClick={() => navigate("/events")}
          >
            Get Started Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default GatherLocal;
