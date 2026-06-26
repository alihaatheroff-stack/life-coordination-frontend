import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type Group,
  type GroupMemberWithProfile,
  type GroupMembership,
  type GroupPost,
  type NewGroupPostInput,
  createGroupPost,
  fetchGroup,
  fetchGroupMembers,
  fetchGroupPosts,
  fetchUserMembership,
  removeMember,
  togglePostLike,
  updateMemberRole,
  uploadGroupImages,
} from "@/services/groupsApi";

const defaultNewPost: NewGroupPostInput = {
  title: "",
  content: "",
};

export function useGroupDetail(groupId: string | undefined) {
  const [group, setGroup] = useState<Group | null>(null);
  const [posts, setPosts] = useState<GroupPost[]>([]);
  const [members, setMembers] = useState<GroupMemberWithProfile[]>([]);
  const [userMembership, setUserMembership] = useState<GroupMembership | null>(null);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState<NewGroupPostInput>(defaultNewPost);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [posting, setPosting] = useState(false);
  const { toast } = useToast();

  const loadGroup = useCallback(async () => {
    if (!groupId) return;

    try {
      const userId = await getCurrentUserId();
      const groupData = await fetchGroup(groupId);
      setGroup(groupData);

      if (userId) {
        const memberData = await fetchUserMembership(groupId, userId);
        setUserMembership(memberData);
      }
    } catch (error) {
      console.error("Error loading group:", error);
      toast({
        title: "Error",
        description: "Unable to load group",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [groupId, toast]);

  const loadPosts = useCallback(async () => {
    if (!groupId) return;

    try {
      const data = await fetchGroupPosts(groupId);
      setPosts(data);
    } catch (error) {
      console.error("Error loading posts:", error);
    }
  }, [groupId]);

  const loadMembers = useCallback(async () => {
    if (!groupId) return;

    try {
      const data = await fetchGroupMembers(groupId);
      setMembers(data);
    } catch (error) {
      console.error("Error loading members:", error);
    }
  }, [groupId]);

  useEffect(() => {
    if (groupId) {
      void loadGroup();
      void loadPosts();
      void loadMembers();
    }
  }, [groupId, loadGroup, loadPosts, loadMembers]);

  const handleCreatePost = useCallback(async () => {
    if (!newPost.content.trim()) {
      toast({
        title: "Content required",
        description: "Please write something to post",
        variant: "destructive",
      });
      return;
    }

    if (!groupId) return;

    setPosting(true);
    try {
      const userId = await getCurrentUserId();
      if (!userId) throw new Error("Not authenticated");

      let mediaUrls: string[] = [];

      if (selectedImages.length > 0) {
        mediaUrls = await uploadGroupImages(groupId, userId, selectedImages);
      }

      await createGroupPost(groupId, userId, newPost, mediaUrls);

      setNewPost(defaultNewPost);
      setSelectedImages([]);
      void loadPosts();
      void loadGroup();

      toast({
        title: "Post created",
        description: "Your post has been shared with the group",
      });
    } catch (error) {
      console.error("Error creating post:", error);
      toast({
        title: "Error",
        description: "Unable to create post",
        variant: "destructive",
      });
    } finally {
      setPosting(false);
    }
  }, [newPost, groupId, selectedImages, toast, loadPosts, loadGroup]);

  const handleToggleLike = useCallback(
    async (postId: string, hasLiked: boolean) => {
      try {
        const userId = await getCurrentUserId();
        if (!userId) return;

        await togglePostLike(postId, userId, hasLiked);
        void loadPosts();
      } catch (error) {
        console.error("Error toggling like:", error);
      }
    },
    [loadPosts]
  );

  const handleUpdateMemberRole = useCallback(
    async (memberId: string, newRole: string) => {
      try {
        await updateMemberRole(memberId, newRole);

        toast({
          title: "Role updated",
          description: "Member role has been updated",
        });

        void loadMembers();
      } catch (error) {
        console.error("Error updating role:", error);
        toast({
          title: "Error",
          description: "Unable to update role",
          variant: "destructive",
        });
      }
    },
    [toast, loadMembers]
  );

  const handleRemoveMember = useCallback(
    async (memberId: string) => {
      try {
        await removeMember(memberId);

        toast({
          title: "Member removed",
          description: "Member has been removed from the group",
        });

        void loadMembers();
        void loadGroup();
      } catch (error) {
        console.error("Error removing member:", error);
        toast({
          title: "Error",
          description: "Unable to remove member",
          variant: "destructive",
        });
      }
    },
    [toast, loadMembers, loadGroup]
  );

  const handleImageSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedImages((prev) => [...prev, ...files].slice(0, 4));
  }, []);

  const canPost = userMembership !== null;
  const canModerate =
    userMembership !== null &&
    ["owner", "admin", "moderator"].includes(userMembership.role);
  const isAdmin =
    userMembership !== null && ["owner", "admin"].includes(userMembership.role);

  return {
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
    handleToggleLike,
    handleUpdateMemberRole,
    handleRemoveMember,
    handleImageSelect,
    canPost,
    canModerate,
    isAdmin,
  };
}
