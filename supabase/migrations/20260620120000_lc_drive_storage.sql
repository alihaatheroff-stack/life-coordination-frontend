-- LC Drive storage bucket for user file uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'lc-drive',
  'lc-drive',
  false,
  52428800,
  NULL
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Users can upload to their lc-drive folder"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'lc-drive'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can view their lc-drive files"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'lc-drive'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can update their lc-drive files"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'lc-drive'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their lc-drive files"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'lc-drive'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
