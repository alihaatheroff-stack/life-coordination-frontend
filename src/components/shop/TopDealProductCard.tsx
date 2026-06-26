import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    sale_price: number | null;
    image_url: string;
    is_featured?: boolean;
  };
}

export const TopDealProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();
  
  const discountPercent = product.sale_price
    ? Math.round(((product.price - product.sale_price) / product.price) * 100)
    : 0;

  return (
    <Card
      className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 border relative"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Discount Badge */}
      {discountPercent > 0 && (
        <Badge className="absolute top-2 left-2 z-10 bg-primary text-primary-foreground text-xs px-2 py-1">
          -{discountPercent}%
        </Badge>
      )}

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-md"
      >
        <Heart className="h-4 w-4" />
      </button>

      {/* Product Image */}
      <div className="aspect-square bg-muted overflow-hidden">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-4xl font-bold text-primary">TD</div>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-foreground line-clamp-2 mb-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          {product.sale_price ? (
            <>
              <span className="text-lg font-bold text-primary">
                ${product.sale_price.toFixed(2)}
              </span>
              <span className="text-sm line-through text-muted-foreground">
                ${product.price.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-lg font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};