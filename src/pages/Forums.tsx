import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Users, MessageSquare, Lock } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { FORUM_ALPHABET, FORUM_CATEGORIES, useForums } from "@/hooks/useForums";

export default function Forums() {
  const navigate = useNavigate();
  const {
    forums,
    loading,
    searchQuery,
    setSearchQuery,
    selectedLetter,
    setSelectedLetter,
    sortBy,
    setSortBy,
    categoryFilter,
    setCategoryFilter,
    showCreateDialog,
    setShowCreateDialog,
    activeTab,
    setActiveTab,
    newForum,
    setNewForum,
    handleCreateForum,
    handleJoinForum,
  } = useForums();

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Forums</h1>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Forum
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Forum</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Forum Name</Label>
                  <Input
                    value={newForum.name}
                    onChange={(e) => setNewForum({ ...newForum, name: e.target.value })}
                    placeholder="Enter forum name"
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={newForum.description}
                    onChange={(e) => setNewForum({ ...newForum, description: e.target.value })}
                    placeholder="Describe this forum"
                  />
                </div>
                <div>
                  <Label>Category</Label>
                  <Select value={newForum.category} onValueChange={(value) => setNewForum({ ...newForum, category: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FORUM_CATEGORIES.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={newForum.is_private}
                    onCheckedChange={(checked) => setNewForum({ ...newForum, is_private: checked })}
                  />
                  <Label>Private Forum</Label>
                </div>
                <Button onClick={handleCreateForum} className="w-full">Create Forum</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All Forums</TabsTrigger>
            <TabsTrigger value="my">My Forums</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-4">
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search forums..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Latest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
                <SelectItem value="members">Most Members</SelectItem>
                <SelectItem value="posts">Most Posts</SelectItem>
                <SelectItem value="name">Name</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter || "all"} onValueChange={(v) => setCategoryFilter(v === "all" ? null : v)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {FORUM_CATEGORIES.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedLetter === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedLetter(null)}
            >
              All
            </Button>
            {FORUM_ALPHABET.map(letter => (
              <Button
                key={letter}
                variant={selectedLetter === letter ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedLetter(letter)}
              >
                {letter}
              </Button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading forums...</div>
        ) : forums.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">No forums found</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {forums.map(forum => (
              <Card 
                key={forum.id} 
                className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate(`/forums/${forum.id}`)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="text-3xl w-12 h-12 flex items-center justify-center rounded-lg"
                      style={{ backgroundColor: forum.color + "20" }}
                    >
                      {forum.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold flex items-center gap-2">
                        {forum.name}
                        {forum.is_private && <Lock className="w-4 h-4" />}
                      </h3>
                      <Badge variant="secondary">{forum.category}</Badge>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {forum.description}
                </p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {forum.member_count}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      {forum.post_count}
                    </div>
                  </div>
                  {!forum.is_member && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleJoinForum(forum.id);
                      }}
                    >
                      Join
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
