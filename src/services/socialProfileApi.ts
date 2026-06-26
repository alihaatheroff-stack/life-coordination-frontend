import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export { getCurrentUserId };

export interface ProfileRecord {
  user_id: string;
  email: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  banner_url?: string;
  location?: string;
  website?: string;
  post_count?: number;
  follower_count?: number;
  following_count?: number;
}

export interface ConnectionRecord {
  id: string;
  follower_id: string;
  following_id: string;
  status: string;
}

export interface ProfilePost {
  id: string;
  user_id: string;
  content: string;
  media_urls: string[];
  created_at: string;
  profiles: ProfileRecord;
}

export async function fetchProfile(userId: string): Promise<ProfileRecord | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error) throw error;
  return data;
}

export async function fetchConnection(
  currentUserId: string,
  profileUserId: string
): Promise<ConnectionRecord | null> {
  const { data } = await supabase
    .from("connections")
    .select("*")
    .or(
      `and(follower_id.eq.${currentUserId},following_id.eq.${profileUserId}),and(follower_id.eq.${profileUserId},following_id.eq.${currentUserId})`
    )
    .maybeSingle();

  return data;
}

export async function fetchProfilePosts(
  userId: string,
  profile: ProfileRecord
): Promise<ProfilePost[]> {
  const { data } = await supabase
    .from("social_posts")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    data?.map((post) => ({
      ...post,
      profiles: profile,
    })) || []
  );
}

export async function followUser(
  followerId: string,
  followingId: string
): Promise<ConnectionRecord> {
  const { data, error } = await supabase
    .from("connections")
    .insert({
      follower_id: followerId,
      following_id: followingId,
      status: "accepted",
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function unfollowUser(connectionId: string): Promise<void> {
  const { error } = await supabase
    .from("connections")
    .delete()
    .eq("id", connectionId);

  if (error) throw error;
}
