import { useParams } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useGroupDetail } from "@/hooks/useGroupDetail";
import { Users, Settings, Heart, MessageCircle, Pin, Image as ImageIcon, Crown, Shield, User as UserIcon, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function GroupDetail() {
  const { groupId } = useParams();
  const {
    group,
    posts,
    members,
    userMembership,
    loading,
    newPost,
    setNewPost,
    selectedImages,
    setSelectedImages,
    posting,
    handleCreatePost,
    handleUpdateMemberRole,
    handleRemoveMember,
    handleImageSelect,
    canPost,
    isAdmin,
  } = useGroupDetail(groupId);

  if (loading) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Loading group...</p>
        </div>
      </PageLayout>
    );
  }

  if (!group) {
    return (
      <PageLayout>
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Group not found</p>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        {/* Group Banner */}
        <div 
          className="h-48 bg-gradient-to-r from-primary/20 to-primary/10"
          style={group.banner_url ? { backgroundImage: `url(${group.banner_url})`, backgroundSize: 'cover' } : {}}
        />

        <div className="container mx-auto px-4">
          {/* Group Header */}
          <div className="relative -mt-16 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <Avatar className="h-24 w-24 border-4 border-background">
                    <AvatarImage src={group.avatar_url} />
                    <AvatarFallback className="text-2xl">
                      {group.name[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h1 className="text-3xl font-bold">{group.name}</h1>
                        <p className="text-muted-foreground mt-2">{group.description}</p>
                        
                        <div className="flex gap-6 mt-4">
                          <div>
                            <span className="font-bold">{group.member_count}</span>
                            <span className="text-muted-foreground ml-1">Members</span>
                          </div>
                          <div>
                            <span className="font-bold">{group.post_count}</span>
                            <span className="text-muted-foreground ml-1">Posts</span>
                          </div>
                          <Badge variant="secondary">
                            {group.visibility}
                          </Badge>
                        </div>

                        {userMembership && (
                          <Badge className="mt-2">
                            Your role: {userMembership.role}
                          </Badge>
                        )}
                      </div>

                      {isAdmin && (
                        <Button variant="outline">
                          <Settings className="h-4 w-4 mr-2" />
                          Group Settings
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Create Post */}
              {canPost && (
                <Card>
                  <CardHeader>
                    <CardTitle>Create Post</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Input
                        placeholder="Post title (optional)"
                        value={newPost.title}
                        onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                      />
                    </div>
                    <Textarea
                      placeholder="What's on your mind?"
                      value={newPost.content}
                      onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                      rows={4}
                    />
                    
                    {selectedImages.length > 0 && (
                      <div className="grid grid-cols-2 gap-2">
                        {selectedImages.map((img, idx) => (
                          <div key={idx} className="relative">
                            <img 
                              src={URL.createObjectURL(img)} 
                              alt="Preview" 
                              className="rounded-lg w-full h-32 object-cover"
                            />
                            <Button
                              size="sm"
                              variant="destructive"
                              className="absolute top-2 right-2"
                              onClick={() => setSelectedImages(prev => prev.filter((_, i) => i !== idx))}
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <div>
                      <Input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        id="group-post-images"
                        onChange={handleImageSelect}
                      />
                      <Button variant="outline" size="sm" asChild>
                        <label htmlFor="group-post-images" className="cursor-pointer">
                          <ImageIcon className="h-4 w-4 mr-2" />
                          Add Photos
                        </label>
                      </Button>
                    </div>
                    <Button onClick={handleCreatePost} disabled={posting}>
                      {posting ? "Posting..." : "Post"}
                    </Button>
                  </CardFooter>
                </Card>
              )}

              {/* Posts Feed */}
              <div className="space-y-6">
                {posts.length === 0 ? (
                  <Card>
                    <CardContent className="text-center py-12">
                      <p className="text-muted-foreground">No posts yet. Be the first to post!</p>
                    </CardContent>
                  </Card>
                ) : (
                  posts.map((post) => (
                    <Card key={post.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={post.profile?.avatar_url} />
                              <AvatarFallback>
                                {post.profile?.email?.[0]?.toUpperCase() || 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{post.profile?.email || 'Unknown'}</p>
                              <p className="text-sm text-muted-foreground">
                                {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                                {post.is_pinned && (
                                  <Badge variant="secondary" className="ml-2">
                                    <Pin className="h-3 w-3 mr-1" /> Pinned
                                  </Badge>
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {post.title && <h3 className="text-xl font-semibold">{post.title}</h3>}
                        <p className="whitespace-pre-wrap">{post.content}</p>
                        
                        {post.media_urls && post.media_urls.length > 0 && (
                          <div className={`grid gap-2 ${post.media_urls.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                            {post.media_urls.map((url: string, idx: number) => (
                              <img 
                                key={idx}
                                src={url} 
                                alt="Post media" 
                                className="rounded-lg w-full object-cover"
                              />
                            ))}
                          </div>
                        )}
                      </CardContent>
                      <CardFooter className="flex justify-between border-t pt-4">
                        <Button variant="ghost" size="sm">
                          <Heart className="h-4 w-4 mr-2" />
                          {post.like_count}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          {post.comment_count}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Members Card */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Members ({members.length})
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {members.map((member) => (
                      <div key={member.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={member.profile?.avatar_url} />
                            <AvatarFallback>
                              {member.profile?.email?.[0]?.toUpperCase() || 'U'}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{member.profile?.email || 'Unknown'}</p>
                            <div className="flex items-center gap-1">
                              {member.role === 'owner' && <Crown className="h-3 w-3 text-yellow-500" />}
                              {member.role === 'admin' && <Shield className="h-3 w-3 text-blue-500" />}
                              {member.role === 'moderator' && <Shield className="h-3 w-3 text-green-500" />}
                              {member.role === 'member' && <UserIcon className="h-3 w-3 text-muted-foreground" />}
                              <span className="text-xs text-muted-foreground capitalize">{member.role}</span>
                            </div>
                          </div>
                        </div>
                        
                        {isAdmin && member.role !== 'owner' && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">⋮</Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-background">
                              <DropdownMenuItem onClick={() => handleUpdateMemberRole(member.id, 'admin')}>
                                Make Admin
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleUpdateMemberRole(member.id, 'moderator')}>
                                Make Moderator
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleUpdateMemberRole(member.id, 'member')}>
                                Make Member
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={() => handleRemoveMember(member.id)}
                                className="text-destructive"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
