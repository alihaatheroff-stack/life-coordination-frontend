import { supabase } from "@/integrations/supabase/client";

export interface Forum {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  color: string;
  post_count: number;
  member_count: number;
  is_private: boolean;
  created_at: string;
  is_member?: boolean;
}

export interface ForumPostProfile {
  email: string | null;
}

export interface ForumPost {
  id: string;
  content: string;
  is_anonymous: boolean;
  is_pinned: boolean;
  like_count: number;
  reply_count: number;
  created_at: string;
  user_id: string;
  parent_id: string | null;
  profile?: ForumPostProfile | null;
  has_liked?: boolean;
  replies?: ForumPost[];
}

export interface NewForumInput {
  name: string;
  description: string;
  category: string;
  is_private: boolean;
  icon: string;
  color: string;
}

export async function fetchForums(
  userId: string | null,
  activeTab: string
): Promise<Forum[]> {
  let query = supabase.from("forums").select("*");

  if (activeTab === "my") {
    if (!userId) {
      return [];
    }
    const { data: memberForums } = await supabase
      .from("forum_members")
      .select("forum_id")
      .eq("user_id", userId);

    if (memberForums && memberForums.length > 0) {
      const forumIds = memberForums.map((m) => m.forum_id);
      query = query.in("id", forumIds);
    } else {
      return [];
    }
  }

  const { data, error } = await query;

  if (error) throw error;

  if (userId && data) {
    const { data: memberships } = await supabase
      .from("forum_members")
      .select("forum_id")
      .eq("user_id", userId);

    const memberForumIds = memberships?.map((m) => m.forum_id) || [];

    return data.map((forum) => ({
      ...forum,
      is_member: memberForumIds.includes(forum.id),
    }));
  }

  return data || [];
}

export async function createForum(
  userId: string,
  forum: NewForumInput
): Promise<void> {
  const { error } = await supabase.from("forums").insert({
    ...forum,
    created_by: userId,
  });

  if (error) throw error;
}

export async function joinForum(
  userId: string,
  forumId: string
): Promise<void> {
  const { error } = await supabase.from("forum_members").insert({
    forum_id: forumId,
    user_id: userId,
  });

  if (error) throw error;
}

export async function fetchForum(forumId: string): Promise<Forum> {
  const { data, error } = await supabase
    .from("forums")
    .select("*")
    .eq("id", forumId)
    .single();

  if (error) throw error;
  return data;
}

export async function fetchForumPosts(
  forumId: string,
  userId: string | null
): Promise<ForumPost[]> {
  const { data: postsData, error } = await supabase
    .from("forum_posts")
    .select("*")
    .eq("forum_id", forumId)
    .is("parent_id", null)
    .order("is_pinned", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) throw error;

  const userIds = [
    ...new Set(postsData?.filter((p) => !p.is_anonymous).map((p) => p.user_id)),
  ];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email")
    .in("user_id", userIds);

  const profileMap = new Map(profilesData?.map((p) => [p.user_id, p]) || []);

  let likedPostIds: string[] = [];
  if (userId) {
    const { data: likesData } = await supabase
      .from("forum_post_reactions")
      .select("post_id")
      .eq("user_id", userId);
    likedPostIds = likesData?.map((l) => l.post_id) || [];
  }

  return Promise.all(
    (postsData || []).map(async (post) => {
      const { data: repliesData } = await supabase
        .from("forum_posts")
        .select("*")
        .eq("parent_id", post.id)
        .order("created_at", { ascending: true });

      const repliesWithProfiles = (repliesData || []).map((reply) => ({
        ...reply,
        profile: reply.is_anonymous ? null : profileMap.get(reply.user_id),
        has_liked: likedPostIds.includes(reply.id),
      }));

      return {
        ...post,
        profile: post.is_anonymous ? null : profileMap.get(post.user_id),
        has_liked: likedPostIds.includes(post.id),
        replies: repliesWithProfiles,
      };
    })
  );
}

export async function createForumPost(
  userId: string,
  forumId: string,
  content: string,
  isAnonymous: boolean,
  parentId?: string
): Promise<void> {
  const { error } = await supabase.from("forum_posts").insert({
    forum_id: forumId,
    user_id: userId,
    content,
    is_anonymous: isAnonymous,
    ...(parentId ? { parent_id: parentId } : {}),
  });

  if (error) throw error;
}

export async function toggleForumPostLike(
  userId: string,
  postId: string,
  hasLiked: boolean
): Promise<void> {
  if (hasLiked) {
    const { error } = await supabase
      .from("forum_post_reactions")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", userId);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("forum_post_reactions")
      .insert({ post_id: postId, user_id: userId });
    if (error) throw error;
  }
}
