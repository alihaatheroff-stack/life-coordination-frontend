import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const LC_API_BASE = Deno.env.get("LC_API_BASE_URL") ?? "https://api.lifecoordination.com/v1";

async function resolvePlatformUserId(req: Request): Promise<string | null> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;

  const token = authHeader.slice(7);
  if (!token) return null;

  try {
    const res = await fetch(`${LC_API_BASE}/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;

    const payload = JSON.parse(atob(token.split(".")[1] ?? ""));
    const userId = payload?.sub;
    return typeof userId === "string" && userId.length > 0 ? userId : null;
  } catch {
    return null;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const userId = await resolvePlatformUserId(req);
    if (!userId) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const body = await req.json();
    const action = body?.action as string;

    if (action === "list_documents") {
      const { data, error } = await supabase
        .from("documents")
        .select("id, title, content, updated_at, created_at, folder_id, owner_id")
        .eq("owner_id", userId)
        .order("updated_at", { ascending: false });

      if (error) throw error;
      return json({ documents: data ?? [] });
    }

    if (action === "get_document") {
      const { data, error } = await supabase
        .from("documents")
        .select("*")
        .eq("id", body.id)
        .eq("owner_id", userId)
        .single();

      if (error) throw error;
      return json({ document: data });
    }

    if (action === "create_document") {
      const { data, error } = await supabase
        .from("documents")
        .insert({
          title: body.title ?? "Untitled Document",
          content: body.content ?? { html: "", text: "" },
          owner_id: userId,
          folder_id: body.folder_id ?? null,
        })
        .select("id, title, content, updated_at, created_at, folder_id, owner_id")
        .single();

      if (error) throw error;
      return json({ document: data });
    }

    if (action === "update_document") {
      const { data, error } = await supabase
        .from("documents")
        .update({
          ...(body.title !== undefined ? { title: body.title } : {}),
          ...(body.content !== undefined ? { content: body.content } : {}),
          ...(body.folder_id !== undefined ? { folder_id: body.folder_id } : {}),
          last_edited_by: userId,
        })
        .eq("id", body.id)
        .eq("owner_id", userId)
        .select("id, title, content, updated_at, created_at, folder_id, owner_id")
        .single();

      if (error) throw error;
      return json({ document: data });
    }

    if (action === "create_folder") {
      const { data, error } = await supabase
        .from("folders")
        .insert({
          name: body.name ?? "New folder",
          user_id: userId,
          parent_folder_id: body.parent_folder_id ?? null,
        })
        .select("id")
        .single();

      if (error) throw error;
      return json({ folder: data });
    }

    if (action === "list_folder_documents") {
      const { data, error } = await supabase
        .from("documents")
        .select("id, content")
        .eq("owner_id", userId)
        .eq("folder_id", body.folder_id);

      if (error) throw error;
      return json({ documents: data ?? [] });
    }

    if (action === "delete_document") {
      const { error } = await supabase
        .from("documents")
        .delete()
        .eq("id", body.id)
        .eq("owner_id", userId);

      if (error) throw error;
      return json({ ok: true });
    }

    return json({ error: "Unknown action" }, 400);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return json({ error: message }, 500);
  }
});

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
