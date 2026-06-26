import { useCallback, useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import {
  type MarketplaceCategory,
  type MarketplaceListing,
  fetchMarketplaceCategories,
  fetchMarketplaceListings,
} from "@/services/marketplaceApi";

export function useMarketplace() {
  const [listings, setListings] = useState<MarketplaceListing[]>([]);
  const [categories, setCategories] = useState<MarketplaceCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("latest");

  const loadCategories = useCallback(async () => {
    try {
      const data = await fetchMarketplaceCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  }, []);

  const loadListings = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchMarketplaceListings(selectedCategory, sortBy);
      setListings(data);
    } catch (error) {
      console.error("Error loading listings:", error);
      toast({ title: "Failed to load listings", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, sortBy]);

  useEffect(() => {
    void loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    void loadListings();
  }, [loadListings]);

  const filteredListings = listings.filter((listing) => {
    if (!searchQuery) return true;
    return (
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return {
    listings: filteredListings,
    categories,
    loading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
  };
}
