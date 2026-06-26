import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { type SearchResults, invokeSearch } from "@/services/searchApi";

const emptyResults: SearchResults = {
  aiAnswer: null,
  videos: [],
  people: [],
  services: [],
  events: [],
  posts: [],
};

export function useSearch() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [searchTypes, setSearchTypes] = useState(searchParams.get("types") || "");
  const [isSearching, setIsSearching] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [results, setResults] = useState<SearchResults>(emptyResults);
  const { toast } = useToast();

  const handleSearch = useCallback(async (searchQuery?: string, types?: string) => {
    const q = searchQuery || query;
    if (!q.trim()) return;

    setIsSearching(true);
    try {
      const data = await invokeSearch(q, activeTab, types || searchTypes);
      setResults(data);
    } catch (error) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: "Unable to complete search. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  }, [query, activeTab, searchTypes, toast]);

  useEffect(() => {
    const urlQuery = searchParams.get("q");
    const urlTypes = searchParams.get("types");

    if (urlQuery) {
      setQuery(urlQuery);
      setSearchTypes(urlTypes || "");
      void handleSearch(urlQuery, urlTypes || "");
    }
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      void handleSearch();
    }
  }, [handleSearch]);

  return {
    query,
    setQuery,
    searchTypes,
    isSearching,
    activeTab,
    setActiveTab,
    results,
    handleSearch,
    handleKeyPress,
  };
}
