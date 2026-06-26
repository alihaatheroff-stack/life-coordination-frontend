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

export function DemographicsLifeAndSecurity() {
  return (
    <>
            {/* Age & Life Stage Section */}
            <section className="space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="outline" className="text-sm px-4 py-1">
                  <Baby className="h-4 w-4 mr-2" />
                  Every Stage of Life
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Age & Life Stage: Growing at Your Pace
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Spiritual maturity happens in seasons. Your journey is unique to your life stage.
                </p>
              </div>
    
              <div className="grid md:grid-cols-4 gap-4">
                <Card className="border-2 text-center">
                  <CardHeader>
                    <Baby className="h-8 w-8 text-primary mx-auto mb-2" />
                    <CardTitle className="text-lg">Infant & Toddler</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Ages 0-3: Introduction to God's love through simple stories and songs</p>
                  </CardContent>
                </Card>
    
                <Card className="border-2 text-center">
                  <CardHeader>
                    <UserCircle className="h-8 w-8 text-primary mx-auto mb-2" />
                    <CardTitle className="text-lg">Under 12</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Ages 4-11: Age-appropriate Bible stories, character building, and foundational faith</p>
                  </CardContent>
                </Card>
    
                <Card className="border-2 text-center">
                  <CardHeader>
                    <Sparkles className="h-8 w-8 text-primary mx-auto mb-2" />
                    <CardTitle className="text-lg">Teen & Young Adults</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Ages 12-25: Identity in Christ, peer relationships, and life decisions</p>
                  </CardContent>
                </Card>
    
                <Card className="border-2 text-center">
                  <CardHeader>
                    <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                    <CardTitle className="text-lg">Adults & Seniors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Ages 26+: Leadership, mentoring, legacy building, and deeper wisdom</p>
                  </CardContent>
                </Card>
              </div>
    
              <Card className="bg-muted/50 border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-6 w-6 text-primary" />
                    Economic & Social Class: Meeting You Where You Are
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                    God values everyone, everything, equally (James 2:1-9).
                  </blockquote>
                  <p>
                    Whether you live in luxury or face homelessness, your acknowledgement of your spiritual growth matters deeply.
                  </p>
    
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-background border">
                      <div className="flex items-start gap-3">
                        <Award className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Luxury</p>
                          <p className="text-sm text-muted-foreground">Unfortunately, many at this financial class haven't found God relevant or needy. They somehow independently filled their needs, but what a better difference it'll make with God emulating Cornelius.</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background border">
                      <div className="flex items-start gap-3">
                        <Home className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Mid-Class</p>
                          <p className="text-sm text-muted-foreground">Balancing work, family, and faith. Resources for practical application of biblical principles in daily life.</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background border">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Economic Challenges</p>
                          <p className="text-sm text-muted-foreground">Majority of this population believed God not as much thanks to the internet. We provide hope and practical support.</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background border">
                      <div className="flex items-start gap-3">
                        <Home className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Homelessness</p>
                          <p className="text-sm text-muted-foreground">God's love knows no address. Resources for finding community, support, and spiritual growth regardless of housing status.</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-background border md:col-span-2">
                      <div className="flex items-start gap-3">
                        <Lock className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold mb-1">Incarcerated</p>
                          <p className="text-sm text-muted-foreground">Some yearn, long for Him; many continue to reject Him. We provide resources for finding God even in the darkest places, with materials designed for those behind bars seeking transformation and hope.</p>
                        </div>
                      </div>
                    </div>
                  </div>
    
                  <div className="pt-4 border-t">
                    <p className="font-semibold mb-2">Life Coordination adapts:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Resources tailored to your current economic status</li>
                      <li>Encouragement transcending material wealth</li>
                      <li>Recognition of God's grace available to all</li>
                    </ul>
                    <p className="mt-4">
                      No matter your social status, everyone's welcome here. Faith journey is precious and different, in the same spirit.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>
    
            {/* Security & Support Section */}
            <section className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="h-6 w-6 text-primary" />
                      Personalized, Secure, and Continuous Support
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      With SSO, your progress, notes, and reflections are saved securely and accessible anytime, anywhere—across your devices.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <HandHeart className="h-5 w-5 text-primary mt-0.5" />
                        <span>No need to start over—your journey continues seamlessly</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Users className="h-5 w-5 text-primary mt-0.5" />
                        <span>Consistent, ongoing support from instructors, counselors, and AI helpers</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <HeartHandshake className="h-5 w-5 text-primary mt-0.5" />
                        <span>Connect with community members who share your values and journey</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
    
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-6 w-6 text-primary" />
                      Inclusive & Respectful of All Faith Journeys
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      Life Coordination honors every belief system in a spirit of love accompanied by truth.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <span>Other doctrines or traditions</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <span>Those exploring faith or seeking God</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <span>Those hesitant or questioning</span>
                      </li>
                    </ul>
                    <p className="pt-2 border-t italic">
                      Our platform gently guides without judgment, echoing Jesus' invitation to all: "Come, follow me." (Matthew 4:19)
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>
    
            {/* Summary Section */}
            <section className="space-y-8">
              <Card className="border-2 shadow-xl bg-gradient-to-br from-primary/10 via-background to-primary/5">
                <CardHeader className="text-center">
                  <Badge variant="outline" className="text-sm px-4 py-1 mb-4">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Summary
                  </Badge>
                  <CardTitle className="text-3xl md:text-4xl">
                    Personalized, God-Honoring Journey
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Your Personalized Journey in the Body of Christ
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <p className="text-lg text-center max-w-3xl mx-auto">
                    Life Coordination is built on a revolutionary truth: effective discipleship must be as unique as the individual. We honor the beautiful diversity of the Body of Christ by using demographic insights to provide a spiritual journey tailored specifically for you.
                  </p>
    
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-6 rounded-lg bg-background/50 border text-center">
                      <GraduationCap className="h-10 w-10 text-primary mx-auto mb-4" />
                      <h3 className="font-semibold text-lg mb-2">Your Doctrine, Your Maturity</h3>
                      <p className="text-sm text-muted-foreground">
                        We meet you where you are, respecting your doctrinal background and guiding you forward with teachings that match your maturity level.
                      </p>
                    </div>
                    <div className="p-6 rounded-lg bg-background/50 border text-center">
                      <BookOpen className="h-10 w-10 text-primary mx-auto mb-4" />
                      <h3 className="font-semibold text-lg mb-2">Your Bible, Your Way</h3>
                      <p className="text-sm text-muted-foreground">
                        Engage with God's Word on your terms—choose your preferred translation and learning style, from visual aids to pure text.
                      </p>
                    </div>
                    <div className="p-6 rounded-lg bg-background/50 border text-center">
                      <Target className="h-10 w-10 text-primary mx-auto mb-4" />
                      <h3 className="font-semibold text-lg mb-2">Your Mission, Your Context</h3>
                      <p className="text-sm text-muted-foreground">
                        We equip you to live out your faith within your specific economic and social sphere, transforming your environment into your mission field.
                      </p>
                    </div>
                  </div>
    
                  <div className="p-6 rounded-lg bg-primary/5 border-2 border-primary/20">
                    <h3 className="font-semibold text-xl mb-3 text-center">A Sanctuary for Transformation</h3>
                    <p className="text-center max-w-2xl mx-auto">
                      Following the model of Jesus, we welcome all—not to affirm sin, but to eradicate it through truth and grace. Our platform is a secure ecosystem featuring a Spiritual Vitality Dashboard to track your growth, age-specific resources for every life stage, and continuous support from a global community.
                    </p>
                  </div>
    
                  <div className="text-center space-y-4 pt-4">
                    <p className="text-xl font-semibold">
                      We are not just another platform; we are a personalized pathway for every believer to answer Christ's call.
                    </p>
                    <p className="text-lg text-primary">
                      Your journey to truth, love, and purpose starts here.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                      <Sparkles className="h-5 w-5" />
                      <span>Growing together toward truth, love, purpose!</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
    </>
  );
}
