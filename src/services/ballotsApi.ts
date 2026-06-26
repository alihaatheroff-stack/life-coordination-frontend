import { supabase } from "@/integrations/supabase/client";

export interface Ballot {
  id: string;
  title: string;
  description: string;
  vote_type: string;
  status: string;
  is_anonymous: boolean;
  show_live_results: boolean;
  open_date: string | null;
  close_date: string | null;
  created_at: string;
  voter_rolls: Array<{ has_voted: boolean }>;
}

export interface NewBallotInput {
  title: string;
  description: string;
  vote_type: string;
  is_anonymous: boolean;
  show_live_results: boolean;
  allow_discussion: boolean;
  open_date: string;
  close_date: string;
}

export async function fetchActiveBallots(userId: string): Promise<Ballot[]> {
  const { data, error } = await supabase
    .from("ballots")
    .select(`
      *,
      voter_rolls!inner(has_voted)
    `)
    .eq("status", "active")
    .eq("voter_rolls.user_id", userId);

  if (error) throw error;
  return data || [];
}

export async function fetchMyBallots(userId: string): Promise<Ballot[]> {
  const { data, error } = await supabase
    .from("ballots")
    .select(`
      *,
      voter_rolls(has_voted)
    `)
    .eq("creator_id", userId);

  if (error) throw error;
  return data || [];
}

export async function createBallot(
  userId: string,
  formData: NewBallotInput,
  options: string[],
  status: "draft" | "active"
): Promise<void> {
  const optionsData = options.map((text, index) => ({
    id: index,
    text,
    votes: 0,
  }));

  const { error } = await supabase.from("ballots").insert([{
    creator_id: userId,
    title: formData.title,
    description: formData.description,
    vote_type: formData.vote_type as "single_choice" | "multiple_choice" | "ranked_choice" | "approval",
    options: optionsData,
    status,
    is_anonymous: formData.is_anonymous,
    show_live_results: formData.show_live_results,
    allow_discussion: formData.allow_discussion,
    open_date: formData.open_date || null,
    close_date: formData.close_date || null,
  }]);

  if (error) throw error;
}
