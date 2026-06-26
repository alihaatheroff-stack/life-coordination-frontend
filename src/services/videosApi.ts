import { supabase } from "@/integrations/supabase/client";

export interface VideoListItem {
  id: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  view_count: number;
  created_at: string;
  video_channels: {
    channel_name: string;
    avatar_url: string | null;
  };
}

export interface VideoChannelInfo {
  id: string;
  channel_name: string;
  avatar_url: string | null;
  subscriber_count: number;
}

export interface VideoDetail {
  id: string;
  title: string;
  description: string | null;
  video_url: string | null;
  thumbnail_url: string | null;
  view_count: number;
  like_count: number;
  created_at: string;
  tags: string[];
  video_source?: string;
  external_url?: string;
  external_video_id?: string;
  external_platform?: string;
  video_channels: VideoChannelInfo;
}

export interface VideoChannel {
  id: string;
  user_id: string;
  channel_name: string;
  handle: string;
  description: string | null;
  avatar_url: string | null;
  subscriber_count: number;
}

export interface RelatedVideo {
  id: string;
  title: string;
  thumbnail_url: string | null;
  view_count: number;
  video_channels: {
    channel_name: string;
    avatar_url: string | null;
  };
}

export interface CreateVideoInput {
  channelId: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  visibility: string;
  videoUrl: string | null;
  thumbnailUrl: string | null;
  videoSource: string;
  externalUrl: string | null;
  externalVideoId: string | null;
  externalPlatform: string | null;
}

export interface CreateChannelInput {
  channelName: string;
  handle: string;
  description: string;
}

export async function fetchPublicVideos(): Promise<VideoListItem[]> {
  const { data, error } = await supabase
    .from("videos")
    .select(`
      *,
      video_channels(channel_name, avatar_url)
    `)
    .eq("visibility", "public")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) throw error;
  return data || [];
}

export async function fetchVideoById(videoId: string): Promise<VideoDetail | null> {
  const { data, error } = await supabase
    .from("videos")
    .select(`
      *,
      video_channels(id, channel_name, avatar_url, subscriber_count)
    `)
    .eq("id", videoId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function fetchRelatedVideos(
  videoId: string
): Promise<RelatedVideo[]> {
  const { data, error } = await supabase
    .from("videos")
    .select(`*, video_channels(channel_name, avatar_url)`)
    .neq("id", videoId)
    .eq("visibility", "public")
    .limit(8);

  if (error) throw error;
  return data || [];
}

export async function trackVideoView(
  videoId: string,
  viewerId: string | null
): Promise<void> {
  await supabase.from("video_views").insert({
    video_id: videoId,
    viewer_id: viewerId,
  });
}

export async function checkVideoLike(
  videoId: string,
  userId: string
): Promise<boolean> {
  const { data } = await supabase
    .from("video_likes")
    .select("id")
    .eq("video_id", videoId)
    .eq("user_id", userId)
    .maybeSingle();

  return !!data;
}

export async function toggleVideoLike(
  videoId: string,
  userId: string,
  isLiked: boolean
): Promise<void> {
  if (isLiked) {
    const { error } = await supabase
      .from("video_likes")
      .delete()
      .eq("video_id", videoId)
      .eq("user_id", userId);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("video_likes")
      .insert({ video_id: videoId, user_id: userId });
    if (error) throw error;
  }
}

export async function checkChannelSubscription(
  channelId: string,
  userId: string
): Promise<boolean> {
  const { data } = await supabase
    .from("channel_subscriptions")
    .select("id")
    .eq("channel_id", channelId)
    .eq("subscriber_id", userId)
    .maybeSingle();

  return !!data;
}

export async function toggleChannelSubscription(
  channelId: string,
  userId: string,
  isSubscribed: boolean
): Promise<void> {
  if (isSubscribed) {
    const { error } = await supabase
      .from("channel_subscriptions")
      .delete()
      .eq("channel_id", channelId)
      .eq("subscriber_id", userId);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("channel_subscriptions")
      .insert({ channel_id: channelId, subscriber_id: userId });
    if (error) throw error;
  }
}

export async function fetchUserChannel(
  userId: string
): Promise<VideoChannel | null> {
  const { data, error } = await supabase
    .from("video_channels")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function createVideoChannel(
  userId: string,
  input: CreateChannelInput
): Promise<{ error: { code: string; message: string } | null }> {
  const { error } = await supabase.from("video_channels").insert({
    user_id: userId,
    channel_name: input.channelName,
    handle: input.handle.toLowerCase().replace(/[^a-z0-9_]/g, ""),
    description: input.description,
  });

  return { error };
}

export async function uploadVideoFile(
  userId: string,
  file: File
): Promise<string> {
  const videoPath = `${userId}/${Date.now()}_${file.name}`;
  const { error: videoUploadError } = await supabase.storage
    .from("videos")
    .upload(videoPath, file);

  if (videoUploadError) throw videoUploadError;

  const {
    data: { publicUrl },
  } = supabase.storage.from("videos").getPublicUrl(videoPath);
  return publicUrl;
}

export async function uploadThumbnailFile(
  userId: string,
  file: File
): Promise<string | null> {
  const thumbnailPath = `${userId}/${Date.now()}_${file.name}`;
  const { error: thumbnailUploadError } = await supabase.storage
    .from("video-thumbnails")
    .upload(thumbnailPath, file);

  if (thumbnailUploadError) return null;

  const { data } = supabase.storage
    .from("video-thumbnails")
    .getPublicUrl(thumbnailPath);
  return data.publicUrl;
}

export async function insertVideo(
  input: CreateVideoInput
): Promise<{ id: string }> {
  const { data, error } = await supabase
    .from("videos")
    .insert({
      channel_id: input.channelId,
      title: input.title,
      description: input.description,
      video_url: input.videoUrl,
      thumbnail_url: input.thumbnailUrl,
      category: input.category,
      tags: input.tags,
      visibility: input.visibility,
      video_source: input.videoSource,
      external_url: input.externalUrl,
      external_video_id: input.externalVideoId,
      external_platform: input.externalPlatform,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export function parseVideoUrl(
  url: string
): { platform: string; videoId: string } | null {
  const patterns = {
    youtube: [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    ],
    vimeo: [/vimeo\.com\/(\d+)/, /player\.vimeo\.com\/video\/(\d+)/],
    dailymotion: [
      /dailymotion\.com\/video\/([a-zA-Z0-9]+)/,
      /dai\.ly\/([a-zA-Z0-9]+)/,
    ],
    facebook: [
      /facebook\.com\/.*\/videos\/(\d+)/,
      /fb\.watch\/([a-zA-Z0-9_-]+)/,
    ],
  };

  for (const [platform, regexList] of Object.entries(patterns)) {
    for (const regex of regexList) {
      const match = url.match(regex);
      if (match && match[1]) {
        return { platform, videoId: match[1] };
      }
    }
  }
  return null;
}

export function getVideoThumbnail(
  platform: string,
  videoId: string
): string {
  switch (platform) {
    case "youtube":
      return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    case "vimeo":
      return "";
    case "dailymotion":
      return `https://www.dailymotion.com/thumbnail/video/${videoId}`;
    default:
      return "";
  }
}
