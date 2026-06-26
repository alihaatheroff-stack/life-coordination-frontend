import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import {
  type CartItem,
  fetchCartItems,
  removeCartItem,
  updateCartItemQuantity,
} from "@/services/shopApi";

export function useCart() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCart = useCallback(async () => {
    try {
      const data = await fetchCartItems();
      setCartItems(data);
    } catch (error) {
      console.error("Error loading cart:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const checkAuthAndLoadCart = async () => {
      const userId = await getCurrentUserId();
      if (!userId) {
        navigate("/auth");
        return;
      }
      void loadCart();
    };
    void checkAuthAndLoadCart();
  }, [navigate, loadCart]);

  const updateQuantity = useCallback(
    async (itemId: string, newQuantity: number) => {
      if (newQuantity < 1) return;

      try {
        await updateCartItemQuantity(itemId, newQuantity);
        void loadCart();
      } catch (error) {
        console.error("Error updating quantity:", error);
      }
    },
    [loadCart]
  );

  const removeItem = useCallback(
    async (itemId: string) => {
      try {
        await removeCartItem(itemId);
        toast({ title: "Item removed from cart" });
        void loadCart();
      } catch (error) {
        console.error("Error removing item:", error);
      }
    },
    [loadCart, toast]
  );

  const getItemPrice = (item: CartItem) => {
    return (item.product.sale_price || item.product.price) * item.quantity;
  };

  const subtotal = cartItems.reduce((sum, item) => sum + getItemPrice(item), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return {
    cartItems,
    loading,
    updateQuantity,
    removeItem,
    getItemPrice,
    subtotal,
    tax,
    total,
  };
}
