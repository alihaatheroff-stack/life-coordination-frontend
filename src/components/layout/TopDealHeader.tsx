import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, User, Search, Menu, Heart, ChevronDown, Package } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";

export const TopDealHeader = () => {
  const navigate = useNavigate();
  const { isAuthenticated: loggedIn } = useAuth();
  const cartCount = 0;
  return <header className="sticky top-0 z-50">
      {/* Top Bar - Gray - Track Order/Language/Currency Only */}
      <div className="bg-muted border-b">
        
      </div>

      {/* Main Header - White */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0">
              <div className="text-3xl font-black text-primary tracking-tight">
                TOPDEAL
                <span className="text-xs align-super bg-primary text-primary-foreground px-1 rounded">®</span>
              </div>
            </Link>

            {/* Search Bar - Centered */}
            <div className="flex-1 max-w-2xl mx-auto">
              <div className="relative">
                <Input placeholder="Search Item..." className="pr-12 rounded-full border-2 h-11" />
                <Button size="icon" className="absolute right-0 top-0 h-11 w-11 rounded-full">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-6 flex-shrink-0">
              {/* Favorites */}
              <button className="flex flex-col items-center text-foreground hover:text-primary transition-colors">
                <Heart className="h-6 w-6" />
                <span className="text-xs mt-1">Favorites</span>
              </button>

              {/* Login */}
              <button onClick={() => navigate(loggedIn ? "/dashboard" : "/auth")} className="flex flex-col items-center text-foreground hover:text-primary transition-colors">
                <User className="h-6 w-6" />
                <span className="text-xs mt-1">Login</span>
              </button>

              {/* Cart */}
              <button onClick={() => navigate("/cart")} className="flex flex-col items-center text-foreground hover:text-primary transition-colors relative">
                <ShoppingCart className="h-6 w-6" />
                <span className="text-xs mt-1">My Cart</span>
                {cartCount > 0 && <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {cartCount}
                  </Badge>}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Promotional Banner with Track Order/Language/Currency */}
      <div className="bg-muted border-b">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-xs">
            <p className="text-muted-foreground">
              Get an extra 10% off or more on select items with Member Pricing. Join now, it's free!
            </p>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                <Package className="h-3 w-3" />
                Track Order
              </button>
              <button className="text-muted-foreground hover:text-foreground">
                English
              </button>
              <button className="text-muted-foreground hover:text-foreground">
                USD
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar - Navy Blue */}
      <div className="bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6">
            {/* All Departments Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button className="bg-primary hover:bg-primary-hover text-primary-foreground h-12 px-6 rounded-none font-semibold">
                  <Menu className="h-4 w-4 mr-2" />
                  All Departments
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0 z-[100]">
                <div className="bg-card h-full overflow-y-auto">
                  <div className="p-4 border-b">
                    <h3 className="font-bold text-lg">All Departments</h3>
                  </div>
                  <nav className="p-0">
                    {["Baby & Kids", "Digital", "Digital & Electronics", "Fashion", "Fashion & Accessories", "Food & Restaurant", "Health Care", "Home & Living", "Spa & Massage", "Sport & Entertainment", "Travel"].map(category => <Link key={category} to={`/shop?category=${category}`} className="block px-6 py-3 hover:bg-muted border-b transition-colors">
                        {category}
                      </Link>)}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>

            {/* Main Navigation */}
            <nav className="flex items-center gap-6 h-12">
              <Link to="/" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
                Home
                <Badge className="bg-accent text-accent-foreground text-[10px] px-1.5 py-0">
                  Hot
                </Badge>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1 h-auto px-2">
                    Shop <ChevronDown className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-popover z-50">
                  <DropdownMenuItem onClick={() => navigate("/shop")}>
                    All Products
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/shop?featured=true")}>
                    Featured
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Link to="/shop" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1">
                Promotions
                <Badge className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0">
                  Hot
                </Badge>
              </Link>
              <Link to="/community" className="text-sm font-medium hover:text-primary transition-colors">
                Blog
              </Link>
              <Link to="/platforms" className="text-sm font-medium hover:text-primary transition-colors">
                Pages
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>;
};