import { useCallback, useEffect, useState } from "react";
import {
  type Category,
  type Product,
  fetchCategories,
  fetchProducts,
} from "@/services/shopApi";

export function useShop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const loadProducts = useCallback(async () => {
    try {
      const data = await fetchProducts(selectedCategory);
      setProducts(data);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  }, [selectedCategory]);

  const loadCategories = useCallback(async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
    void loadCategories();
  }, [loadProducts, loadCategories]);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getDiscountPercentage = (price: number, salePrice: number) => {
    return Math.round(((price - salePrice) / price) * 100);
  };

  return {
    products: filteredProducts,
    categories,
    selectedCategory,
    setSelectedCategory,
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    getDiscountPercentage,
  };
}
