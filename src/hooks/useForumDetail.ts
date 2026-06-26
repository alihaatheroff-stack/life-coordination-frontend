import { useCallback, useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Forum,
  type ForumPost,
  createForumPost,
  fetchForum,
  fetchForumPosts,
  toggleForumPostLike,
} from "@/services/forumsApi";

export function useForumDetail(forumId: string | undefined) {
  const [forum, setForum] = useState<Forum | null>(null);
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");

  const loadForum = useCallback(async () => {
    if (!forumId) return;

    try {
      const data = await fetchForum(forumId);
      setForum(data);
    } catch (error) {
      console.error("Error loading forum:", error);
      toast({ title: "Failed to load forum", variant: "destructive" });
    }
  }, [forumId]);

  const loadPosts = useCallback(async () => {
    if (!forumId) return;

    try {
      setLoading(true);
      const userId = await getCurrentUserId();
      const data = await fetchForumPosts(forumId, userId);
      setPosts(data);
    } catch (error) {
      console.error("Error loading posts:", error);
      toast({ title: "Failed to load posts", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [forumId]);

  useEffect(() => {
    void loadForum();
    void loadPosts();
  }, [loadForum, loadPosts]);

  const handleCreatePost = useCallback(async () => {
    if (!forumId) return;

    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      await createForumPost(userId, forumId, newPost, isAnonymous);

      setNewPost("");
      setIsAnonymous(false);
      void loadPosts();
      toast({ title: "Post created successfully" });
    } catch (error) {
      console.error("Error creating post:", error);
      toast({ title: "Failed to create post", variant: "destructive" });
    }
  }, [forumId, newPost, isAnonymous, loadPosts]);

  const handleCreateReply = useCallback(
    async (parentId: string) => {
      if (!forumId) return;

      try {
        const userId = await getCurrentUserId();
        if (!userId) throw new Error("Not authenticated");

        await createForumPost(
          userId,
          forumId,
          replyContent,
          isAnonymous,
          parentId
        );

        setReplyContent("");
        setReplyingTo(null);
        void loadPosts();
        toast({ title: "Reply posted" });
      } catch (error) {
        console.error("Error creating reply:", error);
        toast({ title: "Failed to post reply", variant: "destructive" });
      }
    },
    [forumId, replyContent, isAnonymous, loadPosts]
  );

  const handleToggleLike = useCallback(
    async (postId: string) => {
      try {
        const userId = await getCurrentUserId();
        if (!userId) throw new Error("Not authenticated");

        const post =
          posts.find((p) => p.id === postId) ||
          posts
            .flatMap((p) => p.replies || [])
            .find((r) => r.id === postId);
        if (!post) return;

        await toggleForumPostLike(userId, postId, post.has_liked ?? false);

        void loadPosts();
      } catch (error) {
        console.error("Error toggling like:", error);
      }
    },
    [posts, loadPosts]
  );

  return {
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
  };
}
