import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, ChevronLeft, ChevronRight, Star, Users, 
  CheckCircle, Shield, Heart, Gift, Trophy, Baby,
  Bed, UtensilsCrossed, Dog, Trash2, Shirt, BookOpen,
  Flower2, Car, ShoppingBasket, Sparkles, Music, Palette
} from "lucide-react";

const KidsTeens = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const heroSlides = [
    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=1600&h=900&fit=crop",
    "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=1600&h=900&fit=crop",
  ];

  const categories = [
    { 
      name: "Bedroom Tasks", 
      tagline: "Make Your Bed, Tidy Up!",
      icon: Bed,
      image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&h=225&fit=crop",
      slug: "bedroom",
      color: "from-blue-500/80",
      ageGroup: "Ages 3+"
    },
    { 
      name: "Kitchen Helper", 
      tagline: "Set Table, Wash Dishes",
      icon: UtensilsCrossed,
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=225&fit=crop",
      slug: "kitchen",
      color: "from-orange-500/80",
      ageGroup: "Ages 5+"
    },
    { 
      name: "Pet Care", 
      tagline: "Feed & Care for Pets",
      icon: Dog,
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=225&fit=crop",
      slug: "pet-care",
      color: "from-amber-500/80",
      ageGroup: "Ages 6+"
    },
    { 
      name: "Trash & Recycling", 
      tagline: "Keep Earth Clean!",
      icon: Trash2,
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=225&fit=crop",
      slug: "trash",
      color: "from-green-600/80",
      ageGroup: "Ages 7+"
    },
    { 
      name: "Laundry Help", 
      tagline: "Sort, Fold & Put Away",
      icon: Shirt,
      image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=225&fit=crop",
      slug: "laundry",
      color: "from-purple-500/80",
      ageGroup: "Ages 8+"
    },
    { 
      name: "Homework & Reading", 
      tagline: "Learn & Grow Every Day",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=225&fit=crop",
      slug: "homework",
      color: "from-indigo-500/80",
      ageGroup: "Ages 5+"
    },
    { 
      name: "Garden & Yard", 
      tagline: "Help Plants Grow!",
      icon: Flower2,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=225&fit=crop",
      slug: "garden",
      color: "from-emerald-500/80",
      ageGroup: "Ages 6+"
    },
    { 
      name: "Car Wash Helper", 
      tagline: "Make the Car Sparkle!",
      icon: Car,
      image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=400&h=225&fit=crop",
      slug: "car-wash",
      color: "from-sky-500/80",
      ageGroup: "Ages 8+"
    },
    { 
      name: "Grocery Helper", 
      tagline: "Shop & Put Away",
      icon: ShoppingBasket,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=225&fit=crop",
      slug: "grocery",
      color: "from-teal-500/80",
      ageGroup: "Ages 7+"
    },
    { 
      name: "Room Cleaning", 
      tagline: "Dust, Vacuum & Organize",
      icon: Sparkles,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=225&fit=crop",
      slug: "cleaning",
      color: "from-pink-500/80",
      ageGroup: "Ages 9+"
    },
    { 
      name: "Music Practice", 
      tagline: "Practice Makes Perfect!",
      icon: Music,
      image: "https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=400&h=225&fit=crop",
      slug: "music",
      color: "from-rose-500/80",
      ageGroup: "Ages 5+"
    },
    { 
      name: "Arts & Crafts", 
      tagline: "Create Something Beautiful",
      icon: Palette,
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=225&fit=crop",
      slug: "arts",
      color: "from-violet-500/80",
      ageGroup: "Ages 3+"
    },
  ];

  const ageGroups = [
    { 
      name: "Infants (0-2)", 
      description: "Parent-guided sensory activities",
      icon: Baby,
      tasks: ["Sensory play", "Music time", "Story time", "Tummy time"]
    },
    { 
      name: "Toddlers (2-4)", 
      description: "Simple helping tasks with supervision",
      icon: Heart,
      tasks: ["Pick up toys", "Put clothes in hamper", "Feed pets", "Water plants"]
    },
    { 
      name: "Young Kids (5-8)", 
      description: "Age-appropriate chores with guidance",
      icon: Star,
      tasks: ["Make bed", "Set table", "Sort laundry", "Clean room"]
    },
    { 
      name: "Pre-Teens (9-12)", 
      description: "More responsibility and independence",
      icon: Trophy,
      tasks: ["Vacuum", "Do dishes", "Yard work", "Babysit siblings"]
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
      {/* Hero Section with Overlapping Categories */}
      <section className="relative w-full">
        {/* Hero Background - 16:9 aspect ratio */}
        <div className="relative w-full aspect-video max-h-[80vh] overflow-hidden">
          {/* Background Slideshow - Landscape 16:9 */}
          <div className="absolute inset-0">
            <img 
              src={heroSlides[currentSlide]} 
              alt="Kids helping at home"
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
                <span className="text-primary">Kids-Teens</span> Chores & Rewards
              </h1>
              <p className="text-center text-muted-foreground mb-3 md:mb-4 max-w-xl mx-auto text-xs md:text-sm">
                Teach responsibility & reward hard work. Age-appropriate tasks from toddlers to teens!
              </p>

              {/* Search Bar */}
              <div className="flex flex-col md:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search chores by name or age group..."
                    className="pl-10 h-10 md:h-12 text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button size="lg" className="h-10 md:h-12 px-6">
                  <Gift className="h-4 w-4 mr-2" />
                  Assign Chore
                </Button>
                <Button size="lg" variant="outline" className="h-10 md:h-12 px-6">
                  <Trophy className="h-4 w-4 mr-2" />
                  View Rewards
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

          {/* Chore Categories Carousel - Landscape thumbnails at bottom of hero */}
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
                >
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} via-black/40 to-transparent`} />
                  <div className="relative h-full p-2 md:p-3 flex flex-col justify-end text-white">
                    <Badge className="absolute top-2 right-2 bg-white/20 backdrop-blur-sm text-[10px] border-0">
                      {category.ageGroup}
                    </Badge>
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

      {/* Age Groups Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">Age-Appropriate Tasks</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every child can contribute! Find the right chores for your child's age and abilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ageGroups.map((group) => (
            <Card key={group.name} className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <group.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-1">{group.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{group.description}</p>
              <div className="space-y-2">
                {group.tasks.map((task) => (
                  <div key={task} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A simple system for parents and kids to track chores and earn rewards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Assign Chores</h3>
              <p className="text-sm text-muted-foreground">
                Parents create and assign age-appropriate chores to children.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Kids Complete</h3>
              <p className="text-sm text-muted-foreground">
                Children complete their tasks and mark them done.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Parents Grade</h3>
              <p className="text-sm text-muted-foreground">
                Parents review and grade the completed work.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-primary">4</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Earn Rewards</h3>
              <p className="text-sm text-muted-foreground">
                Kids earn points to redeem for rewards and privileges!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">5K+</p>
            <p className="text-muted-foreground">Families</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">50K+</p>
            <p className="text-muted-foreground">Chores Completed</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">10K+</p>
            <p className="text-muted-foreground">Rewards Given</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary">4.9</p>
            <div className="flex items-center justify-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-muted-foreground">Parent Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Family CTA */}
      <section className="container mx-auto px-4 pb-16">
        <Card className="p-8 md:p-12 bg-gradient-to-r from-primary/10 via-primary/5 to-background border-primary/20 overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Heart className="w-3 h-3 mr-1" /> Family Values
            </Badge>
            <h2 className="text-3xl font-bold mb-4">Start Building Responsibility Today</h2>
            <p className="text-muted-foreground mb-6">
              Teaching kids to contribute at home builds character, work ethic, and prepares 
              them for life. Join families who are raising responsible, capable children!
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>Safe & Private</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Trophy className="h-4 w-4 text-primary" />
                <span>Fun Rewards</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-primary" />
                <span>Family Friendly</span>
              </div>
            </div>
            <Button size="lg">
              Get Started Free
            </Button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=400&h=400&fit=crop"
              alt="Family together"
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
            <span className="text-sm">Child Safe</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            <span className="text-sm">Faith-Centered</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm">Parent Approved</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            <span className="text-sm">Family Focused</span>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default KidsTeens;
