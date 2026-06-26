
CREATE TABLE public.user_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  display_name TEXT,
  profession TEXT,
  mission TEXT,
  age_range TEXT DEFAULT '26-35',
  gender TEXT DEFAULT 'Prefer not to say',
  match_preference TEXT DEFAULT 'Both',
  match_goals BOOLEAN NOT NULL DEFAULT true,
  match_mission BOOLEAN NOT NULL DEFAULT true,
  match_profession BOOLEAN NOT NULL DEFAULT true,
  match_story BOOLEAN NOT NULL DEFAULT false,
  match_journal BOOLEAN NOT NULL DEFAULT false,
  ai_chat_analysis BOOLEAN NOT NULL DEFAULT false,
  ai_journal_suggestions BOOLEAN NOT NULL DEFAULT true,
  ai_micro_actions BOOLEAN NOT NULL DEFAULT true,
  notif_email_reminders BOOLEAN NOT NULL DEFAULT true,
  notif_weekly_report BOOLEAN NOT NULL DEFAULT true,
  notif_reminder_time TEXT DEFAULT '08:00',
  subscription_plan TEXT NOT NULL DEFAULT 'free',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own settings" ON public.user_settings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own settings" ON public.user_settings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own settings" ON public.user_settings FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own settings" ON public.user_settings FOR DELETE USING (auth.uid() = user_id);

CREATE TRIGGER update_user_settings_updated_at BEFORE UPDATE ON public.user_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
