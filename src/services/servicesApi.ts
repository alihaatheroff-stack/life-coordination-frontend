import { supabase } from "@/integrations/supabase/client";

export interface ServiceRecord {
  id: string;
  title: string;
  description: string;
  specialty: string;
  price_starting: number;
  delivery_time_days: number;
  images: string[];
  professional_id: string;
}

export interface ProfessionalRecord {
  id: string;
  name: string;
  title: string;
  avatar_url: string;
  rating: number;
  total_reviews: number;
  location: string;
  verified: boolean;
}

export async function fetchService(id: string): Promise<ServiceRecord | null> {
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function fetchProfessional(
  id: string
): Promise<ProfessionalRecord | null> {
  const { data, error } = await supabase
    .from("professionals")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data;
}
