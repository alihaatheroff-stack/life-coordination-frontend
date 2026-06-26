import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TopDealHeader } from "@/components/layout/TopDealHeader";
import { Footer } from "@/components/layout/Footer";
import { TopDealProductCard } from "@/components/shop/TopDealProductCard";
import { useTopDealShop } from "@/hooks/useTopDealShop";

const TopDealShop = () => {
  const { products, featuredProducts, selectedCategory, setSelectedCategory } = useTopDealShop();

  const categories = [
    "Baby & Kids",
    "Digital",
    "Digital & Electronics",
    "Fashion",
    "Fashion & Accessories",
    "Food & Restaurant",
    "Health Care",
    "Home & Living",
    "Spa & Massage",
    "Sport & Entertainment",
  ];

  return (
    <div className="min-h-screen bg-background">
      <TopDealHeader />

      <div className="container mx-auto px-4">
        <div className="flex gap-6 py-6">
          {/* Left Sidebar - Categories */}
          <div className="w-64 flex-shrink-0">
            <Card className="p-0 overflow-hidden sticky top-24">
              <div className="bg-primary text-primary-foreground px-6 py-3 font-bold">
                All Departments
              </div>
              {categories.map((category, idx) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                  className={`w-full text-left px-6 py-3 hover:bg-primary hover:text-primary-foreground transition-colors ${
                    idx !== categories.length - 1 ? 'border-b' : ''
                  } ${selectedCategory === category ? 'bg-primary text-primary-foreground font-semibold' : ''}`}
                >
                  {category}
                </button>
              ))}
              <button 
                onClick={() => setSelectedCategory(null)}
                className="w-full text-left px-6 py-3 text-primary font-semibold hover:bg-muted"
              >
                See All
              </button>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Hero Banner */}
            <div className="relative mb-6" style={{
              background: 'linear-gradient(135deg, #1a237e 0%, #4a148c 50%, #880e4f 100%)',
              minHeight: '400px',
              borderRadius: '8px'
            }}>
              <div className="p-8">
                <div className="grid grid-cols-3 gap-6">
                  {/* Main Banner */}
                  <div className="col-span-2">
                    <Card className="relative overflow-hidden h-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-8">
                      <div className="relative z-10">
                        <Badge className="bg-primary text-primary-foreground mb-4">
                          SUPER SEPTEMBER
                        </Badge>
                        <p className="text-sm mb-2">ELECTRONIC & APPLIANCES</p>
                        <h2 className="text-2xl font-bold mb-4">Join fellow and collect</h2>
                        
                        <div className="inline-block bg-accent text-accent-foreground px-6 py-4 mb-6">
                          <div className="flex items-baseline">
                            <span className="text-5xl font-bold">30</span>
                            <span className="text-3xl">%</span>
                          </div>
                          <p className="text-sm font-semibold">STOREWIDE VOUCHER</p>
                        </div>

                        <div className="space-y-2 mb-6">
                          <p className="text-sm">no minimum spend</p>
                          <p className="text-sm">+ free shipping</p>
                        </div>

                        <Button 
                          className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8"
                          onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
                        >
                          SHOP NOW
                        </Button>
                      </div>
                    </Card>
                  </div>

                  {/* Today's View */}
                  <div className="col-span-1">
                    <Card className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold">Today's View</h3>
                        <button className="text-xs text-primary">Wishlist &gt;</button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        {featuredProducts.slice(0, 4).map((product) => (
                          <div key={product.id} className="relative">
                            <div className="aspect-square bg-muted rounded overflow-hidden mb-2">
                              {product.image_url && (
                                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                              )}
                            </div>
                            {product.sale_price && (
                              <p className="text-primary font-bold text-sm">
                                ${product.sale_price.toFixed(2)}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>

                {/* Sale Badges Row */}
                <div className="mt-6 flex items-center justify-center gap-4 flex-wrap">
                  <Badge className="bg-primary text-primary-foreground px-4 py-2 text-sm">
                    SUPER SEPTEMBER
                  </Badge>
                  {[
                    { percent: 70, code: 'HPNY70' },
                    { percent: 50, code: 'HPNY50' },
                    { percent: 30, code: 'HPNY30' },
                    { percent: 10, code: 'HPNY10' },
                  ].map((sale) => (
                    <div key={sale.code} className="border-2 border-white rounded-full px-6 py-3 text-white">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold">SALE {sale.percent}</span>
                        <span className="text-xs">%</span>
                      </div>
                      <div className="text-xs mt-1">
                        CODE <span className="bg-accent px-1 rounded">{sale.code}</span>
                      </div>
                    </div>
                  ))}
                  <Badge variant="destructive" className="font-bold px-4 py-2">
                    Explore now
                  </Badge>
                </div>
              </div>
            </div>

            {/* Promotional Banners */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-r from-green-400 to-teal-500 rounded-lg p-6 text-white">
                <h3 className="text-2xl font-bold">GAMING WEEK</h3>
                <p>Up to 40% OFF</p>
              </div>
              <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-lg p-6 text-white flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-3xl font-black">CYBER MONDAY</h3>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg p-6 text-white">
                <h3 className="text-2xl font-bold">BRAND WEEK SALE</h3>
                <p>UP TO 75% OFF!</p>
              </div>
            </div>

            {/* Deal Of The Day */}
            <Card className="p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Deal Of The Day</h2>
                <p className="text-sm text-muted-foreground">
                  Score up to 80% OFF while these deals last
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {products.slice(0, 5).map((product) => (
                  <TopDealProductCard key={product.id} product={product} />
                ))}
              </div>
            </Card>

            {/* Top 100 Products */}
            <Card className="p-6 mb-6">
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold">Top 100</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Digital & Electronics</Button>
                  <Button variant="ghost" size="sm">Fashion & Accessories</Button>
                  <Button variant="ghost" size="sm">Handbags & Wallets</Button>
                  <Button variant="ghost" size="sm">Sport & Entertainment</Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {products.slice(0, 15).map((product) => (
                  <TopDealProductCard key={product.id} product={product} />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TopDealShop;
