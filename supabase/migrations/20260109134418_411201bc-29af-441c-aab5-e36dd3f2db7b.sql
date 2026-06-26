-- Create user_journey table for questionnaire wizard
CREATE TABLE public.user_journey (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  current_step INTEGER NOT NULL DEFAULT 1,
  responses JSONB NOT NULL DEFAULT '{}',
  is_complete BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_journey ENABLE ROW LEVEL SECURITY;

-- Users can only access their own journey
CREATE POLICY "Users can view their own journey"
ON public.user_journey
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own journey"
ON public.user_journey
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own journey"
ON public.user_journey
FOR UPDATE
USING (auth.uid() = user_id);

-- Create trigger for updated_at
CREATE TRIGGER update_user_journey_updated_at
BEFORE UPDATE ON public.user_journey
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();