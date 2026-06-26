import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, MessageCircle, Share2, Send, Image as ImageIcon, Globe, Users as UsersIcon, Lock, MoreHorizontal } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useSocial } from "@/hooks/useSocial";

export default function Social() {
  const {
    posts,
    loading,
    newPostContent,
    setNewPostContent,
    newPostVisibility,
    setNewPostVisibility,
    posting,
    selectedImages,
    commentDialogOpen,
    setCommentDialogOpen,
    comments,
    newComment,
    setNewComment,
    handleCreatePost,
    handleToggleLike,
    handleOpenComments,
    handleAddComment,
    handleImageSelect,
    removeSelectedImage,
  } = useSocial();

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Social Feed</h1>
            <p className="text-muted-foreground">
              Connect with your community
            </p>
          </div>

          {/* Create Post */}
          <Card className="mb-8">
            <CardHeader>
              <h2 className="text-lg font-semibold">Create a Post</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="What's on your mind?"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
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
                        onClick={() => removeSelectedImage(idx)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Label htmlFor="visibility" className="text-sm">Visibility</Label>
                  <div className="flex gap-2 mt-2">
                    <Button
                      variant={newPostVisibility === 'public' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setNewPostVisibility('public')}
                    >
                      <Globe className="h-4 w-4 mr-2" />
                      Public
                    </Button>
                    <Button
                      variant={newPostVisibility === 'connections' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setNewPostVisibility('connections')}
                    >
                      <UsersIcon className="h-4 w-4 mr-2" />
                      Connections
                    </Button>
                    <Button
                      variant={newPostVisibility === 'private' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setNewPostVisibility('private')}
                    >
                      <Lock className="h-4 w-4 mr-2" />
                      Private
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  id="post-images"
                  onChange={handleImageSelect}
                />
                <Button variant="outline" size="sm" asChild>
                  <label htmlFor="post-images" className="cursor-pointer">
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

          {/* Posts Feed */}
          <div className="space-y-6">
            {loading ? (
              <div className="text-center py-12 text-muted-foreground">
                Loading posts...
              </div>
            ) : posts.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
                </CardContent>
              </Card>
            ) : (
              posts.map((post) => (
                <Card key={post.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={post.profiles.avatar_url} />
                          <AvatarFallback>
                            {(post.profiles.full_name || post.profiles.email)?.[0]?.toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">
                            {post.profiles.full_name || post.profiles.email}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                            {post.visibility !== 'public' && (
                              <Badge variant="secondary" className="ml-2">
                                {post.visibility === 'connections' ? (
                                  <><UsersIcon className="h-3 w-3 mr-1" /> Connections</>
                                ) : (
                                  <><Lock className="h-3 w-3 mr-1" /> Private</>
                                )}
                              </Badge>
                            )}
                          </p>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>Report</DropdownMenuItem>
                          <DropdownMenuItem>Hide</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="whitespace-pre-wrap">{post.content}</p>
                    
                    {post.media_urls && post.media_urls.length > 0 && (
                      <div className={`grid gap-2 ${post.media_urls.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                        {post.media_urls.map((url, idx) => (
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
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleLike(post.id, post.user_has_liked || false)}
                      className={post.user_has_liked ? 'text-red-500' : ''}
                    >
                      <Heart className={`h-4 w-4 mr-2 ${post.user_has_liked ? 'fill-current' : ''}`} />
                      {post.like_count}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleOpenComments(post.id)}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      {post.comment_count}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      {post.share_count}
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Comments Dialog */}
        <Dialog open={commentDialogOpen} onOpenChange={setCommentDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Comments</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={comment.profiles.avatar_url} />
                    <AvatarFallback>
                      {(comment.profiles.full_name || comment.profiles.email)?.[0]?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="bg-muted rounded-lg p-3">
                      <p className="font-semibold text-sm">
                        {comment.profiles.full_name || comment.profiles.email}
                      </p>
                      <p className="text-sm mt-1">{comment.content}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              ))}
              
              {comments.length === 0 && (
                <p className="text-center text-muted-foreground py-8">
                  No comments yet. Be the first to comment!
                </p>
              )}
            </div>
            <DialogFooter className="flex gap-2">
              <Textarea
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
                className="flex-1"
              />
              <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </PageLayout>
  );
}
