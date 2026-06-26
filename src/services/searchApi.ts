import { supabase } from "@/integrations/supabase/client";

export interface SearchResults {
  aiAnswer: string | null;
  videos: unknown[];
  people: unknown[];
  services: unknown[];
  events: unknown[];
  posts: unknown[];
}

export async function invokeSearch(
  query: string,
  searchType: string,
  context: string
): Promise<SearchResults> {
  const { data, error } = await supabase.functions.invoke("search", {
    body: {
      query,
      searchType,
      context,
    },
  });

  if (error) throw error;
  return data;
}
