import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export { getCurrentUserId };

export interface Instructor {
  id: string;
  name: string;
  specializations: string[];
  bio: string;
  experience_years: number;
  rating: number;
  total_reviews: number;
  hourly_rate: number;
  certifications: string[];
}

export async function fetchInstructors(): Promise<Instructor[]> {
  const { data, error } = await supabase
    .from("instructors")
    .select("*")
    .order("rating", { ascending: false });

  if (error) throw error;
  return data || [];
}
