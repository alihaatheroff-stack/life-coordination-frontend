import { supabase } from "@/integrations/supabase/client";

export interface MarketplaceCategory {
  id: string;
  name: string;
  icon: string;
}

export interface MarketplaceListing {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  type: string;
  images: unknown;
  status: string;
  view_count: number;
  seller_id: string;
  profile?: {
    email: string | null;
  };
  category?: {
    name: string;
    icon: string;
  };
}

export async function fetchMarketplaceCategories(): Promise<MarketplaceCategory[]> {
  const { data, error } = await supabase
    .from("marketplace_categories")
    .select("*")
    .order("name");

  if (error) throw error;
  return data || [];
}

export async function fetchMarketplaceListings(
  selectedCategory: string | null,
  sortBy: string
): Promise<MarketplaceListing[]> {
  let query = supabase
    .from("marketplace_listings")
    .select("*, category:marketplace_categories(name, icon)")
    .eq("status", "active");

  if (selectedCategory) {
    query = query.eq("category_id", selectedCategory);
  }

  if (sortBy === "latest") {
    query = query.order("created_at", { ascending: false });
  } else if (sortBy === "price_low") {
    query = query.order("price", { ascending: true });
  } else if (sortBy === "price_high") {
    query = query.order("price", { ascending: false });
  }

  const { data, error } = await query;
  if (error) throw error;

  const sellerIds = [...new Set(data?.map((l) => l.seller_id))];
  const { data: profilesData } = await supabase
    .from("profiles")
    .select("user_id, email")
    .in("user_id", sellerIds);

  const profileMap = new Map(profilesData?.map((p) => [p.user_id, p]) || []);

  return (data || []).map((listing) => ({
    ...listing,
    profile: profileMap.get(listing.seller_id),
  }));
}
