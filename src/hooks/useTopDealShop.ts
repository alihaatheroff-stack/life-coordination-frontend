import { useCallback, useEffect, useState } from "react";
import { type Product, fetchTopDealProducts } from "@/services/shopApi";

export function useTopDealShop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    try {
      const data = await fetchTopDealProducts(selectedCategory);
      setProducts(data);
      setFeaturedProducts(data.filter((p) => p.is_featured).slice(0, 4));
    } catch (error) {
      console.error("Error loading products:", error);
    }
  }, [selectedCategory]);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  return {
    products,
    featuredProducts,
    selectedCategory,
    setSelectedCategory,
  };
}
