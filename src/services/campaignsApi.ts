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

export interface NewCampaignInput {
  type: string;
  title: string;
  story: string;
  goal_amount: string;
  image_url: string;
}

export async function fetchCampaign(id: string): Promise<Campaign> {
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

export async function createCampaign(userId: string, formData: NewCampaignInput): Promise<void> {
  const { error } = await supabase.from("donation_campaigns").insert({
    user_id: userId,
    type: formData.type,
    title: formData.title,
    story: formData.story,
    goal_amount: parseFloat(formData.goal_amount),
    image_url: formData.image_url || null,
    status: "pending",
  });

  if (error) throw error;
}
