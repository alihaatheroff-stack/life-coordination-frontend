import { supabase } from "@/integrations/supabase/client";

export async function checkAdminRole(userId: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });

  if (error) throw error;
  return Boolean(data);
}

export async function logAdminAction(
  action: string,
  entityType: string,
  options?: { entityId?: string; details?: Record<string, unknown> }
): Promise<void> {
  const { error } = await supabase.from("admin_audit_log" as any).insert({
    action,
    entity_type: entityType,
    entity_id: options?.entityId,
    details: options?.details,
  });

  if (error) throw error;
}
