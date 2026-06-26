import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Article,
  type ArticleComment,
  addArticleComment,
  fetchArticleBySlug,
  fetchArticleComments,
  toggleArticleLike,
  trackArticleView,
} from "@/services/articlesApi";

export function useArticleView() {
  const { slug } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [comments, setComments] = useState<ArticleComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [isOwner, setIsOwner] = useState(false);

  const loadComments = useCallback(async (articleId: string) => {
    try {
      const data = await fetchArticleComments(articleId);
      setComments(data);
    } catch (error) {
      console.error("Error loading comments:", error);
    }
  }, []);

  const loadArticle = useCallback(async () => {
    if (!slug) return;

    try {
      setLoading(true);
      const userId = await getCurrentUserId();
      const { article: articleData, isOwner: owner } = await fetchArticleBySlug(slug, userId);

      setArticle(articleData);
      setIsOwner(owner);
      void loadComments(articleData.id);
    } catch (error) {
      console.error("Error loading article:", error);
      toast({ title: "Failed to load article", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [slug, loadComments]);

  const trackView = useCallback(async () => {
    if (!slug) return;

    try {
      const userId = await getCurrentUserId();
      await trackArticleView(slug, userId, document.referrer, navigator.userAgent);
    } catch (error) {
      console.error("Error tracking view:", error);
    }
  }, [slug]);

  useEffect(() => {
    void loadArticle();
    void trackView();
  }, [loadArticle, trackView]);

  const handleToggleLike = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId || !article) throw new Error("Not authenticated");

      await toggleArticleLike(article.id, userId, !!article.has_liked);
      void loadArticle();
    } catch (error) {
      console.error("Error toggling like:", error);
      toast({ title: "Failed to update like", variant: "destructive" });
    }
  }, [article, loadArticle]);

  const handleAddComment = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId || !article) throw new Error("Not authenticated");

      await addArticleComment(article.id, userId, newComment);

      setNewComment("");
      void loadComments(article.id);
      toast({ title: "Comment added" });
    } catch (error) {
      console.error("Error adding comment:", error);
      toast({ title: "Failed to add comment", variant: "destructive" });
    }
  }, [article, newComment, loadComments]);

  return {
    article,
    comments,
    loading,
    newComment,
    setNewComment,
    isOwner,
    handleToggleLike,
    handleAddComment,
  };
}
