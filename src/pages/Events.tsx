import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Mountain, Users, Dumbbell, Palette, Heart, 
  MapPin, Calendar, Clock, Plus, Search, Shield
} from "lucide-react";
import { format } from "date-fns";
import { useEvents } from "@/hooks/useEvents";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Mountain,
  Users,
  Dumbbell,
  Palette,
  Heart,
};

const Events = () => {
  const navigate = useNavigate();
  const {
    loading,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    filteredEvents,
    getAttendeeCount,
  } = useEvents();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Discover Local Events</h1>
          <p className="text-xl opacity-90">Find your next adventure in the community</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
          <Button onClick={() => navigate("/events/create")} className="bg-green-600 hover:bg-green-700">
            <Plus className="mr-2 h-4 w-4" />
            Create Event
          </Button>
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="grid grid-cols-6 w-full bg-white">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="adventure">Adventure</TabsTrigger>
            <TabsTrigger value="social">Social</TabsTrigger>
            <TabsTrigger value="fitness">Fitness</TabsTrigger>
            <TabsTrigger value="creative">Creative</TabsTrigger>
            <TabsTrigger value="volunteer">Volunteer</TabsTrigger>
          </TabsList>
        </Tabs>

        {loading ? (
          <div className="text-center py-12">Loading events...</div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No events found</p>
            <Button onClick={() => navigate("/events/create")} className="bg-green-600 hover:bg-green-700">
              Create the First Event
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => {
              const IconComponent = categoryIcons[event.activity_categories.icon] || Mountain;
              const attendeeCount = getAttendeeCount(event);
              
              return (
                <Card
                  key={event.id}
                  className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer bg-white"
                  onClick={() => navigate(`/events/${event.id}`)}
                >
                  <div 
                    className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center"
                    style={{ 
                      background: event.image_url 
                        ? `url(${event.image_url}) center/cover`
                        : `linear-gradient(to bottom right, ${event.activity_categories.color}dd, ${event.activity_categories.color}99)`
                    }}
                  >
                    {!event.image_url && (
                      <IconComponent className="w-16 h-16 text-white" />
                    )}
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <Badge style={{ backgroundColor: event.activity_categories.color }}>
                        {event.activity_categories.name}
                      </Badge>
                      {event.require_id_verification && (
                        <Shield className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    
                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{event.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {event.description}
                    </p>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {format(new Date(event.event_date), "MMM d, yyyy")}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {format(new Date(event.event_date), "h:mm a")} ({event.duration_minutes} min)
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {event.location_name}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        {attendeeCount} going
                        {event.max_participants && ` / ${event.max_participants} max`}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
