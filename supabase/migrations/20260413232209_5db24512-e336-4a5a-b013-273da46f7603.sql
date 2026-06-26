
CREATE TABLE public.field_tooltips (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  page_key TEXT NOT NULL,
  field_key TEXT NOT NULL,
  tooltip_text TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(page_key, field_key)
);

ALTER TABLE public.field_tooltips ENABLE ROW LEVEL SECURITY;

-- Anyone can read active tooltips
CREATE POLICY "Anyone can view active tooltips"
ON public.field_tooltips
FOR SELECT
USING (is_active = true);

-- Admins can manage tooltips
CREATE POLICY "Admins can insert tooltips"
ON public.field_tooltips
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update tooltips"
ON public.field_tooltips
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete tooltips"
ON public.field_tooltips
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Timestamp trigger
CREATE TRIGGER update_field_tooltips_updated_at
BEFORE UPDATE ON public.field_tooltips
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Seed initial registration tooltips
INSERT INTO public.field_tooltips (page_key, field_key, tooltip_text) VALUES
('registration', 'email', 'We''ll never share your email. Used for login and important updates.'),
('registration', 'age_group', 'Used to personalize content for your life stage.'),
('registration', 'marital_status', 'Helps us match you with relevant content and community.'),
('registration', 'doctrine', 'We respect your beliefs. Content will align with your tradition.'),
('registration', 'economic_class', 'Keeps guidance relevant to your situation. Private and optional.'),
('registration', 'maturity_level', 'Helps us tailor spiritual content to your journey.'),
('registration', 'current_state', 'Lets us understand where you are right now so we can help.'),
('registration', 'family_status', 'Helps connect you with the right family-oriented resources.'),
('registration', 'denomination', 'Used to align content with your specific tradition.'),
('registration', 'spiritual_background', 'Helps us understand your faith journey so far.');
