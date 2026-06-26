import { supabase } from "@/integrations/supabase/client";

export interface Devotional {
  id: string;
  title: string;
  date: string;
  type: "daily" | "weekly";
  state: string;
  topic: string;
  bible_verse: string;
  message: string;
}

export async function fetchDevotionals(): Promise<Devotional[]> {
  const { data, error } = await supabase
    .from("devotionals")
    .select("*")
    .order("date", { ascending: false });

  if (error) throw error;
  return (data || []) as Devotional[];
}

export async function fetchDevotional(id: string): Promise<Devotional | null> {
  const { data, error } = await supabase
    .from("devotionals")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data as Devotional;
}
