-- Create content_bank table for the Layered Memory System
CREATE TABLE public.content_bank (
  content_id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  source TEXT NOT NULL,
  normalized_text TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create global_rules table for high-level instructions
CREATE TABLE public.global_rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  rule_name TEXT NOT NULL,
  rule_content TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  priority INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create platform_rules table for platform-specific rules
CREATE TABLE public.platform_rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  platform_name TEXT NOT NULL,
  rule_name TEXT NOT NULL,
  rule_content TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  priority INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.content_bank ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.global_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform_rules ENABLE ROW LEVEL SECURITY;

-- RLS policies for content_bank (admin only)
CREATE POLICY "Admins can view content_bank"
ON public.content_bank FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert content_bank"
ON public.content_bank FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update content_bank"
ON public.content_bank FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete content_bank"
ON public.content_bank FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS policies for global_rules (admin only)
CREATE POLICY "Admins can view global_rules"
ON public.global_rules FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert global_rules"
ON public.global_rules FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update global_rules"
ON public.global_rules FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete global_rules"
ON public.global_rules FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS policies for platform_rules (admin only)
CREATE POLICY "Admins can view platform_rules"
ON public.platform_rules FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert platform_rules"
ON public.platform_rules FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update platform_rules"
ON public.platform_rules FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete platform_rules"
ON public.platform_rules FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create updated_at trigger function if not exists
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Triggers for updated_at
CREATE TRIGGER update_content_bank_updated_at
BEFORE UPDATE ON public.content_bank
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_global_rules_updated_at
BEFORE UPDATE ON public.global_rules
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_platform_rules_updated_at
BEFORE UPDATE ON public.platform_rules
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();