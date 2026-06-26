import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Group,
  type NewGroupInput,
  createGroup,
  fetchGroups,
  joinGroup,
  leaveGroup,
} from "@/services/groupsApi";

const defaultNewGroup: NewGroupInput = {
  name: "",
  description: "",
  visibility: "public",
};

export function useGroups() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [filteredGroups, setFilteredGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [letterFilter, setLetterFilter] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState("all");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newGroup, setNewGroup] = useState<NewGroupInput>(defaultNewGroup);
  const { toast } = useToast();

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const loadGroups = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      const data = await fetchGroups(userId);
      setGroups(data);
    } catch (error) {
      console.error("Error loading groups:", error);
      toast({
        title: "Error",
        description: "Unable to load groups",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    void loadGroups();
  }, [loadGroups]);

  const filterAndSortGroups = useCallback(() => {
    let filtered = [...groups];

    if (searchQuery) {
      filtered = filtered.filter(
        (group) =>
          group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          group.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (letterFilter) {
      filtered = filtered.filter((group) =>
        group.name.toUpperCase().startsWith(letterFilter)
      );
    }

    if (visibilityFilter !== "all") {
      filtered = filtered.filter((group) => group.visibility === visibilityFilter);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "latest":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case "oldest":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case "joined":
          if (a.is_member && !b.is_member) return -1;
          if (!a.is_member && b.is_member) return 1;
          if (a.joined_at && b.joined_at) {
            return new Date(b.joined_at).getTime() - new Date(a.joined_at).getTime();
          }
          return 0;
        case "members":
          return b.member_count - a.member_count;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredGroups(filtered);
  }, [groups, searchQuery, sortBy, letterFilter, visibilityFilter]);

  useEffect(() => {
    filterAndSortGroups();
  }, [filterAndSortGroups]);

  const handleCreateGroup = useCallback(async () => {
    if (!newGroup.name.trim()) {
      toast({
        title: "Name required",
        description: "Please enter a group name",
        variant: "destructive",
      });
      return;
    }

    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      await createGroup(userId, newGroup);

      toast({
        title: "Group created",
        description: "Your group has been created successfully",
      });

      setNewGroup(defaultNewGroup);
      setCreateDialogOpen(false);
      void loadGroups();
    } catch (error) {
      console.error("Error creating group:", error);
      toast({
        title: "Error",
        description: "Unable to create group",
        variant: "destructive",
      });
    }
  }, [newGroup, toast, loadGroups]);

  const handleJoinGroup = useCallback(
    async (groupId: string) => {
      try {
        const userId = await getCurrentUserId();
        if (!userId) return;

        await joinGroup(userId, groupId);

        toast({
          title: "Joined group",
          description: "You are now a member of this group",
        });

        void loadGroups();
      } catch (error) {
        console.error("Error joining group:", error);
        toast({
          title: "Error",
          description: "Unable to join group",
          variant: "destructive",
        });
      }
    },
    [toast, loadGroups]
  );

  const handleLeaveGroup = useCallback(
    async (groupId: string) => {
      try {
        const userId = await getCurrentUserId();
        if (!userId) return;

        await leaveGroup(userId, groupId);

        toast({
          title: "Left group",
          description: "You have left this group",
        });

        void loadGroups();
      } catch (error) {
        console.error("Error leaving group:", error);
        toast({
          title: "Error",
          description: "Unable to leave group",
          variant: "destructive",
        });
      }
    },
    [toast, loadGroups]
  );

  return {
    groups,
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
  };
}
