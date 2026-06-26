-- Create memory_layers table for Context Orchestration
CREATE TABLE public.memory_layers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  layer_name TEXT NOT NULL,
  layer_type TEXT NOT NULL DEFAULT 'global' CHECK (layer_type IN ('global', 'platform', 'session')),
  description TEXT,
  rules JSONB NOT NULL DEFAULT '[]'::jsonb,
  priority INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add status column to content_bank if it doesn't exist
ALTER TABLE public.content_bank 
ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'raw' CHECK (status IN ('raw', 'normalized', 'archived'));

-- Enable RLS on memory_layers
ALTER TABLE public.memory_layers ENABLE ROW LEVEL SECURITY;

-- RLS policies for memory_layers (admin only)
CREATE POLICY "Admins can view memory_layers"
ON public.memory_layers FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert memory_layers"
ON public.memory_layers FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update memory_layers"
ON public.memory_layers FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete memory_layers"
ON public.memory_layers FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_memory_layers_updated_at
BEFORE UPDATE ON public.memory_layers
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert some sample memory layers
INSERT INTO public.memory_layers (layer_name, layer_type, description, priority, rules) VALUES
('Professional Tone', 'global', 'Maintain professional and courteous communication', 10, '["Use formal language", "Avoid slang", "Be respectful"]'::jsonb),
('Faith-Centered', 'global', 'Keep all content aligned with Christian values', 20, '["Reference scripture when appropriate", "Maintain spiritual focus"]'::jsonb),
('Sphere Platform', 'platform', 'Rules specific to the Sphere social platform', 5, '["Encourage community building", "Moderate discussions"]'::jsonb),
('System Platform', 'platform', 'Rules for the Life Coordination System', 5, '["Guide users through journey steps", "Provide personalized advice"]'::jsonb);