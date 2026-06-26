import { supabase } from "@/integrations/supabase/client";

export interface SeededPSP {
  email: string;
  professional_id: string;
}

export async function seedSamplePSPs(): Promise<{
  message: string;
  psps: SeededPSP[];
}> {
  const { data, error } = await supabase.functions.invoke("seed-sample-psps");

  if (error) throw error;
  return {
    message: data.message,
    psps: data.psps || [],
  };
}
