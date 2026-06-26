import { supabase } from "@/integrations/supabase/client";

export interface FreelanceGig {
  id: string;
  title: string;
  description: string;
  budget: number;
  timeline: string;
  status: string;
  location: string;
  is_remote: boolean;
  created_at: string;
}

export async function fetchOpenFreelanceGigs(): Promise<FreelanceGig[]> {
  const { data, error } = await supabase
    .from("freelance_gigs")
    .select("*")
    .eq("status", "open")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) throw error;
  return data || [];
}
