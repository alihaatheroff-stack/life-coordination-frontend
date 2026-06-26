import { supabase } from "@/integrations/supabase/client";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sale_price: number | null;
  image_url: string;
  category_id: string;
  is_featured: boolean;
  stock_quantity: number;
  gallery_images?: string[] | null;
  sku?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface CartItem {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    sale_price: number | null;
    image_url: string;
    stock_quantity: number;
  };
}

export async function fetchProducts(categoryId?: string): Promise<Product[]> {
  let query = supabase.from("products").select("*");

  if (categoryId && categoryId !== "all") {
    query = query.eq("category_id", categoryId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

export async function fetchTopDealProducts(categoryId?: string | null): Promise<Product[]> {
  let query = supabase.from("products").select("*");

  if (categoryId) {
    query = query.eq("category_id", categoryId);
  }

  const { data, error } = await query.limit(20);
  if (error) throw error;
  return data || [];
}

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase.from("categories").select("*");
  if (error) throw error;
  return data || [];
}

export async function fetchProduct(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function fetchCartItems(): Promise<CartItem[]> {
  const { data, error } = await supabase
    .from("cart_items")
    .select(`
      id,
      quantity,
      product:products (
        id,
        name,
        price,
        sale_price,
        image_url,
        stock_quantity
      )
    `);

  if (error) throw error;
  return (data || []) as CartItem[];
}

export async function updateCartItemQuantity(
  itemId: string,
  quantity: number
): Promise<void> {
  const { error } = await supabase
    .from("cart_items")
    .update({ quantity })
    .eq("id", itemId);

  if (error) throw error;
}

export async function removeCartItem(itemId: string): Promise<void> {
  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("id", itemId);

  if (error) throw error;
}

export async function addToCart(
  userId: string,
  productId: string,
  quantity: number
): Promise<void> {
  const { error } = await supabase.from("cart_items").insert({
    user_id: userId,
    product_id: productId,
    quantity,
  });

  if (error) throw error;
}
