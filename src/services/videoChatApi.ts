import { supabase } from "@/integrations/supabase/client";
import { getCurrentUserId } from "@/services/messagesApi";

export { getCurrentUserId };

export async function fetchUserVerification(userId: string) {
  const { data } = await supabase
    .from("id_verifications")
    .select("*")
    .eq("user_id", userId)
    .eq("verification_status", "verified")
    .single();

  return data;
}
