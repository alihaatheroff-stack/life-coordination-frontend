import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type PostComment,
  type SocialPost,
  addPostComment,
  createSocialPost,
  fetchPostComments,
  fetchSocialPosts,
  subscribeToSocialPosts,
  togglePostLike,
  uploadPostImages,
} from "@/services/socialApi";

export function useSocial() {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostVisibility, setNewPostVisibility] = useState("public");
  const [posting, setPosting] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [commentDialogOpen, setCommentDialogOpen] = useState(false);
  const [activePostId, setActivePostId] = useState("");
  const [comments, setComments] = useState<PostComment[]>([]);
  const [newComment, setNewComment] = useState("");
  const { toast } = useToast();

  const loadPosts = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) return;

      const data = await fetchSocialPosts(userId);
      setPosts(data);
    } catch (error) {
      console.error("Error loading posts:", error);
      toast({
        title: "Error loading posts",
        description: "Unable to load your feed",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    void loadPosts();

    const cleanup = subscribeToSocialPosts(() => {
      void loadPosts();
    });

    return cleanup;
  }, [loadPosts]);

  const handleCreatePost = useCallback(async () => {
    if (!newPostContent.trim()) {
      toast({
        title: "Content required",
        description: "Please write something to post",
        variant: "destructive",
      });
      return;
    }

    setPosting(true);
    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      let mediaUrls: string[] = [];
      if (selectedImages.length > 0) {
        mediaUrls = await uploadPostImages(userId, selectedImages);
      }

      await createSocialPost(
        userId,
        newPostContent,
        mediaUrls,
        newPostVisibility
      );

      setNewPostContent("");
      setSelectedImages([]);
      toast({
        title: "Post created",
        description: "Your post has been shared",
      });

      void loadPosts();
    } catch (error) {
      console.error("Error creating post:", error);
      toast({
        title: "Error creating post",
        description: "Unable to create post",
        variant: "destructive",
      });
    } finally {
      setPosting(false);
    }
  }, [newPostContent, newPostVisibility, selectedImages, loadPosts, toast]);

  const handleToggleLike = useCallback(
    async (postId: string, currentlyLiked: boolean) => {
      try {
        const userId = await getCurrentUserId();
        if (!userId) return;

        await togglePostLike(userId, postId, currentlyLiked);

        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  like_count: currentlyLiked
                    ? post.like_count - 1
                    : post.like_count + 1,
                  user_has_liked: !currentlyLiked,
                }
              : post
          )
        );
      } catch (error) {
        console.error("Error toggling like:", error);
      }
    },
    []
  );

  const loadComments = useCallback(async (postId: string) => {
    try {
      const data = await fetchPostComments(postId);
      setComments(data);
    } catch (error) {
      console.error("Error loading comments:", error);
    }
  }, []);

  const handleOpenComments = useCallback(
    (postId: string) => {
      setActivePostId(postId);
      void loadComments(postId);
      setCommentDialogOpen(true);
    },
    [loadComments]
  );

  const handleAddComment = useCallback(async () => {
    if (!newComment.trim()) return;

    try {
      const userId = await getCurrentUserId();
      if (!userId) return;

      await addPostComment(userId, activePostId, newComment);

      setNewComment("");
      void loadComments(activePostId);
      void loadPosts();

      toast({
        title: "Comment added",
        description: "Your comment has been posted",
      });
    } catch (error) {
      console.error("Error adding comment:", error);
      toast({
        title: "Error",
        description: "Unable to add comment",
        variant: "destructive",
      });
    }
  }, [newComment, activePostId, loadComments, loadPosts, toast]);

  const handleImageSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      setSelectedImages((prev) => [...prev, ...files].slice(0, 4));
    },
    []
  );

  const removeSelectedImage = useCallback((index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  return {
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
  };
}
