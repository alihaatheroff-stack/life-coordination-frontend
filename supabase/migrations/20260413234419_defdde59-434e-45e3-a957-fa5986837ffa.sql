CREATE TABLE public.faq_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.faq_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active FAQ items"
ON public.faq_items FOR SELECT
USING (is_active = true);

CREATE POLICY "Admins can manage FAQ items"
ON public.faq_items FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Seed with existing questions
INSERT INTO public.faq_items (slug, question, answer, sort_order) VALUES
('age-group', 'Age Group — Why do you ask for my age group?', 'Used to personalize content for your life stage. We tailor recommendations, community matches, and resources based on where you are in life.', 1),
('bible-familiarity', 'Bible Familiarity — Why do you ask about my Bible knowledge?', 'Helps us suggest the right level of Bible study content — from beginner-friendly introductions to deeper theological studies.', 2),
('bible-version', 'Bible Version — Why do you ask for a preferred Bible version?', 'We''ll default to your preferred translation across all platforms so you always see Scripture in the version you''re most comfortable with.', 3),
('how-to-contribute', 'Contributing — How can I contribute or support?', 'You can contribute by participating in communities, sharing feedback, volunteering, or donating. Visit our Donate or Pledge pages to support the mission financially.', 4),
('current-state', 'Current Life State — Why do you ask where I am right now?', 'Lets us understand where you are right now so we can provide relevant guidance, devotionals, and community connections that match your season of life.', 5),
('date-of-birth', 'Date of Birth — Why do you need my date of birth?', 'Required for age verification and to ensure you receive age-appropriate content across all platforms.', 6),
('denomination', 'Denomination — Why do you ask for my denomination?', 'Used to align content with your specific tradition. Whether you''re Baptist, Catholic, Methodist, or non-denominational, we respect your path.', 7),
('doctrine', 'Doctrine — Why do you ask about my doctrine?', 'We respect your beliefs. Content will align with your tradition so you receive guidance that resonates with your faith perspective.', 8),
('economic-class', 'Economic Class — Why do you ask about my economic situation?', 'Keeps guidance relevant to your situation. This is private and optional — it helps us recommend appropriate financial resources and community support.', 9),
('why-email-needed', 'Email — Why do you need my email?', 'Your email is used for login, password recovery, and important updates about your account. We never share your email with third parties.', 10),
('family-status', 'Family Status — Why do you ask about my family?', 'Helps connect you with the right family-oriented resources — whether you''re single, married, a parent, or caring for extended family.', 11),
('is-it-free', 'Free Usage — Is Life Coordination free to use?', 'Many features and platforms are free. Some premium or specialized services may have fees. Check each platform or service for specific pricing.', 12),
('how-to-get-started', 'Getting Started — How do I get started?', 'Create an account to access the Life Coordination dashboard. From there you can explore platforms, set up your spiritual journey, join communities, and connect with others.', 13),
('who-to-contact', 'Help — Who can I contact for help?', 'Use the in-app messaging, check the Help or Support sections within each platform, or reach out through the Contact or Communications area.', 14),
('maturity-level', 'Maturity Level — Why do you ask about spiritual maturity?', 'Helps us tailor spiritual content to your journey — from new believers to mature faith leaders, so the depth is always right for you.', 15),
('full-name', 'Name — Why do you need my full legal name?', 'Your legal name is used for identity verification purposes and to ensure the security and authenticity of our community.', 16),
('nationality', 'Nationality — Why do you ask for my nationality?', 'Helps us connect you with local resources, community groups, and region-specific content and events.', 17),
('marital-status', 'Marital Status — Why do you ask about my marital status?', 'Helps us match you with relevant content and community — from singles groups to marriage enrichment resources.', 18),
('password', 'Password — Why do I need a strong password?', 'Choose a strong password to keep your account secure. We recommend a mix of letters, numbers, and special characters.', 19),
('phone', 'Phone — Why do you ask for my phone number?', 'Optional. Used for account recovery and notifications. We will never share your phone number or use it for marketing.', 20),
('spiritual-background', 'Spiritual Background — Why do you ask about my faith journey?', 'Helps us understand your faith journey so far — whether you''re exploring, returning to faith, or have been a lifelong believer.', 21),
('what-is-life-coordination', 'What is Life Coordination?', 'Life Coordination is a faith-centered ecosystem of platforms designed to unite Christians, support spiritual growth, and provide alternatives to secular digital services.', 22);