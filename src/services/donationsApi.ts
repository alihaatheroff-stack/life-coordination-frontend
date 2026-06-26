import { supabase } from "@/integrations/supabase/client";

export interface Campaign {
  id: string;
  user_id: string;
  type: string;
  title: string;
  story: string;
  goal_amount: number;
  current_amount: number;
  status: string;
  image_url: string | null;
  created_at: string;
}

export interface Donation {
  id: string;
  donor_id: string;
  amount: number;
  message: string | null;
  is_anonymous: boolean;
  created_at: string;
}

export interface ImpactStats {
  totalDonations: number;
  totalDonors: number;
  projectsFunded: number;
  goalsAchieved: number;
}

export interface UserDonationProgress {
  totalDonated: number;
  campaignsSupported: number;
  badge: string;
}

export interface CreateCampaignInput {
  type: string;
  title: string;
  story: string;
  goalAmount: string;
  imageUrl: string;
}

export interface DonationFormInput {
  amount: string;
  message: string;
  isAnonymous: boolean;
}

export async function completeDonationOnboarding(userId: string): Promise<{
  journeyError: Error | null;
  profileError: Error | null;
}> {
  const { error: journeyError } = await supabase
    .from("user_journey")
    .update({ is_complete: true })
    .eq("user_id", userId);

  const { error: profileError } = await supabase
    .from("profiles")
    .update({ status: "active" } as Record<string, unknown>)
    .eq("user_id", userId);

  return {
    journeyError: journeyError ? new Error(journeyError.message) : null,
    profileError: profileError ? new Error(profileError.message) : null,
  };
}

export async function fetchActiveCampaigns(): Promise<Campaign[]> {
  const { data, error } = await supabase
    .from("donation_campaigns")
    .select("*")
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function fetchCampaign(id: string): Promise<Campaign | null> {
  const { data, error } = await supabase
    .from("donation_campaigns")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function fetchCampaignDonations(campaignId: string): Promise<Donation[]> {
  const { data, error } = await supabase
    .from("donations")
    .select("*")
    .eq("campaign_id", campaignId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function submitDonation(
  campaignId: string,
  donorId: string,
  form: DonationFormInput,
  currentAmount: number
): Promise<void> {
  const amount = parseFloat(form.amount);

  const { error } = await supabase.from("donations").insert({
    campaign_id: campaignId,
    donor_id: donorId,
    amount,
    message: form.message || null,
    is_anonymous: form.isAnonymous,
  });

  if (error) throw error;

  const { error: updateError } = await supabase
    .from("donation_campaigns")
    .update({ current_amount: currentAmount + amount })
    .eq("id", campaignId);

  if (updateError) throw updateError;
}

export async function createCampaign(
  userId: string,
  form: CreateCampaignInput
): Promise<Campaign> {
  const { data, error } = await supabase
    .from("donation_campaigns")
    .insert({
      user_id: userId,
      type: form.type,
      title: form.title,
      story: form.story,
      goal_amount: parseFloat(form.goalAmount),
      image_url: form.imageUrl || null,
      status: "pending",
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function fetchImpactStats(): Promise<ImpactStats> {
  const { data: campaigns, error: campaignsError } = await supabase
    .from("donation_campaigns")
    .select("*");

  if (campaignsError) throw campaignsError;

  const { data: donations, error: donationsError } = await supabase
    .from("donations")
    .select("amount, donor_id");

  if (donationsError) throw donationsError;

  const totalDonations = donations?.reduce((sum, d) => sum + d.amount, 0) || 0;
  const uniqueDonors = new Set(donations?.map((d) => d.donor_id) || []).size;
  const projectsFunded =
    campaigns?.filter((c) => c.current_amount >= c.goal_amount).length || 0;

  return {
    totalDonations,
    totalDonors: uniqueDonors,
    projectsFunded,
    goalsAchieved: projectsFunded,
  };
}

export async function fetchUserDonationProgress(
  userId: string
): Promise<UserDonationProgress | null> {
  const { data: userDonations, error } = await supabase
    .from("donations")
    .select("amount, campaign_id")
    .eq("donor_id", userId);

  if (error) throw error;
  if (!userDonations) return null;

  const totalDonated = userDonations.reduce((sum, d) => sum + d.amount, 0);
  const campaignsSupported = new Set(userDonations.map((d) => d.campaign_id)).size;

  let badge = "Supporter";
  if (totalDonated >= 1000) badge = "Champion";
  else if (totalDonated >= 500) badge = "Partner";
  else if (totalDonated >= 100) badge = "Friend";

  return {
    totalDonated,
    campaignsSupported,
    badge,
  };
}
