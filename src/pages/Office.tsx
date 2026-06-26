import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DonorTestimonials } from "@/components/testimonials/DonorTestimonials";
import { 
  FileText, 
  PenTool, 
  Calendar, 
  StickyNote,
  Table2,
  Presentation,
  Shield,
  Globe,
  Users,
  Zap,
  Lock,
  Cloud,
  ArrowRight,
  Heart,
  Target,
  Sparkles,
  CheckCircle2,
  X
} from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1920&q=80",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80",
  "https://images.unsplash.com/photo-1606857521015-7f9fcf423571?w=1920&q=80"
];

const officeFeatures = [
  { 
    icon: FileText, 
    label: "LC Docs", 
    path: "/lcdocs",
    color: "from-blue-500 to-blue-600", 
    description: "Create & edit documents" 
  },
  { 
    icon: PenTool, 
    label: "E-Sign", 
    path: "/e-sign",
    color: "from-violet-500 to-violet-600", 
    description: "Digital signatures" 
  },
  { 
    icon: StickyNote, 
    label: "Note-Sync", 
    path: "/note-sync",
    color: "from-amber-500 to-amber-600", 
    description: "Synced notes everywhere" 
  },
  { 
    icon: Calendar, 
    label: "Calendar-Sync", 
    path: "/calendar-sync",
    color: "from-emerald-500 to-emerald-600", 
    description: "Unified calendar" 
  },
  { 
    icon: Table2, 
    label: "Spreadsheets", 
    path: "/drive",
    color: "from-green-500 to-green-600", 
    description: "Data & calculations" 
  },
  { 
    icon: Presentation, 
    label: "Presentations", 
    path: "/drive",
    color: "from-orange-500 to-orange-600", 
    description: "Stunning slide decks" 
  }
];

const sovereigntyBenefits = [
  { icon: Shield, title: "Data Sovereignty", description: "Your data stays yours, protected by faith-centered values" },
  { icon: Lock, title: "Privacy First", description: "No data mining, no ads, no third-party access" },
  { icon: Globe, title: "Community Owned", description: "Built by the community, for the community" },
  { icon: Zap, title: "No Big Tech Dependency", description: "Independent from Google, Microsoft, and Apple" },
  { icon: Cloud, title: "Decentralized Storage", description: "Distributed infrastructure for resilience" },
  { icon: Users, title: "Member Governed", description: "Democratic decisions on features and policies" }
];

const comparisonFeatures = [
  { feature: "Document Editing", lc: true, google: true, microsoft: true },
  { feature: "Cloud Sync", lc: true, google: true, microsoft: true },
  { feature: "E-Signatures", lc: true, google: false, microsoft: false },
  { feature: "No Data Mining", lc: true, google: false, microsoft: false },
  { feature: "Community Owned", lc: true, google: false, microsoft: false },
  { feature: "Faith-Centered Values", lc: true, google: false, microsoft: false },
  { feature: "No Subscription Lock-in", lc: true, google: false, microsoft: false },
  { feature: "Transparent Governance", lc: true, google: false, microsoft: false }
];

export default function Office() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goalAmount = 2500000000; // $2.5 billion
  const currentAmount = 100000000; // $100 million raised
  const progressPercent = (currentAmount / goalAmount) * 100;
  const remainingAmount = goalAmount - currentAmount;

  return (
    <div className="min-h-screen bg-background relative">
      {/* Donor Testimonials - Bottom Left */}
      <DonorTestimonials donationPageUrl="/donations" />

      {/* Hero Section */}
      <section className="relative h-[550px] overflow-hidden">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={img} alt={`Office hero ${index + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          </div>
        ))}
        
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Target className="h-3 w-3 mr-1" /> Sovereignty Mission
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              LC{" "}
              <span className="bg-gradient-to-r from-primary via-blue-500 to-violet-500 bg-clip-text text-transparent">
                Office
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              A faith-centered productivity suite built for the community, by the community. 
              Breaking free from Big Tech dependency.
            </p>
            <p className="text-lg font-medium text-primary mb-8">
              Documents • E-Sign • Notes • Calendar • Spreadsheets • Presentations
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2" onClick={() => navigate("/drive")}>
                <Sparkles className="h-5 w-5" />
                Start Creating
              </Button>
              <Button size="lg" variant="outline" className="gap-2" onClick={() => navigate("/donations")}>
                <Heart className="h-5 w-5" />
                Support Sovereignty
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? "bg-primary w-8" : "bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Feature Categories - Overlapping Hero */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {officeFeatures.map((feature, index) => (
            <Card 
              key={index} 
              className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              onClick={() => navigate(feature.path)}
            >
              <CardContent className="p-4 text-center">
                <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-bold text-sm">{feature.label}</h3>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Sovereignty Mission Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-amber-500/20 text-amber-600 border-amber-500/30">
            Our Mission
          </Badge>
          <h2 className="text-4xl font-bold mb-4">Breaking Free from Big Tech</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're building a sovereign productivity suite that puts community values over corporate profits. 
            Your documents, your data, your freedom.
          </p>
        </div>

        {/* Progress Card */}
        <Card className="max-w-2xl mx-auto mb-16 bg-gradient-to-br from-primary/10 via-background to-violet-500/10 border-2">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Target className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Sovereignty Fund</h3>
            </div>
            <div className="mb-4">
              <span className="text-4xl font-bold text-primary">${(currentAmount / 1000000).toFixed(0)}M</span>
              <span className="text-muted-foreground"> raised of </span>
              <span className="text-2xl font-semibold">${(goalAmount / 1000000000).toFixed(1)}B</span>
            </div>
            <Progress value={progressPercent} className="h-3 mb-4" />
            <p className="text-muted-foreground mb-6">
              ${(remainingAmount / 1000000000).toFixed(1)} billion to complete sovereignty from Google & Microsoft
            </p>
            <Button size="lg" className="gap-2" onClick={() => navigate("/donations")}>
              <Heart className="h-5 w-5" />
              Donate to Sovereignty
            </Button>
          </CardContent>
        </Card>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {sovereigntyBenefits.map((benefit, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/30">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="container mx-auto px-4 py-16 bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose LC Office?</h2>
          <p className="text-muted-foreground">See how we compare to Big Tech alternatives</p>
        </div>

        <Card className="max-w-4xl mx-auto overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="p-4 text-left font-semibold">Feature</th>
                    <th className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-bold text-primary">LC Office</span>
                      </div>
                    </th>
                    <th className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-yellow-500 flex items-center justify-center">
                          <span className="text-white font-bold text-sm">G</span>
                        </div>
                        <span className="font-medium text-muted-foreground">Google</span>
                      </div>
                    </th>
                    <th className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                          <span className="text-white font-bold text-sm">M</span>
                        </div>
                        <span className="font-medium text-muted-foreground">Microsoft</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((item, index) => (
                    <tr key={index} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="p-4 font-medium">{item.feature}</td>
                      <td className="p-4 text-center">
                        {item.lc ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-500 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-muted-foreground/50 mx-auto" />
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {item.google ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-500 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-muted-foreground/50 mx-auto" />
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {item.microsoft ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-500 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-muted-foreground/50 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Featured Tools Bento */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Powerful Tools, United</h2>
          <p className="text-muted-foreground">Everything you need for productivity, all in one place</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Large Card - Documents */}
          <Card className="md:col-span-2 md:row-span-2 group cursor-pointer hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 hover:border-blue-500/50" onClick={() => navigate("/drive")}>
            <CardContent className="p-8 h-full flex flex-col relative">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-transparent rounded-bl-full" />
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/30">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">LC Documents</h3>
              <p className="text-muted-foreground flex-1">
                Create beautiful documents with rich formatting, real-time collaboration, and cloud sync. 
                Your words, your way, without corporate oversight.
              </p>
              <Button variant="link" className="p-0 mt-4 justify-start gap-2">
                Open Docs <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          {/* E-Sign */}
          <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-violet-500/50" onClick={() => navigate("/e-sign")}>
            <CardContent className="p-6 relative">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-violet-500/20 to-transparent rounded-bl-full" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <PenTool className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">E-Sign</h3>
              <p className="text-muted-foreground text-sm">Secure digital signatures for contracts and agreements</p>
            </CardContent>
          </Card>

          {/* Note-Sync */}
          <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-amber-500/50" onClick={() => navigate("/note-sync")}>
            <CardContent className="p-6 relative">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-500/20 to-transparent rounded-bl-full" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <StickyNote className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Note-Sync</h3>
              <p className="text-muted-foreground text-sm">Capture ideas instantly, access anywhere</p>
            </CardContent>
          </Card>

          {/* Calendar-Sync */}
          <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-emerald-500/50" onClick={() => navigate("/calendar-sync")}>
            <CardContent className="p-6 relative">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-bl-full" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Calendar-Sync</h3>
              <p className="text-muted-foreground text-sm">Unified calendar across all your devices</p>
            </CardContent>
          </Card>

          {/* Spreadsheets */}
          <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-green-500/50" onClick={() => navigate("/drive")}>
            <CardContent className="p-6 relative">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-500/20 to-transparent rounded-bl-full" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Table2 className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Spreadsheets</h3>
              <p className="text-muted-foreground text-sm">Powerful data analysis and calculations</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-primary via-blue-600 to-violet-600 text-primary-foreground overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80')] opacity-10 bg-cover bg-center" />
          <CardContent className="p-12 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join the Sovereignty Movement
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Every document created, every donation made, brings us closer to digital independence. 
              Be part of something bigger.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="gap-2" onClick={() => navigate("/drive")}>
                <FileText className="h-5 w-5" />
                Start Using LC Office
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 hover:bg-primary-foreground/10 gap-2" onClick={() => navigate("/donations")}>
                <Heart className="h-5 w-5" />
                Support the Mission
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}