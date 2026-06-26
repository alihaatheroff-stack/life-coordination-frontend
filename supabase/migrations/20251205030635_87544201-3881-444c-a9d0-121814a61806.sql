-- Knowledge base chunks table for RAG system
CREATE TABLE public.knowledge_base_chunks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT,
  keywords TEXT[],
  section_order INTEGER DEFAULT 0,
  word_count INTEGER GENERATED ALWAYS AS (array_length(string_to_array(content, ' '), 1)) STORED,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.knowledge_base_chunks ENABLE ROW LEVEL SECURITY;

-- Anyone can read knowledge base (it's documentation)
CREATE POLICY "Anyone can view knowledge base" 
ON public.knowledge_base_chunks 
FOR SELECT 
USING (true);

-- Only admins can modify
CREATE POLICY "Admins can manage knowledge base" 
ON public.knowledge_base_chunks 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create index for full-text search
CREATE INDEX idx_knowledge_base_content_search 
ON public.knowledge_base_chunks 
USING GIN (to_tsvector('english', content || ' ' || title));

-- Create index for category filtering
CREATE INDEX idx_knowledge_base_category 
ON public.knowledge_base_chunks (category);

-- Create function to search knowledge base
CREATE OR REPLACE FUNCTION search_knowledge_base(search_query TEXT, max_results INTEGER DEFAULT 5)
RETURNS TABLE (
  id UUID,
  title TEXT,
  content TEXT,
  category TEXT,
  relevance REAL
) 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    k.id,
    k.title,
    k.content,
    k.category,
    ts_rank(to_tsvector('english', k.content || ' ' || k.title), plainto_tsquery('english', search_query)) AS relevance
  FROM knowledge_base_chunks k
  WHERE to_tsvector('english', k.content || ' ' || k.title) @@ plainto_tsquery('english', search_query)
  ORDER BY relevance DESC
  LIMIT max_results;
END;
$$;

-- Trigger for updated_at
CREATE TRIGGER update_knowledge_base_chunks_updated_at
BEFORE UPDATE ON public.knowledge_base_chunks
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();