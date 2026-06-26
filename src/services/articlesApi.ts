import { supabase } from "@/integrations/supabase/client";

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  cover_image_url: string | null;
  tags: string[];
  is_published: boolean;
  published_at: string | null;
  reading_time_minutes: number | null;
  view_count: number;
  like_count: number;
  comment_count: number;
  created_at: string;
  user_id?: string;
  content?: unknown;
  profile?: {
    email: string | null;
  };
  has_liked?: boolean;
}

export interface ArticleComment {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
  profile?: {
    email: string | null;
  };
}

export interface ArticleEditorState {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  tags: string[];
  is_published: boolean;
}

export async function fetchArticles(
  userId: string | null,
  activeTab: string
): Promise<Article[]> {
  let query = supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (activeTab === "my" && userId) {
    query = query.eq("user_id", userId);
  } else if (activeTab === "all") {
    query = query.eq("is_published", true);
  }

  const { data, error } = await query;
  if (error) throw error;

  const userIds = [...new Set(data?.map((a) => a.user_id))];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email")
    .in("user_id", userIds);

  const profileMap = new Map(profilesData?.map((p) => [p.user_id, p]) || []);

  return (data || []).map((article) => ({
    ...article,
    profile: profileMap.get(article.user_id),
  }));
}

export async function fetchArticleBySlug(
  slug: string,
  userId: string | null
): Promise<{ article: Article; isOwner: boolean }> {
  const { data: articleData, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) throw error;

  const { data: profileData } = await supabase
    .from("profiles")
    .select("user_id, email")
    .eq("user_id", articleData.user_id)
    .single();

  let hasLiked = false;
  let isOwner = false;

  if (userId) {
    const { data: likeData } = await supabase
      .from("article_likes")
      .select("id")
      .eq("article_id", articleData.id)
      .eq("user_id", userId)
      .maybeSingle();
    hasLiked = !!likeData;
    isOwner = userId === articleData.user_id;
  }

  return {
    article: {
      ...articleData,
      profile: profileData ?? undefined,
      has_liked: hasLiked,
    },
    isOwner,
  };
}

export async function fetchArticleComments(articleId: string): Promise<ArticleComment[]> {
  const { data: commentsData, error } = await supabase
    .from("article_comments")
    .select("*")
    .eq("article_id", articleId)
    .is("parent_id", null)
    .order("created_at", { ascending: false });

  if (error) throw error;

  const userIds = [...new Set(commentsData?.map((c) => c.user_id))];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email")
    .in("user_id", userIds);

  const profileMap = new Map(profilesData?.map((p) => [p.user_id, p]) || []);

  return (commentsData || []).map((comment) => ({
    ...comment,
    profile: profileMap.get(comment.user_id),
  }));
}

export async function trackArticleView(
  slug: string,
  userId: string | null,
  referrer: string,
  userAgent: string
): Promise<void> {
  const { data: articleData } = await supabase
    .from("articles")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!articleData) return;

  await supabase.from("article_views").insert({
    article_id: articleData.id,
    user_id: userId ?? undefined,
    referrer,
    user_agent: userAgent,
  });

  const { data: currentArticle } = await supabase
    .from("articles")
    .select("view_count")
    .eq("id", articleData.id)
    .single();

  if (currentArticle) {
    await supabase
      .from("articles")
      .update({ view_count: (currentArticle.view_count || 0) + 1 })
      .eq("id", articleData.id);
  }
}

export async function toggleArticleLike(
  articleId: string,
  userId: string,
  hasLiked: boolean
): Promise<void> {
  if (hasLiked) {
    const { error } = await supabase
      .from("article_likes")
      .delete()
      .eq("article_id", articleId)
      .eq("user_id", userId);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("article_likes")
      .insert({ article_id: articleId, user_id: userId });
    if (error) throw error;
  }
}

export async function addArticleComment(
  articleId: string,
  userId: string,
  content: string
): Promise<void> {
  const { error } = await supabase
    .from("article_comments")
    .insert({
      article_id: articleId,
      user_id: userId,
      content,
    });

  if (error) throw error;
}

export async function fetchArticleForEdit(slug: string): Promise<ArticleEditorState> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) throw error;

  return {
    title: data.title,
    slug: data.slug,
    excerpt: data.excerpt || "",
    content: JSON.stringify(data.content),
    cover_image_url: data.cover_image_url || "",
    tags: data.tags || [],
    is_published: data.is_published,
  };
}

export async function uploadArticleCoverImage(userId: string, file: File): Promise<string> {
  const fileExt = file.name.split(".").pop();
  const fileName = `${userId}/${Date.now()}.${fileExt}`;

  const { error: uploadError } = await supabase.storage
    .from("article-media")
    .upload(fileName, file);

  if (uploadError) throw uploadError;

  const { data: { publicUrl } } = supabase.storage
    .from("article-media")
    .getPublicUrl(fileName);

  return publicUrl;
}

export async function saveArticle(
  userId: string,
  existingSlug: string | undefined,
  article: ArticleEditorState,
  publish: boolean
): Promise<void> {
  const words = article.content.split(/\s+/).length;
  const readingTime = Math.ceil(words / 200);

  const articleData = {
    ...article,
    user_id: userId,
    is_published: publish,
    published_at: publish && !article.is_published ? new Date().toISOString() : undefined,
    reading_time_minutes: readingTime,
    content: { type: "doc", content: article.content },
  };

  if (existingSlug) {
    const { error } = await supabase
      .from("articles")
      .update(articleData)
      .eq("slug", existingSlug);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("articles")
      .insert(articleData);
    if (error) throw error;
  }
}
