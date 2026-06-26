import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  BookOpen, 
  Users, 
  Globe, 
  Heart, 
  Target, 
  Gauge, 
  UserCheck, 
  Baby, 
  DollarSign, 
  Home, 
  Lock, 
  CheckCircle2,
  Sparkles,
  GraduationCap,
  MessageCircle,
  Building2,
  HandHeart,
  Shield,
  TrendingUp,
  MapPin,
  HeartHandshake,
  Scale,
  Award,
  UserCircle,
  Calendar,
  Flag,
  Church,
  Cross,
  Lightbulb,
  Eye,
  Image as ImageIcon,
  FileCheck,
  AlertCircle,
  CheckSquare,
  Compass,
  ArrowRight,
  Star,
  Zap,
  Crown,
  Sword,
  Megaphone,
  Hammer,
  Globe2,
  UserCog,
  Infinity
} from "lucide-react";

export function DemographicsHero() {
  return (
    <>
          {/* Hero Section */}
          <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary/5">
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
              <div className="text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <Compass className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-primary">Demographic Capture</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight">
                  Your Personalized
                  <span className="block text-primary mt-2">Spiritual Journey</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
                  Life Coordination walks with YOU on your spiritual, emotional, relational, and practical life path—no matter your age, background, or where you come from.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button size="lg" className="text-lg px-8">
                    Begin Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="text-lg px-8">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          </div>
    </>
  );
}
