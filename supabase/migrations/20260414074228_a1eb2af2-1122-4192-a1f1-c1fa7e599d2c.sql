
CREATE TABLE public.sticky_notes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  note_color TEXT NOT NULL DEFAULT '#FFF9C4',
  list_type TEXT NOT NULL DEFAULT 'plain',
  is_pinned BOOLEAN NOT NULL DEFAULT false,
  is_floating BOOLEAN NOT NULL DEFAULT false,
  is_expanded BOOLEAN NOT NULL DEFAULT false,
  position_x INTEGER NOT NULL DEFAULT 100,
  position_y INTEGER NOT NULL DEFAULT 100,
  timer_seconds INTEGER DEFAULT NULL,
  alarm_at TIMESTAMPTZ DEFAULT NULL,
  synced_to_journal BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.sticky_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own sticky notes"
  ON public.sticky_notes FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own sticky notes"
  ON public.sticky_notes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sticky notes"
  ON public.sticky_notes FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own sticky notes"
  ON public.sticky_notes FOR DELETE
  USING (auth.uid() = user_id);

CREATE TRIGGER update_sticky_notes_updated_at
  BEFORE UPDATE ON public.sticky_notes
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
