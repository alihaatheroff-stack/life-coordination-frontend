import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGroups } from "@/hooks/useGroups";
import { Users, Lock, Globe, Plus, Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Groups() {
  const navigate = useNavigate();
  const {
    filteredGroups,
    loading,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    letterFilter,
    setLetterFilter,
    visibilityFilter,
    setVisibilityFilter,
    createDialogOpen,
    setCreateDialogOpen,
    newGroup,
    setNewGroup,
    alphabet,
    handleCreateGroup,
    handleJoinGroup,
    handleLeaveGroup,
  } = useGroups();

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Groups & Communities</h1>
              <p className="text-muted-foreground">
                Discover and join communities that share your interests
              </p>
            </div>
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Group
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Group</DialogTitle>
                  <DialogDescription>
                    Start a community around your interests
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Group Name</Label>
                    <Input
                      id="name"
                      value={newGroup.name}
                      onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                      placeholder="Enter group name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newGroup.description}
                      onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                      placeholder="What is this group about?"
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label htmlFor="visibility">Privacy</Label>
                    <Select
                      value={newGroup.visibility}
                      onValueChange={(value) => setNewGroup({ ...newGroup, visibility: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">
                          <div className="flex items-center gap-2">
                            <Globe className="h-4 w-4" />
                            Public - Anyone can join
                          </div>
                        </SelectItem>
                        <SelectItem value="private">
                          <div className="flex items-center gap-2">
                            <Lock className="h-4 w-4" />
                            Private - Approval required
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleCreateGroup}>Create Group</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search groups..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Alphabet Filter */}
                <div>
                  <Label className="mb-2 block">Filter by first letter</Label>
                  <div className="flex flex-wrap gap-1">
                    <Button
                      variant={letterFilter === "" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setLetterFilter("")}
                    >
                      All
                    </Button>
                    {alphabet.map(letter => (
                      <Button
                        key={letter}
                        variant={letterFilter === letter ? "default" : "outline"}
                        size="sm"
                        onClick={() => setLetterFilter(letter)}
                        className="w-8 h-8 p-0"
                      >
                        {letter}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Sort */}
                  <div>
                    <Label htmlFor="sort">Sort by</Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger id="sort">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        <SelectItem value="latest">Latest Created</SelectItem>
                        <SelectItem value="oldest">Oldest First</SelectItem>
                        <SelectItem value="joined">Recently Joined</SelectItem>
                        <SelectItem value="members">Most Members</SelectItem>
                        <SelectItem value="name">Alphabetical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Visibility Filter */}
                  <div>
                    <Label htmlFor="visibility">Privacy</Label>
                    <Select value={visibilityFilter} onValueChange={setVisibilityFilter}>
                      <SelectTrigger id="visibility">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background">
                        <SelectItem value="all">All Groups</SelectItem>
                        <SelectItem value="public">Public Only</SelectItem>
                        <SelectItem value="private">Private Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Results Count */}
                  <div className="flex items-end">
                    <Badge variant="secondary" className="h-10 px-4 flex items-center">
                      {filteredGroups.length} groups found
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Groups Grid */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="all">All Groups</TabsTrigger>
              <TabsTrigger value="my-groups">My Groups</TabsTrigger>
              <TabsTrigger value="suggested">Suggested</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              {loading ? (
                <div className="text-center py-12 text-muted-foreground">
                  Loading groups...
                </div>
              ) : filteredGroups.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <p className="text-muted-foreground">No groups found matching your filters</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredGroups.map((group) => (
                    <Card 
                      key={group.id} 
                      className="hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => navigate(`/groups/${group.id}`)}
                    >
                      <CardHeader>
                        <div className="flex items-start gap-4">
                          <Avatar className="h-16 w-16">
                            <AvatarImage src={group.avatar_url} />
                            <AvatarFallback className="text-xl">
                              {group.name[0].toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <CardTitle className="truncate">{group.name}</CardTitle>
                            <CardDescription className="line-clamp-2">
                              {group.description || "No description"}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {group.member_count} members
                          </div>
                          <Badge variant="secondary">
                            {group.visibility === 'public' ? (
                              <><Globe className="h-3 w-3 mr-1" /> Public</>
                            ) : (
                              <><Lock className="h-3 w-3 mr-1" /> Private</>
                            )}
                          </Badge>
                        </div>
                        {group.is_member && (
                          <Badge className="mt-2">
                            Member • {group.user_role}
                          </Badge>
                        )}
                      </CardContent>
                      <CardFooter>
                        {group.is_member ? (
                          <Button
                            variant="outline"
                            className="w-full"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLeaveGroup(group.id);
                            }}
                          >
                            Leave Group
                          </Button>
                        ) : (
                          <Button
                            className="w-full"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleJoinGroup(group.id);
                            }}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Join Group
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="my-groups">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredGroups.filter(g => g.is_member).map((group) => (
                  <Card 
                    key={group.id}
                    className="hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => navigate(`/groups/${group.id}`)}
                  >
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={group.avatar_url} />
                          <AvatarFallback className="text-xl">
                            {group.name[0].toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="truncate">{group.name}</CardTitle>
                          <CardDescription className="line-clamp-2">
                            {group.description || "No description"}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Badge>
                        {group.user_role}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
                {filteredGroups.filter(g => g.is_member).length === 0 && (
                  <Card className="col-span-3">
                    <CardContent className="text-center py-12">
                      <p className="text-muted-foreground">You haven't joined any groups yet</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="suggested">
              <Card>
                <CardContent className="text-center py-12">
                  <p className="text-muted-foreground">Suggested groups feature coming soon</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </PageLayout>
  );
}
