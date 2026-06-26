import { useState } from "react";

export function useNews() {
  const [activeCategory, setActiveCategory] = useState("for-you");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  return {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    showSearch,
    setShowSearch,
  };
}
