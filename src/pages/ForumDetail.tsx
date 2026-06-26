import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, MessageSquare, ArrowLeft, Send, Pin, UserCircle } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { formatDistanceToNow } from "date-fns";
import { useForumDetail } from "@/hooks/useForumDetail";
import type { ForumPost } from "@/services/forumsApi";

export default function ForumDetail() {
  const { forumId } = useParams();
  const navigate = useNavigate();
  const {
    forum,
    posts,
    loading,
    newPost,
    setNewPost,
    isAnonymous,
    setIsAnonymous,
    replyingTo,
    setReplyingTo,
    replyContent,
    setReplyContent,
    handleCreatePost,
    handleCreateReply,
    handleToggleLike,
  } = useForumDetail(forumId);

  const renderPost = (post: ForumPost, isReply = false) => (
    <div key={post.id} className={isReply ? "ml-12 mt-4" : ""}>
      <Card className="p-4">
        <div className="flex gap-4">
          <Avatar>
            <AvatarFallback>
              {post.is_anonymous ? (
                <UserCircle className="w-6 h-6" />
              ) : (
                post.profile?.email?.[0]?.toUpperCase() || "U"
              )}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold">
                {post.is_anonymous ? "Anonymous (Unanimous™)" : (post.profile?.email || "User")}
              </span>
              {post.is_pinned && <Pin className="w-4 h-4 text-primary" />}
              <span className="text-sm text-muted-foreground">
                {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
              </span>
            </div>
            <p className="whitespace-pre-wrap">{post.content}</p>
            <div className="flex gap-4 items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleToggleLike(post.id)}
                className={post.has_liked ? "text-red-500" : ""}
              >
                <Heart className={`w-4 h-4 mr-1 ${post.has_liked ? "fill-current" : ""}`} />
                {post.like_count}
              </Button>
              {!isReply && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setReplyingTo(post.id)}
                >
                  <MessageSquare className="w-4 h-4 mr-1" />
                  {post.reply_count}
                </Button>
              )}
            </div>
            {replyingTo === post.id && (
              <div className="mt-4 space-y-2">
                <Textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="Write a reply..."
                  rows={3}
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Switch checked={isAnonymous} onCheckedChange={setIsAnonymous} />
                    <Label>Post anonymously</Label>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setReplyingTo(null)}>
                      Cancel
                    </Button>
                    <Button onClick={() => handleCreateReply(post.id)}>
                      <Send className="w-4 h-4 mr-2" />
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
      {post.replies && post.replies.length > 0 && (
        <div className="space-y-4 mt-4">
          {post.replies.map(reply => renderPost(reply, true))}
        </div>
      )}
    </div>
  );

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 space-y-6">
        <Button variant="ghost" onClick={() => navigate("/forums")}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Forums
        </Button>

        {forum && (
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">{forum.name}</h1>
            <p className="text-muted-foreground">{forum.description}</p>
            <div className="flex gap-4">
              <Badge>{forum.category}</Badge>
              <span className="text-sm text-muted-foreground">{forum.member_count} members</span>
              <span className="text-sm text-muted-foreground">{forum.post_count} posts</span>
            </div>
          </div>
        )}

        <Card className="p-6">
          <div className="space-y-4">
            <Textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Start a discussion..."
              rows={4}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Switch checked={isAnonymous} onCheckedChange={setIsAnonymous} />
                <Label>Post anonymously (Unanimous™)</Label>
              </div>
              <Button onClick={handleCreatePost}>
                <Send className="w-4 h-4 mr-2" />
                Post
              </Button>
            </div>
          </div>
        </Card>

        {loading ? (
          <div className="text-center py-12">Loading posts...</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No posts yet. Be the first to start a discussion!
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map(post => renderPost(post))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
