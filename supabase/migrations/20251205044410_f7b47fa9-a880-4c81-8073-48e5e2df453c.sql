-- Create extended user profiles table for comprehensive demographic capture
CREATE TABLE IF NOT EXISTS public.user_profiles_extended (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Identity Verification
  full_legal_name TEXT,
  date_of_birth DATE,
  government_id_type TEXT,
  government_id_url TEXT,
  secondary_id_type TEXT,
  secondary_id_url TEXT,
  
  -- Parental Consent (for under 18)
  is_minor BOOLEAN DEFAULT false,
  parent_guardian_name TEXT,
  parent_guardian_email TEXT,
  parent_guardian_phone TEXT,
  parental_consent_url TEXT,
  parental_consent_date TIMESTAMPTZ,
  
  -- Contact Information
  phone_number TEXT,
  physical_address TEXT,
  mailing_address TEXT,
  
  -- Demographics A-Z
  age_group TEXT CHECK (age_group IN ('infant', 'toddler', 'under_12', 'teen_13_17', 'young_adult', 'adult', 'elderly')),
  marital_status TEXT CHECK (marital_status IN ('single', 'married', 'separated', 'divorced', 'unsure', 'widowed')),
  family_status TEXT CHECK (family_status IN ('biological', 'adopted', 'fostered', 'orphanage', 'sanctuary', 'marginalized')),
  doctrine TEXT,
  denomination TEXT,
  maturity_level INTEGER CHECK (maturity_level >= 1 AND maturity_level <= 10) DEFAULT 1,
  economic_class TEXT CHECK (economic_class IN ('luxury', 'mid_class', 'economic_challenges', 'homeless', 'incarcerated')),
  current_state TEXT CHECK (current_state IN ('thriving', 'persevering', 'neutral', 'challenged')),
  spiritual_background TEXT CHECK (spiritual_background IN ('christian', 'jewish', 'muslim', 'buddhist', 'hindu', 'atheist', 'agnostic', 'exploring', 'other')),
  nationality TEXT,
  geographic_location TEXT,
  
  -- Bible Preferences
  preferred_bible_version TEXT,
  reading_style TEXT CHECK (reading_style IN ('visual', 'text_only', 'audio', 'mixed')),
  audio_bible_preferred BOOLEAN DEFAULT false,
  bible_familiarity INTEGER CHECK (bible_familiarity >= 1 AND bible_familiarity <= 10) DEFAULT 1,
  
  -- Perspective
  life_perspective TEXT CHECK (life_perspective IN ('childhood', 'adulthood')),
  intellect_level TEXT,
  
  -- Pledge Commitment
  pledge_level INTEGER CHECK (pledge_level >= 1 AND pledge_level <= 6) DEFAULT 1,
  pledge_accepted_at TIMESTAMPTZ,
  pledge_signature_url TEXT,
  
  -- Platform Preferences
  interested_platforms TEXT[] DEFAULT '{}',
  service_preference TEXT CHECK (service_preference IN ('online', 'in_person', 'both')),
  communication_preference TEXT CHECK (communication_preference IN ('email', 'phone', 'app', 'all')),
  
  -- WLB Category Ratings (1-10)
  wlb_faith_rating INTEGER CHECK (wlb_faith_rating >= 1 AND wlb_faith_rating <= 10),
  wlb_self_rating INTEGER CHECK (wlb_self_rating >= 1 AND wlb_self_rating <= 10),
  wlb_career_rating INTEGER CHECK (wlb_career_rating >= 1 AND wlb_career_rating <= 10),
  wlb_finance_rating INTEGER CHECK (wlb_finance_rating >= 1 AND wlb_finance_rating <= 10),
  wlb_family_rating INTEGER CHECK (wlb_family_rating >= 1 AND wlb_family_rating <= 10),
  wlb_relatives_rating INTEGER CHECK (wlb_relatives_rating >= 1 AND wlb_relatives_rating <= 10),
  wlb_acquaintances_rating INTEGER CHECK (wlb_acquaintances_rating >= 1 AND wlb_acquaintances_rating <= 10),
  wlb_advocate_rating INTEGER CHECK (wlb_advocate_rating >= 1 AND wlb_advocate_rating <= 10),
  wlb_environment_rating INTEGER CHECK (wlb_environment_rating >= 1 AND wlb_environment_rating <= 10),
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  registration_completed BOOLEAN DEFAULT false,
  registration_step INTEGER DEFAULT 1,
  
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE public.user_profiles_extended ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own extended profile"
  ON public.user_profiles_extended FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own extended profile"
  ON public.user_profiles_extended FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own extended profile"
  ON public.user_profiles_extended FOR UPDATE
  USING (auth.uid() = user_id);

-- Create index for faster lookups
CREATE INDEX idx_user_profiles_extended_user_id ON public.user_profiles_extended(user_id);

-- Create storage bucket for ID documents if not exists
INSERT INTO storage.buckets (id, name, public)
VALUES ('id-documents', 'id-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for ID documents
CREATE POLICY "Users can upload their own ID documents"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'id-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own ID documents"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'id-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create parental consent storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('parental-consent', 'parental-consent', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for parental consent
CREATE POLICY "Users can upload parental consent"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'parental-consent' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their parental consent"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'parental-consent' AND auth.uid()::text = (storage.foldername(name))[1]);