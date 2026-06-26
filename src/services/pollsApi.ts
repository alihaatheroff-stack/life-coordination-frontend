import { supabase } from "@/integrations/supabase/client";

export interface PollOption {
  id: string;
  option_text: string;
  vote_count: number;
}

export interface Poll {
  id: string;
  title: string;
  description: string;
  is_anonymous: boolean;
  is_multiple_choice: boolean;
  expires_at: string | null;
  total_votes: number;
  created_at: string;
  options: PollOption[];
  has_voted: boolean;
  user_votes: string[];
}

export interface NewPollInput {
  title: string;
  description: string;
  is_anonymous: boolean;
  is_multiple_choice: boolean;
  expires_at: string;
}

export async function fetchPolls(userId: string | null): Promise<Poll[]> {
  const { data: pollsData, error } = await supabase
    .from("polls")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return Promise.all((pollsData || []).map(async (poll) => {
    const { data: optionsData } = await supabase
      .from("poll_options")
      .select("*")
      .eq("poll_id", poll.id)
      .order("created_at");

    let userVotes: string[] = [];
    let hasVoted = false;

    if (userId) {
      const { data: votesData } = await supabase
        .from("poll_votes")
        .select("option_id")
        .eq("poll_id", poll.id)
        .eq("user_id", userId);

      userVotes = votesData?.map((v) => v.option_id) || [];
      hasVoted = userVotes.length > 0;
    }

    return {
      ...poll,
      options: optionsData || [],
      has_voted: hasVoted,
      user_votes: userVotes,
    };
  }));
}

export async function createPoll(
  userId: string,
  poll: NewPollInput,
  options: string[]
): Promise<void> {
  const { data: pollData, error: pollError } = await supabase
    .from("polls")
    .insert({
      ...poll,
      user_id: userId,
      expires_at: poll.expires_at || null,
    })
    .select()
    .single();

  if (pollError) throw pollError;

  const optionsToInsert = options.map((opt) => ({
    poll_id: pollData.id,
    option_text: opt,
  }));

  const { error: optionsError } = await supabase
    .from("poll_options")
    .insert(optionsToInsert);

  if (optionsError) throw optionsError;
}

export async function castPollVote(
  userId: string,
  pollId: string,
  optionId: string,
  isMultipleChoice: boolean,
  existingVotes: string[]
): Promise<void> {
  if (!isMultipleChoice && existingVotes.length > 0) {
    const { error: deleteError } = await supabase
      .from("poll_votes")
      .delete()
      .eq("poll_id", pollId)
      .eq("user_id", userId);

    if (deleteError) throw deleteError;
  }

  const { error } = await supabase
    .from("poll_votes")
    .insert({
      poll_id: pollId,
      option_id: optionId,
      user_id: userId,
    });

  if (error) throw error;
}
