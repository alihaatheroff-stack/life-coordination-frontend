import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUserId } from "@/services/messagesApi";
import { type Product, addToCart, fetchProduct } from "@/services/shopApi";

export function useProductDetail(productId: string | undefined) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>("");

  const loadProduct = useCallback(async () => {
    if (!productId) return;

    try {
      const data = await fetchProduct(productId);
      if (data) {
        setProduct(data);
        setSelectedImage(data.image_url || "");
      }
    } catch (error) {
      console.error("Error loading product:", error);
    }
  }, [productId]);

  useEffect(() => {
    void loadProduct();
  }, [loadProduct]);

  const handleAddToCart = useCallback(async () => {
    if (!productId) return;

    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to add items to cart",
          variant: "destructive",
        });
        navigate("/auth");
        return;
      }

      await addToCart(userId, productId, quantity);

      toast({
        title: "Added to Cart",
        description: `${quantity} item(s) added to your cart`,
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast({
        title: "Failed to add to cart",
        variant: "destructive",
      });
    }
  }, [productId, quantity, navigate, toast]);

  return {
    product,
    quantity,
    setQuantity,
    selectedImage,
    setSelectedImage,
    handleAddToCart,
  };
}
