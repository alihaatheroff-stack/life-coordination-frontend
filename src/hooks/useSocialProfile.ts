import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  type ConnectionRecord,
  type ProfilePost,
  type ProfileRecord,
  fetchConnection,
  fetchProfile,
  fetchProfilePosts,
  followUser,
  getCurrentUserId,
  unfollowUser,
} from "@/services/socialProfileApi";

export function useSocialProfile(profileUserId: string | undefined) {
  const { toast } = useToast();
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [connection, setConnection] = useState<ConnectionRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [posts, setPosts] = useState<ProfilePost[]>([]);

  const loadProfile = useCallback(async () => {
    if (!profileUserId) return;

    try {
      const userId = await getCurrentUserId();
      setCurrentUserId(userId);

      const profileData = await fetchProfile(profileUserId);
      setProfile(profileData);

      if (userId && profileUserId !== userId) {
        const connectionData = await fetchConnection(userId, profileUserId);
        setConnection(connectionData);
      }

      if (profileData) {
        const postsData = await fetchProfilePosts(profileUserId, profileData);
        setPosts(postsData);
      }
    } catch (error) {
      console.error("Error loading profile:", error);
      toast({
        title: "Error",
        description: "Unable to load profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [profileUserId, toast]);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  const toggleFollow = useCallback(async () => {
    if (!profileUserId) return;

    try {
      const userId = await getCurrentUserId();
      if (!userId) return;

      if (connection) {
        await unfollowUser(connection.id);
        setConnection(null);
        toast({ title: "Unfollowed", description: "You are no longer following this user" });
      } else {
        const data = await followUser(userId, profileUserId);
        setConnection(data);
        toast({ title: "Following", description: "You are now following this user" });
      }

      await loadProfile();
    } catch (error) {
      console.error("Error toggling follow:", error);
      toast({
        title: "Error",
        description: "Unable to update connection",
        variant: "destructive",
      });
    }
  }, [connection, loadProfile, profileUserId, toast]);

  return {
    profile,
    connection,
    loading,
    currentUserId,
    posts,
    isOwnProfile: currentUserId === profileUserId,
    toggleFollow,
  };
}
