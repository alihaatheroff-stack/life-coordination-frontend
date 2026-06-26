import { supabase } from "@/integrations/supabase/client";

export interface Group {
  id: string;
  creator_id: string;
  name: string;
  description: string;
  avatar_url: string;
  banner_url?: string;
  visibility: string;
  member_count: number;
  post_count: number;
  created_at: string;
  is_member?: boolean;
  user_role?: string;
  joined_at?: string;
}

export interface GroupMembership {
  id: string;
  group_id: string;
  user_id: string;
  role: string;
  joined_at: string;
}

export interface GroupProfile {
  user_id: string;
  email: string;
  avatar_url: string;
}

export interface GroupPost {
  id: string;
  group_id: string;
  user_id: string;
  title: string;
  content: string;
  media_urls: string[];
  is_pinned: boolean;
  like_count: number;
  comment_count: number;
  created_at: string;
  profile: GroupProfile | Record<string, never>;
}

export interface GroupMemberWithProfile extends GroupMembership {
  profile: GroupProfile | Record<string, never>;
}

export interface NewGroupInput {
  name: string;
  description: string;
  visibility: string;
}

export interface NewGroupPostInput {
  title: string;
  content: string;
}

export async function fetchGroups(userId: string | null): Promise<Group[]> {
  const { data: groupsData, error } = await supabase
    .from("groups")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  if (userId) {
    const groupIds = groupsData?.map((g) => g.id) || [];
    const { data: memberships } = await supabase
      .from("group_members")
      .select("group_id, role, joined_at")
      .eq("user_id", userId)
      .in("group_id", groupIds);

    const membershipMap = new Map(memberships?.map((m) => [m.group_id, m]) || []);

    return (
      groupsData?.map((group) => ({
        ...group,
        is_member: membershipMap.has(group.id),
        user_role: membershipMap.get(group.id)?.role,
        joined_at: membershipMap.get(group.id)?.joined_at,
      })) || []
    );
  }

  return groupsData || [];
}

export async function createGroup(userId: string, group: NewGroupInput): Promise<void> {
  const { error } = await supabase.from("groups").insert({
    creator_id: userId,
    name: group.name,
    description: group.description,
    visibility: group.visibility,
  });

  if (error) throw error;
}

export async function joinGroup(userId: string, groupId: string): Promise<void> {
  const { error } = await supabase.from("group_members").insert({
    group_id: groupId,
    user_id: userId,
    role: "member",
  });

  if (error) throw error;
}

export async function leaveGroup(userId: string, groupId: string): Promise<void> {
  const { error } = await supabase
    .from("group_members")
    .delete()
    .eq("group_id", groupId)
    .eq("user_id", userId);

  if (error) throw error;
}

export async function fetchGroup(groupId: string): Promise<Group> {
  const { data: groupData, error } = await supabase
    .from("groups")
    .select("*")
    .eq("id", groupId)
    .single();

  if (error) throw error;
  return groupData;
}

export async function fetchUserMembership(
  groupId: string,
  userId: string
): Promise<GroupMembership | null> {
  const { data: memberData } = await supabase
    .from("group_members")
    .select("*")
    .eq("group_id", groupId)
    .eq("user_id", userId)
    .maybeSingle();

  return memberData;
}

export async function fetchGroupPosts(groupId: string): Promise<GroupPost[]> {
  const { data: postsData, error } = await supabase
    .from("group_posts")
    .select("*")
    .eq("group_id", groupId)
    .order("is_pinned", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) throw error;

  const userIds = [...new Set(postsData?.map((p) => p.user_id) || [])];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email, avatar_url")
    .in("user_id", userIds);

  const profilesMap = new Map(profilesData?.map((p) => [p.user_id, p]) || []);

  return (
    postsData?.map((post) => ({
      ...post,
      profile: profilesMap.get(post.user_id) || {},
    })) || []
  );
}

export async function fetchGroupMembers(groupId: string): Promise<GroupMemberWithProfile[]> {
  const { data: membersData, error } = await supabase
    .from("group_members")
    .select("*")
    .eq("group_id", groupId)
    .order("joined_at", { ascending: false });

  if (error) throw error;

  const userIds = membersData?.map((m) => m.user_id) || [];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email, avatar_url")
    .in("user_id", userIds);

  const profilesMap = new Map(profilesData?.map((p) => [p.user_id, p]) || []);

  return (
    membersData?.map((member) => ({
      ...member,
      profile: profilesMap.get(member.user_id) || {},
    })) || []
  );
}

export async function uploadGroupImages(
  groupId: string,
  userId: string,
  images: File[]
): Promise<string[]> {
  const mediaUrls: string[] = [];

  for (const image of images) {
    const fileExt = image.name.split(".").pop();
    const fileName = `${groupId}/${userId}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("group-images")
      .upload(fileName, image);

    if (uploadError) throw uploadError;

    const {
      data: { publicUrl },
    } = supabase.storage.from("group-images").getPublicUrl(fileName);

    mediaUrls.push(publicUrl);
  }

  return mediaUrls;
}

export async function createGroupPost(
  groupId: string,
  userId: string,
  post: NewGroupPostInput,
  mediaUrls: string[]
): Promise<void> {
  const { error } = await supabase.from("group_posts").insert({
    group_id: groupId,
    user_id: userId,
    title: post.title,
    content: post.content,
    media_urls: mediaUrls,
  });

  if (error) throw error;
}

export async function togglePostLike(
  postId: string,
  userId: string,
  hasLiked: boolean
): Promise<void> {
  if (hasLiked) {
    await supabase
      .from("group_post_reactions")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", userId);
  } else {
    await supabase
      .from("group_post_reactions")
      .insert({ post_id: postId, user_id: userId });
  }
}

export async function updateMemberRole(memberId: string, newRole: string): Promise<void> {
  const { error } = await supabase
    .from("group_members")
    .update({ role: newRole })
    .eq("id", memberId);

  if (error) throw error;
}

export async function removeMember(memberId: string): Promise<void> {
  const { error } = await supabase.from("group_members").delete().eq("id", memberId);

  if (error) throw error;
}
