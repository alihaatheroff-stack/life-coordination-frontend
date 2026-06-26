import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, ChevronLeft, ChevronRight, Star, Users, 
  CheckCircle, Shield, Heart, Handshake, Award,
  GraduationCap, Briefcase, Home, Utensils, Shirt,
  Wrench, Truck, HeartHandshake, Accessibility, UserPlus
} from "lucide-react";

const MarginalizedWork = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const heroSlides = [
    "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1600&h=900&fit=crop",
  ];

  const categories = [
    { 
      name: "Skills Training", 
      tagline: "Learn Marketable Skills",
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=225&fit=crop",
      slug: "training",
      color: "from-blue-600/80"
    },
    { 
      name: "Job Readiness", 
      tagline: "Resume & Interview Prep",
      icon: Briefcase,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop",
      slug: "job-readiness",
      color: "from-indigo-600/80"
    },
    { 
      name: "Housing Support", 
      tagline: "Find Stable Housing",
      icon: Home,
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=225&fit=crop",
      slug: "housing",
      color: "from-green-600/80"
    },
    { 
      name: "Food Services", 
      tagline: "Nutrition & Meal Programs",
      icon: Utensils,
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=225&fit=crop",
      slug: "food",
      color: "from-orange-600/80"
    },
    { 
      name: "Clothing Assistance", 
      tagline: "Professional Attire Programs",
      icon: Shirt,
      image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=225&fit=crop",
      slug: "clothing",
      color: "from-purple-600/80"
    },
    { 
      name: "Trade Skills", 
      tagline: "Hands-On Training",
      icon: Wrench,
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=225&fit=crop",
      slug: "trades",
      color: "from-amber-600/80"
    },
    { 
      name: "Transportation", 
      tagline: "Get to Work Reliably",
      icon: Truck,
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=225&fit=crop",
      slug: "transportation",
      color: "from-teal-600/80"
    },
    { 
      name: "Mentorship", 
      tagline: "Guidance & Support",
      icon: HeartHandshake,
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=225&fit=crop",
      slug: "mentorship",
      color: "from-rose-600/80"
    },
    { 
      name: "Disability Support", 
      tagline: "Accommodations & Resources",
      icon: Accessibility,
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=225&fit=crop",
      slug: "disability",
      color: "from-cyan-600/80"
    },
    { 
      name: "Re-Entry Programs", 
      tagline: "Second Chance Employment",
      icon: UserPlus,
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=225&fit=crop",
      slug: "reentry",
      color: "from-slate-600/80"
    },
  ];

  const supportAreas = [
    { 
      name: "Homeless & Housing Insecure", 
      description: "Transitional housing, shelters, and permanent housing assistance",
      icon: Home,
    },
    { 
      name: "Formerly Incarcerated", 
      description: "Re-entry support, job placement, and skills training",
      icon: UserPlus,
    },
    { 
      name: "Persons with Disabilities", 
      description: "Accessible opportunities and workplace accommodations",
      icon: Accessibility,
    },
    { 
      name: "At-Risk Youth", 
      description: "Mentorship, education, and career pathways",
      icon: GraduationCap,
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
              alt="Community support"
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
                <span className="text-primary">Marginalized</span> Community Support
              </h1>
              <p className="text-center text-muted-foreground mb-3 md:mb-4 max-w-xl mx-auto text-xs md:text-sm">
                Breaking barriers to employment. Everyone deserves dignity, opportunity, and a fair chance.
              </p>

              <div className="flex flex-col md:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search resources and opportunities..."
                    className="pl-10 h-10 md:h-12 text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button size="lg" className="h-10 md:h-12 px-6">
                  Find Resources
                </Button>
                <Button size="lg" variant="outline" className="h-10 md:h-12 px-6">
                  <Handshake className="h-4 w-4 mr-2" />
                  Partner With Us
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

      {/* Who We Serve */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">Who We Serve</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Creating pathways to employment and stability for those facing barriers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {supportAreas.map((area) => (
            <Card key={area.name} className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <area.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">{area.name}</h3>
              <p className="text-sm text-muted-foreground">{area.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How We Help */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Breaking Barriers Together</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our holistic approach addresses the root causes that prevent employment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Education & Training</h3>
              <p className="text-sm text-muted-foreground">
                Skills development, certifications, and job readiness programs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Handshake className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Employment Connections</h3>
              <p className="text-sm text-muted-foreground">
                Partner employers committed to inclusive hiring practices.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Wraparound Support</h3>
              <p className="text-sm text-muted-foreground">
                Housing, transportation, childcare, and ongoing mentorship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">1K+</p>
            <p className="text-muted-foreground">People Placed</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">50+</p>
            <p className="text-muted-foreground">Partner Employers</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">85%</p>
            <p className="text-muted-foreground">Retention Rate</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">100+</p>
            <p className="text-muted-foreground">Volunteer Mentors</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-16">
        <Card className="p-8 md:p-12 bg-gradient-to-r from-primary/10 via-primary/5 to-background border-primary/20 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Award className="w-3 h-3 mr-1" /> Make a Difference
            </Badge>
            <h2 className="text-3xl font-bold mb-4">Partner With Us</h2>
            <p className="text-muted-foreground mb-6">
              Employers, volunteers, and donors—join our mission to create pathways 
              to employment for those who need it most. Together, we can break barriers.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Briefcase className="h-4 w-4 text-primary" />
                <span>Hire Inclusively</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-primary" />
                <span>Volunteer</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Heart className="h-4 w-4 text-primary" />
                <span>Donate</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button size="lg">
                Become a Partner
              </Button>
              <Button size="lg" variant="outline">
                Get Support
              </Button>
            </div>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=400&fit=crop"
              alt="Community support"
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
            <span className="text-sm">Safe & Supportive</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            <span className="text-sm">Proven Results</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm">Holistic Approach</span>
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

export default MarginalizedWork;
