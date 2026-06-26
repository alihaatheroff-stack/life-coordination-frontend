import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useVideoRooms } from "@/hooks/useVideoRooms";
import { Video, Users, Lock, Globe, Search, Plus, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function VideoRooms() {
  const {
    searchQuery,
    setSearchQuery,
    rooms: filteredRooms,
    loading,
    showCreateDialog,
    setShowCreateDialog,
    creating,
    newRoomName,
    setNewRoomName,
    newRoomPassword,
    setNewRoomPassword,
    isPrivate,
    setIsPrivate,
    maxParticipants,
    setMaxParticipants,
    createRoom,
    joinRoom,
  } = useVideoRooms();

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">A-Z Video Rooms</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join faith-based video rooms for Bible study, prayer, and fellowship
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Search and Create */}
          <div className="flex gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search video rooms..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button onClick={() => setShowCreateDialog(true)} className="gap-2">
              <Plus className="h-5 w-5" />
              Create Room
            </Button>
          </div>

          {/* Rooms Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredRooms.length === 0 ? (
            <Card className="p-12 text-center">
              <Video className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No Active Rooms</h3>
              <p className="text-muted-foreground mb-6">
                Be the first to create a video room and invite others to join!
              </p>
              <Button onClick={() => setShowCreateDialog(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create Room
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room) => (
                <Card key={room.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Video className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                      {room.password ? (
                        <Badge variant="secondary" className="gap-1">
                          <Lock className="h-3 w-3" />
                          Private
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="gap-1">
                          <Globe className="h-3 w-3" />
                          Public
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{room.name}</h3>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{room.participants?.length || 0} / {room.max_participants}</span>
                    </div>
                    <Badge 
                      variant="outline" 
                      className="bg-green-500/10 text-green-600 border-green-500/30"
                    >
                      Live
                    </Badge>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    onClick={() => joinRoom(room.id)}
                    disabled={(room.participants?.length || 0) >= room.max_participants}
                  >
                    {(room.participants?.length || 0) >= room.max_participants ? 'Room Full' : 'Join Room'}
                  </Button>
                </Card>
              ))}
            </div>
          )}

          {/* Info Card */}
          <Card className="mt-12 p-6 bg-primary/5 border-primary/20">
            <h3 className="text-xl font-bold mb-2">✝️ Faith-Centered Video Rooms</h3>
            <p className="text-muted-foreground">
              All video rooms are designed for faith-based discussions, Bible study, prayer circles, 
              and fellowship. Connect with believers in guided, purposeful conversations that honor 
              God and build community.
            </p>
          </Card>
        </div>
      </div>

      {/* Create Room Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Video className="h-5 w-5" />
              Create Video Room
            </DialogTitle>
            <DialogDescription>
              Create a new video room for fellowship and discussion
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Room Name</Label>
              <Input
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                placeholder="e.g., Bible Study Group"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Private Room</Label>
                <p className="text-sm text-muted-foreground">Require password to join</p>
              </div>
              <Switch checked={isPrivate} onCheckedChange={setIsPrivate} />
            </div>
            
            {isPrivate && (
              <div>
                <Label>Room Password</Label>
                <Input
                  type="password"
                  value={newRoomPassword}
                  onChange={(e) => setNewRoomPassword(e.target.value)}
                  placeholder="Enter room password"
                />
              </div>
            )}
            
            <div>
              <Label>Max Participants</Label>
              <Input
                type="number"
                min={2}
                max={50}
                value={maxParticipants}
                onChange={(e) => setMaxParticipants(parseInt(e.target.value) || 10)}
              />
            </div>
            
            <Button onClick={createRoom} className="w-full" disabled={creating}>
              {creating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Room
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
