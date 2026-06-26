import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Forum,
  type NewForumInput,
  createForum,
  fetchForums,
  joinForum,
} from "@/services/forumsApi";

export const FORUM_CATEGORIES = [
  "General",
  "Faith",
  "Support",
  "News",
  "Events",
  "Resources",
];
export const FORUM_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("");

const defaultNewForum: NewForumInput = {
  name: "",
  description: "",
  category: "General",
  is_private: false,
  icon: "💬",
  color: "#9b87f5",
};

export function useForums() {
  const [forums, setForums] = useState<Forum[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("latest");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [newForum, setNewForum] = useState<NewForumInput>(defaultNewForum);

  const loadForums = useCallback(async () => {
    try {
      setLoading(true);
      const userId = await getCurrentUserId();
      const data = await fetchForums(userId, activeTab);
      setForums(data);
    } catch (error) {
      console.error("Error loading forums:", error);
      toast({ title: "Failed to load forums", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    void loadForums();
  }, [loadForums]);

  const handleCreateForum = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      await createForum(userId, newForum);

      toast({ title: "Forum created successfully" });
      setShowCreateDialog(false);
      setNewForum(defaultNewForum);
      void loadForums();
    } catch (error) {
      console.error("Error creating forum:", error);
      toast({ title: "Failed to create forum", variant: "destructive" });
    }
  }, [newForum, loadForums]);

  const handleJoinForum = useCallback(
    async (forumId: string) => {
      try {
        const userId = await getCurrentUserId();
        if (!userId) throw new Error("Not authenticated");

        await joinForum(userId, forumId);

        toast({ title: "Joined forum successfully" });
        void loadForums();
      } catch (error) {
        console.error("Error joining forum:", error);
        toast({ title: "Failed to join forum", variant: "destructive" });
      }
    },
    [loadForums]
  );

  const sortedForums = useMemo(() => {
    const filtered = forums.filter((forum) => {
      if (
        searchQuery &&
        !forum.name.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      if (selectedLetter) {
        const firstChar = forum.name[0].toUpperCase();
        if (selectedLetter === "#") {
          return !/[A-Z]/.test(firstChar);
        }
        return firstChar === selectedLetter;
      }
      if (categoryFilter && forum.category !== categoryFilter) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "latest":
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        case "oldest":
          return (
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
          );
        case "members":
          return b.member_count - a.member_count;
        case "posts":
          return b.post_count - a.post_count;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }, [forums, searchQuery, selectedLetter, categoryFilter, sortBy]);

  return {
    forums: sortedForums,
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
  };
}
