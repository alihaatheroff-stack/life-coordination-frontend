import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, MapPin, ChevronLeft, ChevronRight, Star, Users, 
  CheckCircle, Briefcase, TrendingUp, Shield, Clock,
  Package, Dog, ShoppingBasket, Sparkles, Car, Bike, Home, Scissors,
  Laptop, Wrench, Camera, GraduationCap, Heart, Leaf
} from "lucide-react";

const LifeLeverage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const heroSlides = [
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&h=800&fit=crop",
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&h=800&fit=crop",
    "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1600&h=800&fit=crop",
  ];

  const categories = [
    { 
      name: "Minor Delivery", 
      tagline: "Pedal-Powered Delivery",
      icon: Package,
      image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=300&fit=crop",
      slug: "delivery",
      color: "from-orange-500/80"
    },
    { 
      name: "Pet Care", 
      tagline: "Reliable pet care services",
      icon: Dog,
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
      slug: "pet-care",
      color: "from-amber-500/80"
    },
    { 
      name: "Grocery", 
      tagline: "Fresh Groceries, Delivered to Your Doorstep.",
      icon: ShoppingBasket,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop",
      slug: "grocery",
      color: "from-green-500/80"
    },
    { 
      name: "Beauty", 
      tagline: "Where Beauty Meets Confidence!",
      icon: Sparkles,
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop",
      slug: "beauty",
      color: "from-pink-500/80"
    },
    { 
      name: "Auto Detailing", 
      tagline: "Revive Your Ride, Shine Inside and Out!",
      icon: Car,
      image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=400&h=300&fit=crop",
      slug: "auto-detailing",
      color: "from-blue-500/80"
    },
    { 
      name: "FaithRiders", 
      tagline: "Ride Your Way, Comfort Every Mile!",
      icon: Bike,
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop",
      slug: "rideshare",
      color: "from-purple-500/80"
    },
    { 
      name: "Home Care", 
      tagline: "A Clean Home, A Clear Mind!",
      icon: Home,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
      slug: "home-care",
      color: "from-teal-500/80"
    },
    { 
      name: "Lawn & Garden", 
      tagline: "Your Lawn, Our Passion!",
      icon: Leaf,
      image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400&h=300&fit=crop",
      slug: "lawn-garden",
      color: "from-emerald-500/80"
    },
    { 
      name: "Tech Support", 
      tagline: "Tech Problems? We've Got Solutions!",
      icon: Laptop,
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=300&fit=crop",
      slug: "tech-support",
      color: "from-indigo-500/80"
    },
    { 
      name: "Handyman", 
      tagline: "Fix It Right, Every Time!",
      icon: Wrench,
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop",
      slug: "handyman",
      color: "from-slate-500/80"
    },
  ];

  const scrollCategories = (direction: "left" | "right") => {
    if (categoryScrollRef.current) {
      const scrollAmount = 320;
      categoryScrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (location) params.set("location", location);
    navigate(`/work/services?${params.toString()}`);
  };

  return (
    <PageLayout>
      {/* Hero Section with Overlapping Categories */}
      <section className="relative w-full">
        {/* Hero Background - 16:9 aspect ratio */}
        <div className="relative w-full aspect-video max-h-[80vh] overflow-hidden">
          {/* Background Slideshow - Landscape 16:9 */}
          <div className="absolute inset-0">
            <img 
              src={heroSlides[currentSlide]} 
              alt="Service providers"
              className="w-full h-full object-cover transition-opacity duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />
          </div>

          {/* Slide Navigation Arrows */}
          <button 
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
            className="absolute left-4 top-1/3 -translate-y-1/2 z-20 p-3 bg-background/20 backdrop-blur-sm rounded-full hover:bg-background/40 transition-colors"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>
          <button 
            onClick={() => setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1))}
            className="absolute right-4 top-1/3 -translate-y-1/2 z-20 p-3 bg-background/20 backdrop-blur-sm rounded-full hover:bg-background/40 transition-colors"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>

          {/* Search Card - Centered in upper portion */}
          <div className="absolute inset-x-0 top-4 md:top-8 flex items-start justify-center z-10 px-4">
            <Card className="w-full max-w-3xl p-4 md:p-6 bg-background/95 backdrop-blur-md shadow-2xl">
              <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-center mb-2">
                Need Help? Find<br />
                <span className="text-primary">Service Providers</span> around you!
              </h1>
              <p className="text-center text-muted-foreground mb-3 md:mb-4 max-w-xl mx-auto text-xs md:text-sm">
                Find trusted professionals for cleaning, repairs, tutoring, dog walking, and more.
              </p>

              {/* Search Bar */}
              <div className="flex flex-col md:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Ex. Transport delivery, Home duties..."
                    className="pl-10 h-10 md:h-12 text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter address, City, state or zip"
                    className="pl-10 h-10 md:h-12 text-sm"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Button size="lg" className="h-10 md:h-12 px-6" onClick={handleSearch}>
                  Search
                </Button>
              </div>
            </Card>
          </div>

          {/* Slide Dots */}
          <div className="absolute bottom-[90px] md:bottom-[110px] left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide ? "bg-white w-6" : "bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Service Categories Carousel - Landscape thumbnails at bottom of hero */}
          <div className="absolute bottom-2 md:bottom-4 left-0 right-0 z-30">
            <div className="relative">
              {/* Left Arrow */}
              <button 
                onClick={() => scrollCategories("left")}
                className="absolute left-1 md:left-4 top-1/2 -translate-y-1/2 z-10 p-1.5 md:p-2 bg-background/90 shadow-lg rounded-full hover:bg-background transition-colors"
              >
                <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
              </button>

              {/* Categories Scroll Container - Landscape 16:9 thumbnails */}
              <div 
                ref={categoryScrollRef}
                className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide px-10 md:px-16 scroll-smooth"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
              {categories.map((category) => (
                <Card
                  key={category.slug}
                  className="flex-shrink-0 w-[140px] md:w-[200px] lg:w-[240px] aspect-video group cursor-pointer overflow-hidden relative shadow-xl border-0 rounded-lg"
                  onClick={() => navigate(`/work/services/browse?category=${category.slug}`)}
                >
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} via-black/40 to-transparent`} />
                  <div className="relative h-full p-2 md:p-3 flex flex-col justify-end text-white">
                    <h3 className="font-bold text-xs md:text-sm lg:text-base leading-tight drop-shadow-md">{category.name}</h3>
                    <p className="text-[10px] md:text-xs text-white/90 line-clamp-1 mt-0.5 drop-shadow-md">{category.tagline}</p>
                  </div>
                </Card>
              ))}
              </div>

              {/* Right Arrow */}
              <button 
                onClick={() => scrollCategories("right")}
                className="absolute right-1 md:right-4 top-1/2 -translate-y-1/2 z-10 p-1.5 md:p-2 bg-background/90 shadow-lg rounded-full hover:bg-background transition-colors"
              >
                <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">How Life Leverage Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get help in 3 simple steps. Fast, reliable, and faith-centered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">1. Search & Find</h3>
            <p className="text-sm text-muted-foreground">
              Enter what you need and your location. Browse trusted providers nearby.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">2. Compare & Connect</h3>
            <p className="text-sm text-muted-foreground">
              Review ratings, prices, and availability. Chat directly with providers.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">3. Book & Done</h3>
            <p className="text-sm text-muted-foreground">
              Book instantly, track arrival in real-time, and pay securely.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">5,000+</p>
              <p className="text-muted-foreground">Service Providers</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">50K+</p>
              <p className="text-muted-foreground">Jobs Completed</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">4.9</p>
              <div className="flex items-center justify-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-muted-foreground">Avg Rating</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">15min</p>
              <p className="text-muted-foreground">Avg Response Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Become a Tasker CTA */}
      <section className="container mx-auto px-4 py-16">
        <Card className="p-8 md:p-12 bg-gradient-to-r from-primary/10 via-primary/5 to-background border-primary/20 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Briefcase className="w-3 h-3 mr-1" /> Earn Extra Income
            </Badge>
            <h2 className="text-3xl font-bold mb-4">Become a Service Provider</h2>
            <p className="text-muted-foreground mb-6">
              Join our faith-centered community of service providers. Set your own hours, 
              choose your services, and earn money helping others in your community.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>Verified Platform</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span>Flexible Hours</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span>Grow Your Business</span>
              </div>
            </div>
            <Button size="lg" onClick={() => navigate("/create-psp-profile")}>
              Get Started Today
            </Button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=400&fit=crop"
              alt="Service provider"
              className="h-full w-full object-cover"
            />
          </div>
        </Card>
      </section>

      {/* Trust Badges */}
      <section className="container mx-auto px-4 pb-16">
        <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <span className="text-sm">Verified Providers</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            <span className="text-sm">Community Reviewed</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm">Secure Payments</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            <span className="text-sm">Faith-Centered</span>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default LifeLeverage;
