-- Add status column to profiles table for auto-approval feature
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS status text DEFAULT 'pending';

-- Add a comment explaining the column
COMMENT ON COLUMN public.profiles.status IS 'User account status: pending, active, suspended';