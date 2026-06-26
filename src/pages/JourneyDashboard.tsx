import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useJourneyDashboard } from "@/hooks/useJourneyDashboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageLayout } from "@/components/layout/PageLayout";
import { CircularProgress } from "@/components/journey/CircularProgress";
import {
  BookOpen,
  Heart,
  Video,
  Users,
  GraduationCap,
  CheckCircle2,
  Circle,
  Lock,
  Flame,
  Target,
  Calendar,
  MessageCircle,
  Sparkles,
  HandHeart,
  TrendingUp,
} from "lucide-react";

interface JourneyStep {
  number: number;
  title: string;
  description: string;
  route?: string;
  icon: any;
  category: 'foundation' | 'growth' | 'practice' | 'community';
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: 1,
    title: "Select Your Current State",
    description: "Identify where you are: Thriving, Persevering, Neutral, or Challenged",
    route: "/system",
    icon: Target,
    category: 'foundation',
  },
  {
    number: 2,
    title: "Work-Life Balance",
    description: "Focus on building harmony between Spirit, Soul, and Body",
    route: "/system",
    icon: Heart,
    category: 'foundation',
  },
  {
    number: 3,
    title: "A-Z Life Category Selection",
    description: "Choose topics that matter to you across all life areas",
    route: "/system",
    icon: BookOpen,
    category: 'foundation',
  },
  {
    number: 4,
    title: "Learn",
    description: "Begin structured, God-centered learning",
    route: "/platforms",
    icon: GraduationCap,
    category: 'growth',
  },
  {
    number: 5,
    title: "Instructor Guidance",
    description: "Get real-time or scheduled check-ins from trained instructors",
    route: "/instructors",
    icon: Users,
    category: 'growth',
  },
  {
    number: 6,
    title: "Bible Foundation",
    description: "Engage with God's Word in multiple versions and formats",
    route: "/bible",
    icon: BookOpen,
    category: 'foundation',
  },
  {
    number: 7,
    title: "Step Devotionals",
    description: "Daily, weekly guided devotionals tailored to your state",
    route: "/articles",
    icon: Calendar,
    category: 'growth',
  },
  {
    number: 8,
    title: "Series",
    description: "Access segmented, thematic teachings that build upon devotionals",
    route: "/videos",
    icon: Video,
    category: 'growth',
  },
  {
    number: 9,
    title: "Reflections",
    description: "Personal scripture-based prompts for journaling and prayer",
    icon: MessageCircle,
    category: 'practice',
  },
  {
    number: 10,
    title: "Practice (Do Unto Others)",
    description: "Apply what you've learned in real-life relationships",
    route: "/community",
    icon: HandHeart,
    category: 'practice',
  },
  {
    number: 11,
    title: "Periodics",
    description: "Regular reminders to encounter those connected to you",
    icon: Calendar,
    category: 'practice',
  },
  {
    number: 12,
    title: "Sphere Community",
    description: "Engage with others through forums, groups, and shared resources",
    route: "/social",
    icon: Users,
    category: 'community',
  },
  {
    number: 13,
    title: "Accountability Partnerships",
    description: "Connect with mentors and accountability partners",
    route: "/instructors",
    icon: Users,
    category: 'community',
  },
  {
    number: 14,
    title: "Advisory Teacher",
    description: "Get encouragement and correction rooted in truth",
    route: "/instructors",
    icon: GraduationCap,
    category: 'community',
  },
  {
    number: 15,
    title: "Counselor",
    description: "Professional guidance for deeper life challenges",
    route: "/instructors",
    icon: Heart,
    category: 'community',
  },
  {
    number: 16,
    title: "AI Companion",
    description: "Toggle AI tools for personalized prompts and guidance",
    route: "/life-coord/settings",
    icon: Sparkles,
    category: 'growth',
  },
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'foundation':
      return <BookOpen className="h-5 w-5" />;
    case 'growth':
      return <TrendingUp className="h-5 w-5" />;
    case 'practice':
      return <HandHeart className="h-5 w-5" />;
    case 'community':
      return <Users className="h-5 w-5" />;
    default:
      return <Circle className="h-5 w-5" />;
  }
};

import { useJourneyDashboard } from "@/hooks/useJourneyDashboard";

export default function JourneyDashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { loading, journeyProgress, streakCount, userName } = useJourneyDashboard();

  const completedSteps = journeyProgress.length;
  const completionPercentage = Math.round((completedSteps / 16) * 100);
  const nextStep = JOURNEY_STEPS.find((step) => !journeyProgress.includes(step.number));

  const handleNavigate = (route?: string) => {
    if (route) {
      navigate(route);
    } else {
      toast({
        title: "Coming Soon",
        description: "This feature is under development",
      });
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center bg-journey-bg">
          <div className="animate-pulse text-muted-foreground">Loading your journey...</div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="min-h-screen bg-journey-bg">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Welcome Back, {userName}!</h1>
            <p className="text-muted-foreground text-lg">
              Continue your spiritual journey
            </p>
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Left Column: Progress Tracker */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-center">Your Progress</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                  <CircularProgress 
                    totalSteps={16} 
                    completedSteps={completedSteps}
                    size={220}
                    strokeWidth={14}
                  />
                  
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 w-full mt-6">
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-journey-emerald">{completionPercentage}%</div>
                      <p className="text-xs text-muted-foreground mt-1">Complete</p>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-2xl font-bold flex items-center justify-center gap-1">
                        <Flame className="h-5 w-5 text-orange-500" />
                        {streakCount}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Day Streak</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Middle Column: Current Step */}
            <div className="lg:col-span-2">
              {nextStep && (
                <Card className="shadow-lg border-2 border-journey-green/30">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="mb-2">Current Step</Badge>
                      <Badge variant="outline">Step {nextStep.number}</Badge>
                    </div>
                    <CardTitle className="text-2xl">{nextStep.title}</CardTitle>
                    <CardDescription className="text-base">{nextStep.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 rounded-full ${
                        nextStep.category === 'foundation' ? 'bg-journey-gold/20 text-journey-gold' :
                        nextStep.category === 'growth' ? 'bg-journey-green/20 text-journey-green' :
                        nextStep.category === 'practice' ? 'bg-journey-lavender/20 text-journey-lavender' :
                        'bg-journey-emerald/20 text-journey-emerald'
                      }`}>
                        {getCategoryIcon(nextStep.category)}
                      </div>
                      <div>
                        <p className="font-medium capitalize">{nextStep.category} Phase</p>
                        <p className="text-sm text-muted-foreground">Build your spiritual foundation</p>
                      </div>
                    </div>
                    <Button 
                      onClick={() => handleNavigate(nextStep.route)} 
                      className="w-full bg-gradient-journey hover:opacity-90 text-white font-semibold py-6 text-lg"
                      size="lg"
                    >
                      Continue Journey
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Quick Access Bar */}
              <Card className="mt-6 shadow-lg">
                <CardHeader>
                  <CardTitle>Quick Access</CardTitle>
                  <CardDescription>Jump to key areas of your journey</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <Button 
                      variant="outline" 
                      className="flex flex-col h-20 gap-2 hover:bg-journey-green/10 hover:border-journey-green"
                      onClick={() => handleNavigate("/bible")}
                    >
                      <BookOpen className="h-5 w-5" />
                      <span className="text-xs">Bible</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex flex-col h-20 gap-2 hover:bg-journey-lavender/10 hover:border-journey-lavender"
                      onClick={() => handleNavigate("/articles")}
                    >
                      <Heart className="h-5 w-5" />
                      <span className="text-xs">Devotionals</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex flex-col h-20 gap-2 hover:bg-journey-gold/10 hover:border-journey-gold"
                      onClick={() => handleNavigate("/videos")}
                    >
                      <TrendingUp className="h-5 w-5" />
                      <span className="text-xs">Series</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex flex-col h-20 gap-2 hover:bg-journey-emerald/10 hover:border-journey-emerald"
                      onClick={() => handleNavigate("/bible")}
                    >
                      <HandHeart className="h-5 w-5" />
                      <span className="text-xs">Practice</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex flex-col h-20 gap-2 hover:bg-journey-green/10 hover:border-journey-green"
                      onClick={() => handleNavigate("/community")}
                    >
                      <Users className="h-5 w-5" />
                      <span className="text-xs">Community</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex flex-col h-20 gap-2 hover:bg-journey-lavender/10 hover:border-journey-lavender"
                      onClick={() => handleNavigate("/instructors")}
                    >
                      <GraduationCap className="h-5 w-5" />
                      <span className="text-xs">Instructors</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Next Recommended Step Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Next Recommended Step</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {JOURNEY_STEPS.slice(0, 8).map((step) => {
                const isCompleted = journeyProgress.includes(step.number);
                const isCurrent = step.number === nextStep?.number;
                const isLocked = nextStep ? step.number > nextStep.number : false;

                return (
                  <Card 
                    key={step.number}
                    className={`relative overflow-hidden transition-all hover:shadow-md ${
                      isCurrent ? 'border-journey-green shadow-lg ring-2 ring-journey-green/20' : 
                      isCompleted ? 'border-journey-emerald/50 bg-journey-emerald/5' : 
                      isLocked ? 'opacity-60' : ''
                    }`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="outline" className="text-xs">Step {step.number}</Badge>
                        <div>
                          {isCompleted && <CheckCircle2 className="h-5 w-5 text-journey-emerald" />}
                          {isCurrent && <Circle className="h-5 w-5 text-journey-green fill-journey-green" />}
                          {isLocked && <Lock className="h-5 w-5 text-muted-foreground" />}
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg flex-shrink-0 ${
                          isCompleted ? 'bg-journey-emerald/20 text-journey-emerald' : 
                          isCurrent ? 'bg-journey-green/20 text-journey-green' : 
                          'bg-muted text-muted-foreground'
                        }`}>
                          {getCategoryIcon(step.category)}
                        </div>
                        <CardTitle className="text-base leading-tight">{step.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{step.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge 
                          variant="secondary" 
                          className="text-xs capitalize"
                        >
                          {step.category}
                        </Badge>
                        {step.route && !isLocked && (
                          <Button 
                            size="sm" 
                            variant={isCurrent ? "default" : "ghost"}
                            onClick={() => handleNavigate(step.route!)}
                            className={isCurrent ? "bg-journey-green hover:bg-journey-green/90" : ""}
                          >
                            {isCompleted ? "Review" : isCurrent ? "Start" : "View"}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
