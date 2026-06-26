import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ShoppingCart, Minus, Plus, Star } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { useProductDetail } from "@/hooks/useProductDetail";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    product,
    quantity,
    setQuantity,
    selectedImage,
    setSelectedImage,
    handleAddToCart,
  } = useProductDetail(id);

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const currentPrice = product.sale_price || product.price;
  const hasDiscount = product.sale_price !== null;
  const discountPercentage = hasDiscount
    ? Math.round(((product.price - product.sale_price!) / product.price) * 100)
    : 0;

  const allImages = [
    product.image_url,
    ...(product.gallery_images || [])
  ].filter(Boolean);

  return (
    <PageLayout>
      <div className="bg-background">
        {/* Breadcrumb */}
        <div className="border-b">
          <div className="container mx-auto px-4 py-4">
            <Button variant="ghost" onClick={() => navigate("/shop")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Shop
            </Button>
          </div>
        </div>

        {/* Product Detail */}
        <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Images */}
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <div className="aspect-square bg-muted relative">
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingCart className="h-24 w-24 text-muted-foreground" />
                  </div>
                )}
                
                {hasDiscount && (
                  <Badge className="absolute top-4 right-4 bg-destructive text-lg px-3 py-1">
                    -{discountPercentage}%
                  </Badge>
                )}
              </div>
            </Card>

            {/* Gallery Thumbnails */}
            {allImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {allImages.map((img, idx) => (
                  <Card
                    key={idx}
                    className={`cursor-pointer overflow-hidden border-2 transition-colors ${
                      selectedImage === img ? "border-primary" : "border-transparent"
                    }`}
                    onClick={() => setSelectedImage(img)}
                  >
                    <div className="aspect-square bg-muted">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {product.is_featured && (
                <Badge variant="secondary" className="mb-3">
                  <Star className="h-3 w-3 mr-1" />
                  Featured Product
                </Badge>
              )}
              
              <h1 className="text-4xl font-bold">{product.name}</h1>
              
              {product.sku && (
                <p className="text-sm text-muted-foreground mt-2">SKU: {product.sku}</p>
              )}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-primary">
                ${currentPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-2xl line-through text-muted-foreground">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div>
              {product.stock_quantity > 0 ? (
                <Badge variant="outline" className="bg-green-500/10 text-green-700 border-green-500/20">
                  In Stock ({product.stock_quantity} available)
                </Badge>
              ) : (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <Card className="p-6">
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </Card>
            )}

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-6 font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                    disabled={quantity >= product.stock_quantity}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full text-lg"
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {product.stock_quantity === 0 ? "Out of Stock" : "Add to Cart"}
              </Button>
            </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ProductDetail;
