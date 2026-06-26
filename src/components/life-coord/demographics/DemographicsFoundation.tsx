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

export function DemographicsFoundation() {
  return (
    <>
            {/* Why Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <FileText className="h-4 w-4 mr-2" />
                  Why It Matters
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Why Capture Church Demographics?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  To provide guidance and resources that fit your needs exactly, we need to know who you are.
                </p>
              </div>
    
              <Card className="border-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    One Body, Many Members
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <blockquote className="border-l-4 border-primary pl-6 py-4 bg-primary/5 rounded-r-lg italic text-lg">
                    "For just as each of us has one body with many members, and these members do not all have the same function..."
                    <footer className="mt-2 text-base not-italic text-muted-foreground flex items-center gap-2">
                      <Cross className="h-4 w-4" />
                      <span>1 Corinthians 12:12-14</span>
                    </footer>
                  </blockquote>
                  <p className="text-base leading-relaxed">
                    God made each of us one body but eventually separated through evolution and traditions. The Single Sign-On (SSO) demographic system helps us trace each story, so guidance and resources you receive fit your needs exactly.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4 pt-4">
                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 mt-1">
                          <GraduationCap className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Tailored Biblical Teaching</h3>
                          <p className="text-sm text-muted-foreground">Content that matches your learning style and maturity level</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 mt-1">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Doctrine Maturity Level</h3>
                          <p className="text-sm text-muted-foreground">Resources aligned with your spiritual growth stage</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 mt-1">
                          <Globe className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Cultural & Economic Background</h3>
                          <p className="text-sm text-muted-foreground">Honoring your unique life context and circumstances</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 mt-1">
                          <HeartHandshake className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Personalized Approach</h3>
                          <p className="text-sm text-muted-foreground">No generic, one-size-fits-all solutions—just for you</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
    
            {/* Bible Versions Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Your Choice Matters
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Which Bible Version Do You Want Easily Accessible?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  We must hear from YOU! Your preference helps us better elevate your faith.
                </p>
              </div>
    
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-2 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-2">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>King James Version (KJV)</CardTitle>
                    <CardDescription>Poetic beauty and traditional language</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">The classic translation that has inspired generations with its majestic prose and timeless elegance.</p>
                  </CardContent>
                </Card>
    
                <Card className="border-2 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-2">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>New International Version (NIV)</CardTitle>
                    <CardDescription>Clearer, modern language</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Contemporary translation that makes God's Word accessible and understandable for today's readers.</p>
                  </CardContent>
                </Card>
    
                <Card className="border-2 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-2">
                      <ImageIcon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Audio & Visual Guides</CardTitle>
                    <CardDescription>Multi-sensory learning experience</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Engage with Scripture through audio Bibles, visual aids, infographics, and video teachings.</p>
                  </CardContent>
                </Card>
              </div>
    
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cross className="h-6 w-6 text-primary" />
                    Bible Versions: Your Faith, Your Way
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Different people connect with God's Word differently. Some find comfort in traditional Bible translations; others prefer contemporary language. Some read best with visual, image aids, while others focus better on pure text.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-background/50 border">
                      <div className="flex items-start gap-3">
                        <ImageIcon className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Visual Learners</p>
                          <p className="text-sm text-muted-foreground">Understand scripture better with images, infographics, and video teachings.</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background/50 border">
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Text-Focused Readers</p>
                          <p className="text-sm text-muted-foreground">Prefer a clean, distraction-free text experience to dive deep into God's Word.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <p className="font-semibold mb-2">At Life Coordination, you choose:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Your preferred Bible version (KJV, NIV, ESV, NASB, or others)</li>
                      <li>Whether you want visual support or a pure reading experience</li>
                      <li>Audio options for on-the-go learning</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </section>
    
            {/* Doctrine Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <Building2 className="h-4 w-4 mr-2" />
                  Unity in Diversity
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Why Non-Denominational? Why Other Doctrines?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Life Coordination welcomes all teachings. Our goal is unity in Christ while respecting diversity.
                </p>
              </div>
    
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      Non-Denominational
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Emphasizes a direct relationship with Jesus without institutional barriers. Focus on the core message of the Gospel and personal connection with Christ.
                    </p>
                  </CardContent>
                </Card>
    
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      Other Doctrines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Respects various biblical interpretations and traditions, fostering healthy dialogue. We honor Apostolic, Baptist, Catholic, Methodist, Presbyterian, and more.
                    </p>
                  </CardContent>
                </Card>
              </div>
    
              <Card className="bg-muted/50 border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    Doctrine Recognition
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    We recognize different doctrinal backgrounds: Apostolic, Baptist, Catholic, Non-Denominational, Methodist, Presbyterian, Lutheran, Pentecostal, and more. This helps ensure that:
                  </p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="flex items-start gap-2">
                      <Cross className="h-5 w-5 text-primary mt-0.5" />
                      <p className="text-sm">Your spiritual journey respects your beliefs</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                      <p className="text-sm">Teachings align with your faith tradition, nurturing your growth</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <HeartHandshake className="h-5 w-5 text-primary mt-0.5" />
                      <p className="text-sm">Building bridges, not walls, as Jesus taught (Luke 9:50)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
    
            {/* Transformational Pledge Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <Target className="h-4 w-4 mr-2" />
                  Your Commitment
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Transformational Pledge: Personalize JN's
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Commit to your personalized spiritual journey with Life Coordination
                </p>
              </div>
    
              <Card className="border-2 shadow-lg bg-gradient-to-br from-primary/5 to-background">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Star className="h-6 w-6 text-primary" />
                    The Transformational Pledge
                  </CardTitle>
                  <CardDescription>Your commitment to personalizing your journey</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-lg leading-relaxed">
                    The Transformational Pledge is your personal commitment to engage fully with Life Coordination's personalized approach. By taking this pledge, you're committing to:
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-background border">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Active Participation</p>
                          <p className="text-sm text-muted-foreground">Engage with resources tailored specifically for you</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background border">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Honest Self-Assessment</p>
                          <p className="text-sm text-muted-foreground">Provide accurate demographic information for better guidance</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background border">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Spiritual Growth</p>
                          <p className="text-sm text-muted-foreground">Commit to your journey of faith and transformation</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background border">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Community Engagement</p>
                          <p className="text-sm text-muted-foreground">Connect with others on similar spiritual paths</p>
                        </div>
                      </div>
                    </div>
                  </div>
    
                  <div className="pt-4 border-t">
                    <Button size="lg" className="w-full md:w-auto">
                      Take the Pledge
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>
    
            {/* Maturity Levels Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <Award className="h-4 w-4 mr-2" />
                  Your Growth Path
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Committed, Doctrinal, Maturity Levels
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Track your spiritual maturity across different dimensions of your faith journey
                </p>
              </div>
    
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="h-6 w-6 text-primary" />
                    Maturity Assessment Framework
                  </CardTitle>
                  <CardDescription>Understanding where you are and where God is calling you next</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p>
                    Our maturity level system helps you understand your current spiritual state and identify areas for growth. Each level represents a different stage of commitment and understanding in your faith journey.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-primary" />
                        Doctrinal Maturity
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Your understanding of biblical doctrine, theology, and scriptural interpretation. From basic knowledge to deep theological insight.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <Heart className="h-4 w-4 text-primary" />
                        Spiritual Maturity
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Your depth of relationship with God, prayer life, and spiritual disciplines. From new believer to mature disciple.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <Users className="h-4 w-4 text-primary" />
                        Relational Maturity
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Your ability to love others, serve the community, and build healthy relationships. From self-focused to others-focused.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50 border">
                      <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <Target className="h-4 w-4 text-primary" />
                        Practical Maturity
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Your application of faith in daily life, work, and decision-making. From theory to practice.
                      </p>
                    </div>
                  </div>
    
                  <div className="pt-4 border-t">
                    <Button variant="outline" className="w-full md:w-auto">
                      View Example Maturity Assessment
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>
    
            {/* Dashboard Gauges Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <Gauge className="h-4 w-4 mr-2" />
                  Real-Time Tracking
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Dashboard Gauges: 1-10 Identifiers
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  See your growth in real-time across all areas of your life
                </p>
              </div>
    
              <Card className="border-2 shadow-lg bg-gradient-to-br from-primary/5 via-background to-primary/5">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Heart className="h-6 w-6 text-primary" />
                    Your Spiritual Vitality Dashboard
                  </CardTitle>
                  <CardDescription>See Your Growth in Real-Time</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-lg leading-relaxed">
                    At Life Coordination, we believe growth should be visible. Your personal dashboard features intuitive Gauges (1-10) that track your maturity level across key areas of your life—from prayer and scripture study to work-life balance and community service.
                  </p>
                  <p className="text-base text-muted-foreground">
                    These aren't grades; they're a personalized map of your journey, helping you see your strengths and identify areas God is calling you to grow next.
                  </p>
    
                  <div className="grid md:grid-cols-3 gap-4 pt-4">
                    <div className="p-4 rounded-lg bg-background/50 border text-center">
                      <Gauge className="h-8 w-8 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold mb-1">Work-Life Balance</h3>
                      <p className="text-sm text-muted-foreground">Track balance across all WLB categories</p>
                    </div>
                    <div className="p-4 rounded-lg bg-background/50 border text-center">
                      <MessageCircle className="h-8 w-8 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold mb-1">Spiritual Disciplines</h3>
                      <p className="text-sm text-muted-foreground">Prayer, study, worship, and more</p>
                    </div>
                    <div className="p-4 rounded-lg bg-background/50 border text-center">
                      <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold mb-1">Community Service</h3>
                      <p className="text-sm text-muted-foreground">Your impact in serving others</p>
                    </div>
                  </div>
    
                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground mb-4">
                      AI translation assistance: For each life category, and niched categories of work life balance (WLB), your dashboard provides personalized insights and recommendations.
                    </p>
                    <Button className="w-full md:w-auto">
                      View Your Dashboard
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>
    </>
  );
}
