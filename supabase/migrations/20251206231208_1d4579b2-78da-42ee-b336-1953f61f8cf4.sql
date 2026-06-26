-- Create table for storing refined and tailored content from PDF processing
CREATE TABLE public.content_library (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  source_document TEXT NOT NULL,
  section_title TEXT,
  original_content TEXT NOT NULL,
  refined_content TEXT,
  demographic_key TEXT,
  demographic_age_group TEXT,
  demographic_doctrine TEXT,
  demographic_maturity_level INTEGER,
  chunk_order INTEGER DEFAULT 0,
  processing_status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.content_library ENABLE ROW LEVEL SECURITY;

-- Allow public read access for refined content
CREATE POLICY "Content library is publicly readable"
ON public.content_library
FOR SELECT
USING (true);

-- Allow service role full access (edge functions use service role)
CREATE POLICY "Service role can manage content library"
ON public.content_library
FOR ALL
USING (true)
WITH CHECK (true);

-- Create index for demographic filtering
CREATE INDEX idx_content_library_demographic ON public.content_library(demographic_key, demographic_age_group, demographic_doctrine);
CREATE INDEX idx_content_library_status ON public.content_library(processing_status);

-- Create trigger for updated_at
CREATE TRIGGER update_content_library_updated_at
BEFORE UPDATE ON public.content_library
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();