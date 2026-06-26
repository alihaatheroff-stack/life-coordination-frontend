-- Add management columns to knowledge_base_chunks
ALTER TABLE public.knowledge_base_chunks 
ADD COLUMN IF NOT EXISTS is_enabled boolean DEFAULT true,
ADD COLUMN IF NOT EXISTS priority integer DEFAULT 0;

-- Create index for faster sorting by priority and enabled status
CREATE INDEX IF NOT EXISTS idx_knowledge_base_priority ON public.knowledge_base_chunks(priority DESC, section_order ASC);
CREATE INDEX IF NOT EXISTS idx_knowledge_base_enabled ON public.knowledge_base_chunks(is_enabled);