import { useState, useRef } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Clock, DollarSign, MapPin, Briefcase, Search, ChevronLeft, ChevronRight,
  Star, Users, CheckCircle, Shield, TrendingUp, Code, Palette, PenTool,
  Video, Music, FileText, Globe, Database, Smartphone, Camera, Megaphone,
  BarChart3, Headphones
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useFreelance } from "@/hooks/useFreelance";

const WorkFreelance = () => {
  const navigate = useNavigate();
  const { gigs, loading } = useFreelance();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const heroSlides = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&h=900&fit=crop",
  ];

  const categories = [
    { 
      name: "Web Development", 
      tagline: "Build Amazing Websites",
      icon: Code,
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=225&fit=crop",
      slug: "web-development",
      color: "from-blue-600/80"
    },
    { 
      name: "Graphic Design", 
      tagline: "Creative Visual Solutions",
      icon: Palette,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=225&fit=crop",
      slug: "graphic-design",
      color: "from-pink-600/80"
    },
    { 
      name: "Content Writing", 
      tagline: "Words That Convert",
      icon: PenTool,
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=225&fit=crop",
      slug: "writing",
      color: "from-amber-600/80"
    },
    { 
      name: "Video Editing", 
      tagline: "Professional Video Production",
      icon: Video,
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=225&fit=crop",
      slug: "video",
      color: "from-red-600/80"
    },
    { 
      name: "Music & Audio", 
      tagline: "Sound That Inspires",
      icon: Music,
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=225&fit=crop",
      slug: "music",
      color: "from-purple-600/80"
    },
    { 
      name: "Translation", 
      tagline: "Break Language Barriers",
      icon: Globe,
      image: "https://images.unsplash.com/photo-1451226428352-cf66bf8a0317?w=400&h=225&fit=crop",
      slug: "translation",
      color: "from-teal-600/80"
    },
    { 
      name: "Data Entry", 
      tagline: "Accurate & Efficient",
      icon: Database,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop",
      slug: "data-entry",
      color: "from-slate-600/80"
    },
    { 
      name: "Mobile Apps", 
      tagline: "iOS & Android Development",
      icon: Smartphone,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=225&fit=crop",
      slug: "mobile",
      color: "from-green-600/80"
    },
    { 
      name: "Photography", 
      tagline: "Capture Every Moment",
      icon: Camera,
      image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=225&fit=crop",
      slug: "photography",
      color: "from-orange-600/80"
    },
    { 
      name: "Marketing", 
      tagline: "Grow Your Brand",
      icon: Megaphone,
      image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400&h=225&fit=crop",
      slug: "marketing",
      color: "from-indigo-600/80"
    },
    { 
      name: "Analytics", 
      tagline: "Data-Driven Insights",
      icon: BarChart3,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop",
      slug: "analytics",
      color: "from-cyan-600/80"
    },
    { 
      name: "Virtual Assistant", 
      tagline: "Remote Support Services",
      icon: Headphones,
      image: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400&h=225&fit=crop",
      slug: "virtual-assistant",
      color: "from-rose-600/80"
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
    navigate(`/work/freelance?${params.toString()}`);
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
              alt="Freelance professionals"
              className="w-full h-full object-cover transition-opacity duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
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
                Find Top<br />
                <span className="text-primary">Remote Freelancers</span>
              </h1>
              <p className="text-center text-muted-foreground mb-3 md:mb-4 max-w-xl mx-auto text-xs md:text-sm">
                Connect with skilled professionals worldwide. Get your projects done right.
              </p>

              {/* Search Bar */}
              <div className="flex flex-col md:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Ex. Web design, Video editing, Writing..."
                    className="pl-10 h-10 md:h-12 text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Button size="lg" className="h-10 md:h-12 px-6" onClick={handleSearch}>
                  Find Freelancers
                </Button>
                <Button size="lg" variant="outline" className="h-10 md:h-12 px-6" onClick={() => navigate('/work/freelance/post')}>
                  Post Project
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
                  onClick={() => navigate(`/work/freelance?category=${category.slug}`)}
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
          <h2 className="text-3xl font-bold mb-2">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hire talented freelancers or find remote work in 3 simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">1. Post or Browse</h3>
            <p className="text-sm text-muted-foreground">
              Post your project or browse available opportunities.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">2. Connect & Collaborate</h3>
            <p className="text-sm text-muted-foreground">
              Review portfolios, chat with candidates, and choose the best fit.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">3. Get It Done</h3>
            <p className="text-sm text-muted-foreground">
              Work together securely and pay when satisfied.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">10K+</p>
              <p className="text-muted-foreground">Freelancers</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">25K+</p>
              <p className="text-muted-foreground">Projects Completed</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">4.9</p>
              <div className="flex items-center justify-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-muted-foreground">Avg Rating</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">100+</p>
              <p className="text-muted-foreground">Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Projects Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Open Projects</h2>
            <p className="text-muted-foreground">
              Browse the latest freelance opportunities
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate('/work/freelance/post')}>
            Post a Project
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="h-6 bg-muted rounded mb-4 w-2/3"></div>
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </Card>
            ))}
          </div>
        ) : gigs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {gigs.map((gig) => (
              <Card key={gig.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{gig.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {gig.description}
                    </p>
                  </div>
                  <Badge variant="secondary">{gig.status}</Badge>
                </div>

                <div className="flex flex-wrap gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="font-semibold">${gig.budget}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{gig.timeline || "Flexible"}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{gig.is_remote ? "Remote" : gig.location}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">Apply Now</Button>
                  <Button size="sm" variant="outline">View Details</Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">
              No open projects at the moment. Check back soon or post your own!
            </p>
            <Button onClick={() => navigate('/work/freelance/post')}>
              Post a Project
            </Button>
          </Card>
        )}
      </section>

      {/* Become a Freelancer CTA */}
      <section className="container mx-auto px-4 pb-16">
        <Card className="p-8 md:p-12 bg-gradient-to-r from-primary/10 via-primary/5 to-background border-primary/20 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Briefcase className="w-3 h-3 mr-1" /> Work Remotely
            </Badge>
            <h2 className="text-3xl font-bold mb-4">Become a Freelancer</h2>
            <p className="text-muted-foreground mb-6">
              Join our community of faith-driven professionals. Work from anywhere, 
              set your own rates, and connect with clients who share your values.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Globe className="h-4 w-4 text-primary" />
                <span>Work Remotely</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span>Grow Your Career</span>
              </div>
            </div>
            <Button size="lg" onClick={() => navigate("/create-psp-profile")}>
              Create Your Profile
            </Button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=400&fit=crop"
              alt="Freelance professional"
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
            <span className="text-sm">Secure Escrow</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            <span className="text-sm">Verified Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm">Quality Guaranteed</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            <span className="text-sm">Global Talent</span>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default WorkFreelance;
