-- Add columns for external video embedding support
ALTER TABLE public.videos 
ADD COLUMN IF NOT EXISTS video_source TEXT DEFAULT 'upload',
ADD COLUMN IF NOT EXISTS external_url TEXT,
ADD COLUMN IF NOT EXISTS external_video_id TEXT,
ADD COLUMN IF NOT EXISTS external_platform TEXT;

-- Add comment for documentation
COMMENT ON COLUMN public.videos.video_source IS 'Source type: upload, youtube, vimeo, dailymotion, facebook';
COMMENT ON COLUMN public.videos.external_url IS 'Original URL if video is from external platform';
COMMENT ON COLUMN public.videos.external_video_id IS 'Video ID extracted from external platform URL';
COMMENT ON COLUMN public.videos.external_platform IS 'Platform name: youtube, vimeo, dailymotion, facebook';