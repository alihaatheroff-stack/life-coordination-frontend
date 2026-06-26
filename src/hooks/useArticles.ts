import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import { type Article, fetchArticles } from "@/services/articlesApi";

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const loadArticles = useCallback(async () => {
    try {
      setLoading(true);
      const userId = await getCurrentUserId();
      const data = await fetchArticles(userId, activeTab);
      setArticles(data);
    } catch (error) {
      console.error("Error loading articles:", error);
      toast({ title: "Failed to load articles", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    void loadArticles();
  }, [loadArticles]);

  const filteredArticles = useMemo(() => articles.filter((article) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      article.title.toLowerCase().includes(query) ||
      article.excerpt?.toLowerCase().includes(query) ||
      article.tags?.some((tag) => tag.toLowerCase().includes(query))
    );
  }), [articles, searchQuery]);

  return {
    articles,
    loading,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
    filteredArticles,
  };
}
