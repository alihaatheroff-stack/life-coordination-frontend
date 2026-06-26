import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { careerApi } from "@/lib/api";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Star, MapPin, Clock, Search, Filter, Grid, List, 
  ChevronDown, CheckCircle, ArrowLeft
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ServiceProvider {
  id: string;
  user_id: string;
  title: string | null;
  bio: string | null;
  rating: number;
  hourly_rate: number | null;
  total_jobs: number;
  availability_status: string;
}

const categories = [
  { value: "all", label: "All Categories" },
  { value: "delivery", label: "Minor Delivery" },
  { value: "pet-care", label: "Pet Care" },
  { value: "grocery", label: "Grocery" },
  { value: "beauty", label: "Beauty" },
  { value: "auto-detailing", label: "Auto Detailing" },
  { value: "rideshare", label: "FaithRiders" },
  { value: "home-care", label: "Home Care" },
  { value: "lawn-garden", label: "Lawn & Garden" },
  { value: "tech-support", label: "Tech Support" },
  { value: "handyman", label: "Handyman" },
];

const WorkServices = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const categoryParam = searchParams.get("category") || "all";
  const queryParam = searchParams.get("q") || "";
  const locationParam = searchParams.get("location") || "";
  
  const [providers, setProviders] = useState<ServiceProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [location, setLocation] = useState(locationParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [sortBy, setSortBy] = useState("rating");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    fetchProviders();
  }, [selectedCategory, sortBy]);

  const fetchProviders = async () => {
    try {
      setLoading(true);
      const { data } = await careerApi.feed();
      const items = Array.isArray(data) ? data : data?.items ?? [];
      setProviders(
        items.slice(0, 20).map((p: Record<string, unknown>) => ({
          id: String(p.id ?? ""),
          user_id: String(p.user_id ?? p.userId ?? ""),
          title: String(p.title ?? p.role ?? ""),
          bio: String(p.description ?? ""),
          rating: Number(p.rating ?? 0),
          hourly_rate: null,
          total_jobs: 0,
          availability_status: "available",
        }))
      );
    } catch (error) {
      console.error("Error fetching providers:", error);
      setProviders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (location) params.set("location", location);
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    navigate(`/work/services/browse?${params.toString()}`);
  };

  const getCategoryLabel = () => {
    const cat = categories.find(c => c.value === selectedCategory);
    return cat ? cat.label : "All Services";
  };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-6">
        {/* Back Button & Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => navigate("/work/services")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{getCategoryLabel()}</h1>
            <p className="text-sm text-muted-foreground">
              {providers.length} service providers available
            </p>
          </div>
        </div>

        {/* Search & Filters Bar */}
        <Card className="p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search services..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            
            {/* Location Input */}
            <div className="relative flex-1 lg:max-w-[200px]">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Location"
                className="pl-10"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            {/* Category Select */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full lg:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort Select */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full lg:w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="price_low">Price: Low to High</SelectItem>
                <SelectItem value="price_high">Price: High to Low</SelectItem>
                <SelectItem value="jobs">Most Jobs</SelectItem>
              </SelectContent>
            </Select>

            {/* View Toggle */}
            <div className="flex gap-1 border rounded-md p-1">
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Results */}
        {loading ? (
          <div className={viewMode === "grid" 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            : "space-y-4"
          }>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="p-4 animate-pulse">
                <div className="h-32 bg-muted rounded mb-4"></div>
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded w-2/3"></div>
              </Card>
            ))}
          </div>
        ) : providers.length > 0 ? (
          <div className={viewMode === "grid" 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            : "space-y-4"
          }>
            {providers.map((provider) => (
              viewMode === "grid" ? (
                <Card 
                  key={provider.id} 
                  className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
                  onClick={() => navigate(`/psp/${provider.id}`)}
                >
                  {/* Provider Image Placeholder */}
                  <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-background/80 flex items-center justify-center text-2xl font-bold text-primary">
                        {(provider.title || "SP").charAt(0)}
                      </div>
                    </div>
                    {provider.availability_status === "available" && (
                      <Badge className="absolute top-2 right-2 bg-green-500">
                        <CheckCircle className="h-3 w-3 mr-1" /> Available
                      </Badge>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
                      {provider.title || "Service Provider"}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1 min-h-[40px]">
                      {provider.bio || "Professional service provider"}
                    </p>
                    
                    <div className="flex items-center gap-3 mt-3 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{provider.rating.toFixed(1)}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{provider.total_jobs} jobs</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4 pt-4 border-t">
                      <div>
                        <p className="text-xs text-muted-foreground">Starting at</p>
                        <p className="text-lg font-bold text-primary">
                          ${provider.hourly_rate || 25}/hr
                        </p>
                      </div>
                      <Button size="sm">Book Now</Button>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card 
                  key={provider.id} 
                  className="p-4 hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => navigate(`/psp/${provider.id}`)}
                >
                  <div className="flex gap-4">
                    {/* Avatar */}
                    <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-primary">
                        {(provider.title || "SP").charAt(0)}
                      </span>
                    </div>
                    
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {provider.title || "Service Provider"}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {provider.bio || "Professional service provider"}
                          </p>
                        </div>
                        <Badge variant={provider.availability_status === "available" ? "default" : "secondary"}>
                          {provider.availability_status}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{provider.rating.toFixed(1)}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm">
                          <Clock className="h-4 w-4" />
                          <span>{provider.total_jobs} jobs completed</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Price & Action */}
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-muted-foreground">Starting at</p>
                      <p className="text-xl font-bold text-primary">
                        ${provider.hourly_rate || 25}/hr
                      </p>
                      <Button size="sm" className="mt-2">Book Now</Button>
                    </div>
                  </div>
                </Card>
              )
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No service providers found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or browse all categories.
              </p>
              <Button onClick={() => navigate("/work/services")}>
                Browse All Services
              </Button>
            </div>
          </Card>
        )}
      </div>
    </PageLayout>
  );
};

export default WorkServices;
