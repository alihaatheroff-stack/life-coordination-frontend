import { useEffect } from "react";
import { initSupabaseAuthSync } from "@/services/supabaseAuthSync";

/** Keeps Supabase auth in sync with the platform login session. */
export function SupabaseAuthBridge() {
  useEffect(() => initSupabaseAuthSync(), []);
  return null;
}
