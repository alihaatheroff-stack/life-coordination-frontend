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

export function DemographicsGrowth() {
  return (
    <>
            {/* Maturity Levels Detailed Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <Award className="h-4 w-4 mr-2" />
                  Your Journey
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Maturity Levels: Your Spiritual Growth Path
                </h2>
              </div>
    
              <div className="space-y-4">
                {[
                  { level: "1", title: "TITHE PLEDGE FOR CLEAN ENVIRONMENT", icon: DollarSign, color: "bg-blue-500/10 border-blue-500/20" },
                  { level: "1.2", title: "THE DETOX", icon: Zap, color: "bg-purple-500/10 border-purple-500/20", desc: "I commit to purifying my digital and physical life, removing all content and influences that dishonor God. Matthew 6:22-23, Matthew 13:15" },
                  { level: "2", title: "EXPLORE JESUS", icon: Compass, color: "bg-green-500/10 border-green-500/20", desc: "I will take explore journey of JN." },
                  { level: "3", title: "THE FOUNDATION", icon: Cross, color: "bg-red-500/10 border-red-500/20", desc: "I declare Jesus Christ as my Lord and Savior. I repent of my sins and am ready to be baptized." },
                  { level: "4", title: "THE DELIVERANCE", icon: Shield, color: "bg-orange-500/10 border-orange-500/20", desc: "I receive and walk in the full freedom of Christ, breaking every chain and stronghold in my life." },
                  { level: "5", title: "THE WARRIOR", icon: Sword, color: "bg-yellow-500/10 border-yellow-500/20", desc: "My prayer life becomes the engine of this revolution. I am committed to powerful, consistent prayer and intercession." },
                  { level: "6", title: "THE EVANGELIST", icon: Megaphone, color: "bg-pink-500/10 border-pink-500/20", desc: "I will boldly share my testimony and the Gospel of Jesus Christ, leading others to salvation." },
                  { level: "7", title: "THE BUILDER", icon: Hammer, color: "bg-indigo-500/10 border-indigo-500/20", desc: "I will actively build and serve in a spiritual community, sharing my life, gifts, and resources with fellow believers." },
                  { level: "8", title: "THE INFLUENCER", icon: Globe2, color: "bg-teal-500/10 border-teal-500/20", desc: "I will work to transform culture by creating and supporting God-honoring businesses, media, and art." },
                  { level: "9", title: "THE LEADER", icon: UserCog, color: "bg-cyan-500/10 border-cyan-500/20", desc: "I accept the call to disciple others and provide godly leadership within the body of Christ." },
                  { level: "10", title: "THE ULTIMATE SURRENDER", icon: Crown, color: "bg-amber-500/10 border-amber-500/20", desc: "I surrender all. My life, my possessions, and my deepest relationships are secondary to my total devotion to Christ and His Kingdom. I am a full-time soldier in God's army." },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Card key={item.level} className={`border-2 ${item.color} hover:shadow-lg transition-shadow`}>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary">Level {item.level}</Badge>
                              <CardTitle className="text-xl">{item.title}</CardTitle>
                            </div>
                            {item.desc && (
                              <CardDescription className="mt-2 text-base">{item.desc}</CardDescription>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  );
                })}
              </div>
    
              <Card className="border-2 bg-gradient-to-br from-primary/5 to-background">
                <CardContent className="p-6 text-center">
                  <Infinity className="h-12 w-12 text-primary mx-auto mb-4" />
                  <p className="text-lg font-semibold mb-2">More Levels Beyond</p>
                  <p className="text-muted-foreground">
                    Who knows what God will accomplish through a life fully surrendered to Him?
                  </p>
                </CardContent>
              </Card>
            </section>
    
            {/* A-Z Categories Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <FileText className="h-4 w-4 mr-2" />
                  Complete Categories
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  A-Z Demographic Categories
                </h2>
                <CardDescription className="text-lg">1-10 NUMBERS COME BEFORE THE ALPHABET</CardDescription>
              </div>
    
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Complete Demographic Framework</CardTitle>
                  <CardDescription>Every aspect of your identity matters for personalized guidance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        Age Categories
                      </h3>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                        <li>Infant's (0-2)</li>
                        <li>Toddler's (2-4)</li>
                        <li>-12 Teen's (5-12)</li>
                        <li>+13 Youth (13-17)</li>
                        <li>Young Adult's (18-25)</li>
                        <li>Adult's (26-64)</li>
                        <li>Elderly (65+)</li>
                      </ul>
                    </div>
    
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-primary" />
                        Bible
                      </h3>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                        <li>Bible Familiarity Level</li>
                        <li>Bible Version Preference</li>
                        <li>Reading Style (Visual/Text)</li>
                        <li>Audio Preference</li>
                      </ul>
                    </div>
    
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2">
                        <Church className="h-5 w-5 text-primary" />
                        Doctrine
                      </h3>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                        <li>Denominational Background</li>
                        <li>Doctrine Initial (for posts)</li>
                        <li>Doctrinal Maturity Level</li>
                        <li>Theological Perspective</li>
                      </ul>
                    </div>
    
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        Economic Class
                      </h3>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                        <li>Luxury</li>
                        <li>Mid Economic</li>
                        <li>Economic Challenges</li>
                        <li>Homeless</li>
                        <li>Incarcerated</li>
                      </ul>
                    </div>
    
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        Geographic
                      </h3>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                        <li>Geographic Location</li>
                        <li>State/Province</li>
                        <li>Nationality</li>
                        <li>Cultural Background</li>
                      </ul>
                    </div>
    
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2">
                        <Heart className="h-5 w-5 text-primary" />
                        Marital Status
                      </h3>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                        <li>Single</li>
                        <li>Married</li>
                        <li>Separated</li>
                        <li>Divorced</li>
                        <li>Un-Sure</li>
                        <li>Marginalized</li>
                        <li>Adopted</li>
                        <li>Fostered</li>
                        <li>Orphanage</li>
                        <li>Sanctuary</li>
                      </ul>
                    </div>
    
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2">
                        <Gauge className="h-5 w-5 text-primary" />
                        Maturity Level
                      </h3>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                        <li>1 - [BEGINNER]</li>
                        <li>2-4 - [GROWING]</li>
                        <li>5-7 - [MATURING]</li>
                        <li>8-9 - [ADVANCED]</li>
                        <li>10+ - [MATURITY]</li>
                        <li>With Visual's / Without Visual's</li>
                      </ul>
                    </div>
    
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2">
                        <Scale className="h-5 w-5 text-primary" />
                        Spiritual State
                      </h3>
                      <ul className="list-disc list-inside space-y-1 ml-4 text-sm text-muted-foreground">
                        <li>Thriving</li>
                        <li>Persevering to Thrive</li>
                        <li>Neutral</li>
                        <li>Challenged</li>
                        <li>Non-Christian</li>
                        <li>Jewish</li>
                        <li>Muslim</li>
                        <li>Buddhist</li>
                        <li>Hinduism</li>
                        <li>Unbeliever</li>
                        <li>Atheist</li>
                        <li>Satanic</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
    
            {/* CTA Section */}
            <section className="py-12">
              <Card className="border-2 shadow-xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground">
                <CardContent className="p-12 text-center space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Ready to Begin Your Personalized Journey?
                  </h2>
                  <p className="text-xl opacity-90 max-w-2xl mx-auto">
                    Join 2.4 billion believers worldwide in a spiritual movement that honors your unique story and calls you to your divine purpose.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                    <Button size="lg" variant="secondary" className="text-lg px-8">
                      Start Your Journey
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>
    </>
  );
}
