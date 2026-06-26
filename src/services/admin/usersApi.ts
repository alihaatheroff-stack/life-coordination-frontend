import { supabase } from "@/integrations/supabase/client";
import { logAdminAction } from "./adminApi";

export interface UserProfile {
  id: string;
  user_id: string;
  email: string;
  primary_role: string;
  created_at: string;
  last_activity: string;
  roles?: string[];
}

export async function fetchUsersWithRoles(): Promise<UserProfile[]> {
  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  if (profilesError) throw profilesError;

  return Promise.all(
    (profiles || []).map(async (profile) => {
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", profile.user_id);

      return {
        ...profile,
        roles: roles?.map((r) => r.role) || [],
      };
    })
  );
}

export async function assignUserRole(
  userId: string,
  role: string
): Promise<void> {
  const { error } = await supabase.from("user_roles").insert({
    user_id: userId,
    role: role as any,
  });

  if (error) throw error;

  await logAdminAction(`Assigned ${role} role to user`, "user", {
    entityId: userId,
  });
}
