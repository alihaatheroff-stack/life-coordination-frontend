import { supabase } from "@/integrations/supabase/client";

export interface SocialPostProfile {
  full_name: string;
  avatar_url: string;
  email: string;
}

export interface SocialPost {
  id: string;
  user_id: string;
  content: string;
  media_urls: string[];
  visibility: string;
  like_count: number;
  comment_count: number;
  share_count: number;
  created_at: string;
  profiles: SocialPostProfile;
  user_has_liked?: boolean;
}

export interface PostComment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  profiles: SocialPostProfile;
}

export async function fetchSocialPosts(userId: string): Promise<SocialPost[]> {
  const { data: postsData, error } = await supabase
    .from("social_posts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) throw error;

  const userIds = [...new Set(postsData?.map((p) => p.user_id) || [])];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email, avatar_url")
    .in("user_id", userIds);

  const profilesMap = new Map(
    profilesData?.map((p) => [p.user_id, { ...p, full_name: p.email }]) || []
  );

  const postIds = postsData?.map((p) => p.id) || [];
  const { data: reactions } = await supabase
    .from("post_reactions")
    .select("post_id")
    .eq("user_id", userId)
    .in("post_id", postIds);

  const likedPostIds = new Set(reactions?.map((r) => r.post_id) || []);

  return (
    postsData?.map((post) => ({
      ...post,
      profiles: profilesMap.get(post.user_id) || {
        full_name: "",
        avatar_url: "",
        email: "",
      },
      user_has_liked: likedPostIds.has(post.id),
    })) || []
  );
}

export function subscribeToSocialPosts(onChange: () => void): () => void {
  const channel = supabase
    .channel("social-posts")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "social_posts" },
      () => onChange()
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}

export async function uploadPostImages(
  userId: string,
  images: File[]
): Promise<string[]> {
  const mediaUrls: string[] = [];

  for (const image of images) {
    const fileExt = image.name.split(".").pop();
    const fileName = `${userId}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("post-images")
      .upload(fileName, image);

    if (uploadError) throw uploadError;

    const {
      data: { publicUrl },
    } = supabase.storage.from("post-images").getPublicUrl(fileName);

    mediaUrls.push(publicUrl);
  }

  return mediaUrls;
}

export async function createSocialPost(
  userId: string,
  content: string,
  mediaUrls: string[],
  visibility: string
): Promise<void> {
  const { error } = await supabase.from("social_posts").insert({
    user_id: userId,
    content,
    media_urls: mediaUrls,
    visibility,
  });

  if (error) throw error;
}

export async function togglePostLike(
  userId: string,
  postId: string,
  currentlyLiked: boolean
): Promise<void> {
  if (currentlyLiked) {
    await supabase
      .from("post_reactions")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", userId);
  } else {
    await supabase
      .from("post_reactions")
      .insert({ post_id: postId, user_id: userId });
  }
}

export async function fetchPostComments(postId: string): Promise<PostComment[]> {
  const { data: commentsData, error } = await supabase
    .from("post_comments")
    .select("*")
    .eq("post_id", postId)
    .is("parent_comment_id", null)
    .order("created_at", { ascending: true });

  if (error) throw error;

  const userIds = [...new Set(commentsData?.map((c) => c.user_id) || [])];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email, avatar_url")
    .in("user_id", userIds);

  const profilesMap = new Map(
    profilesData?.map((p) => [p.user_id, { ...p, full_name: p.email }]) || []
  );

  return (
    commentsData?.map((comment) => ({
      ...comment,
      profiles: profilesMap.get(comment.user_id) || {
        full_name: "",
        avatar_url: "",
        email: "",
      },
    })) || []
  );
}

export async function addPostComment(
  userId: string,
  postId: string,
  content: string
): Promise<void> {
  const { error } = await supabase.from("post_comments").insert({
    post_id: postId,
    user_id: userId,
    content,
  });

  if (error) throw error;
}
