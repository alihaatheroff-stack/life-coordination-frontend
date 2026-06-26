import { useNavigate } from "react-router-dom";
import { useLiveStreams } from "@/hooks/useLiveStreams";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Radio, Search, Users, Plus } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { formatDistanceToNow } from "date-fns";

export default function LiveStreams() {
  const navigate = useNavigate();
  const {
    streams: filteredStreams,
    loading,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
  } = useLiveStreams();

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Live Streams</h1>
          <Button onClick={() => navigate("/streams/create")}>
            <Plus className="w-4 h-4 mr-2" />
            Start Stream
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="live">
              <Radio className="w-4 h-4 mr-2" />
              Live Now
            </TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="all">All Streams</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search streams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">Loading streams...</div>
        ) : filteredStreams.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            {activeTab === "live" 
              ? "No live streams right now. Check back soon!"
              : "No streams found"}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredStreams.map(stream => (
              <Card
                key={stream.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate(`/streams/${stream.id}`)}
              >
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20">
                  {stream.thumbnail_url ? (
                    <img
                      src={stream.thumbnail_url}
                      alt={stream.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Radio className="w-16 h-16 text-muted-foreground" />
                    </div>
                  )}
                  {stream.status === "live" && (
                    <Badge className="absolute top-2 left-2 bg-red-500">
                      <Radio className="w-3 h-3 mr-1 animate-pulse" />
                      LIVE
                    </Badge>
                  )}
                  {stream.viewer_count > 0 && (
                    <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-sm flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {stream.viewer_count}
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-semibold line-clamp-2">{stream.title}</h3>
                  {stream.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {stream.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{stream.profile?.email || "Anonymous"}</span>
                    {stream.started_at && (
                      <span>
                        {formatDistanceToNow(new Date(stream.started_at), { addSuffix: true })}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
