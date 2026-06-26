import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, ChevronLeft, ChevronRight, Star, Users, 
  CheckCircle, Shield, Heart, Clock, Award,
  BookOpen, Phone, Stethoscope, Home, Utensils,
  Car, Music, Flower2, HandHeart, UserCheck
} from "lucide-react";

const ElderlyWork = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const heroSlides = [
    "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1600&h=900&fit=crop",
  ];

  const categories = [
    { 
      name: "Companionship", 
      tagline: "Friendly Visits & Conversation",
      icon: Heart,
      image: "https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=400&h=225&fit=crop",
      slug: "companionship",
      color: "from-rose-500/80"
    },
    { 
      name: "Healthcare Aide", 
      tagline: "Medical Support & Assistance",
      icon: Stethoscope,
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=225&fit=crop",
      slug: "healthcare",
      color: "from-red-500/80"
    },
    { 
      name: "Home Care", 
      tagline: "Cleaning & Home Maintenance",
      icon: Home,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=225&fit=crop",
      slug: "home-care",
      color: "from-blue-500/80"
    },
    { 
      name: "Meal Preparation", 
      tagline: "Nutritious Meals & Cooking",
      icon: Utensils,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=225&fit=crop",
      slug: "meals",
      color: "from-orange-500/80"
    },
    { 
      name: "Transportation", 
      tagline: "Rides to Appointments & Errands",
      icon: Car,
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=225&fit=crop",
      slug: "transportation",
      color: "from-green-500/80"
    },
    { 
      name: "Tech Assistance", 
      tagline: "Help with Phones & Devices",
      icon: Phone,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=225&fit=crop",
      slug: "tech-help",
      color: "from-indigo-500/80"
    },
    { 
      name: "Reading & Tutoring", 
      tagline: "Learning Never Stops",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=225&fit=crop",
      slug: "reading",
      color: "from-amber-500/80"
    },
    { 
      name: "Music & Recreation", 
      tagline: "Joy Through Activities",
      icon: Music,
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=225&fit=crop",
      slug: "recreation",
      color: "from-purple-500/80"
    },
    { 
      name: "Gardening Help", 
      tagline: "Maintain Beautiful Gardens",
      icon: Flower2,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=225&fit=crop",
      slug: "gardening",
      color: "from-emerald-500/80"
    },
    { 
      name: "Respite Care", 
      tagline: "Relief for Family Caregivers",
      icon: HandHeart,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=225&fit=crop",
      slug: "respite",
      color: "from-teal-500/80"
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

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative w-full">
        <div className="relative w-full aspect-video max-h-[80vh] overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroSlides[currentSlide]} 
              alt="Elderly care services"
              className="w-full h-full object-cover transition-opacity duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
          </div>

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

          <div className="absolute inset-x-0 top-4 md:top-8 flex items-start justify-center z-10 px-4">
            <Card className="w-full max-w-3xl p-4 md:p-6 bg-background/95 backdrop-blur-md shadow-2xl">
              <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-center mb-2">
                <span className="text-primary">Elderly</span> Care & Support
              </h1>
              <p className="text-center text-muted-foreground mb-3 md:mb-4 max-w-xl mx-auto text-xs md:text-sm">
                Compassionate care services for our beloved seniors. Find trusted helpers who treat elders like family.
              </p>

              <div className="flex flex-col md:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search care services..."
                    className="pl-10 h-10 md:h-12 text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button size="lg" className="h-10 md:h-12 px-6">
                  Find Care
                </Button>
                <Button size="lg" variant="outline" className="h-10 md:h-12 px-6">
                  <UserCheck className="h-4 w-4 mr-2" />
                  Become a Caregiver
                </Button>
              </div>
            </Card>
          </div>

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

          <div className="absolute bottom-2 md:bottom-4 left-0 right-0 z-30">
            <div className="relative">
              <button 
                onClick={() => scrollCategories("left")}
                className="absolute left-1 md:left-4 top-1/2 -translate-y-1/2 z-10 p-1.5 md:p-2 bg-background/90 shadow-lg rounded-full hover:bg-background transition-colors"
              >
                <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
              </button>

              <div 
                ref={categoryScrollRef}
                className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide px-10 md:px-16 scroll-smooth"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
              {categories.map((category) => (
                <Card
                  key={category.slug}
                  className="flex-shrink-0 w-[140px] md:w-[200px] lg:w-[240px] aspect-video group cursor-pointer overflow-hidden relative shadow-xl border-0 rounded-lg"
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
          <h2 className="text-3xl font-bold mb-2">Caring for Our Elders</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect with compassionate caregivers who provide dignified, faith-centered support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">1. Find Care</h3>
            <p className="text-sm text-muted-foreground">
              Search for caregivers by service type and location.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">2. Meet & Connect</h3>
            <p className="text-sm text-muted-foreground">
              Review profiles, experience, and schedule a meeting.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">3. Receive Care</h3>
            <p className="text-sm text-muted-foreground">
              Enjoy compassionate, reliable care for your loved ones.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">2K+</p>
              <p className="text-muted-foreground">Caregivers</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">10K+</p>
              <p className="text-muted-foreground">Families Served</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">4.9</p>
              <div className="flex items-center justify-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-muted-foreground">Avg Rating</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">24/7</p>
              <p className="text-muted-foreground">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <Card className="p-8 md:p-12 bg-gradient-to-r from-primary/10 via-primary/5 to-background border-primary/20 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Award className="w-3 h-3 mr-1" /> Honor Our Elders
            </Badge>
            <h2 className="text-3xl font-bold mb-4">Become a Caregiver</h2>
            <p className="text-muted-foreground mb-6">
              Share your compassion and skills with seniors who need support. 
              Flexible schedules, meaningful work, and the reward of making a difference.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>Background Verified</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span>Flexible Hours</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Heart className="h-4 w-4 text-primary" />
                <span>Meaningful Work</span>
              </div>
            </div>
            <Button size="lg" onClick={() => navigate("/create-psp-profile")}>
              Join as Caregiver
            </Button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=400&h=400&fit=crop"
              alt="Caregiver"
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
            <span className="text-sm">Background Checked</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            <span className="text-sm">Family Reviewed</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm">Certified Caregivers</span>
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

export default ElderlyWork;
