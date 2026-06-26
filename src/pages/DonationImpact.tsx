import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Heart, 
  Users, 
  Target, 
  Trophy, 
  Droplet, 
  BookOpen, 
  Utensils,
  TrendingUp,
  Calendar,
  DollarSign,
  Award,
  ArrowRight
} from "lucide-react";
import { format } from "date-fns";
import { useDonationImpact } from "@/hooks/useDonationImpact";

export default function DonationImpact() {
  const navigate = useNavigate();
  const { stats, userProgress, yearlyGoal, goalProgress } = useDonationImpact();

  // Sample impact highlights
  const impactHighlights = [
    {
      icon: BookOpen,
      title: "Built 3 new classrooms with community support",
      description: "Thanks to generous donors, we completed construction of three fully-equipped classrooms, providing quality education space for 150 children in rural communities.",
      updatedOn: "2025-10-15",
      color: "text-blue-600"
    },
    {
      icon: Droplet,
      title: "Provided clean water to 5 rural communities",
      description: "Five new water wells were drilled and maintained, bringing safe drinking water to over 2,000 people who previously walked miles for water.",
      updatedOn: "2025-10-01",
      color: "text-cyan-600"
    },
    {
      icon: Utensils,
      title: "Fed 120 families in the last outreach",
      description: "Our monthly food distribution program reached 120 families in need, providing nutritious meals and essential supplies to help them through difficult times.",
      updatedOn: "2025-09-28",
      color: "text-orange-600"
    }
  ];

  // Sample stories
  const impactStories = [
    {
      id: "1",
      title: "School Library Completed!",
      description: "A brand new library with over 1,000 books now serves students from three local schools. Children have access to educational resources that will transform their learning experience.",
      image_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500",
      category: "Education",
      updated_at: "2025-10-20"
    },
    {
      id: "2",
      title: "Community Health Center Opens",
      description: "Our new health center provides free medical care to underserved communities. Equipped with modern facilities and staffed by dedicated healthcare workers.",
      image_url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500",
      category: "Healthcare",
      updated_at: "2025-10-10"
    },
    {
      id: "3",
      title: "Before & After: Clean Water Well",
      description: "See the transformation! From carrying water for miles to having fresh, clean water right in the village. Lives changed through your generosity.",
      image_url: "https://images.unsplash.com/photo-1541090874-4e9e4e97e09f?w=500",
      category: "Water",
      updated_at: "2025-09-25"
    }
  ];

  const fundAllocation = [
    { category: "Community Development", percentage: 40, color: "bg-blue-500" },
    { category: "Education", percentage: 30, color: "bg-green-500" },
    { category: "Outreach Programs", percentage: 20, color: "bg-purple-500" },
    { category: "Administration", percentage: 10, color: "bg-gray-500" }
  ];

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-br from-journey-bg via-background to-journey-card">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Donation Impact – See What Your Giving Has Achieved
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
              We believe in transparency. Here's how your donations are changing lives and supporting causes.
            </p>
            <Button size="lg" onClick={() => navigate("/donations")} className="gap-2">
              <Heart className="h-5 w-5" />
              Make a Donation Now
            </Button>
          </div>

          {/* Impact Highlights Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              <Trophy className="h-8 w-8 text-journey-gold" />
              Impact Highlights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {impactHighlights.map((highlight, index) => (
                <Card key={index} className="featured-card">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-muted ${highlight.color}`}>
                        <highlight.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{highlight.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm mb-4">
                      {highlight.description}
                    </CardDescription>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>Updated on {format(new Date(highlight.updatedOn), "MMM d, yyyy")}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Donation Summary & Progress Stats */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              <TrendingUp className="h-8 w-8 text-journey-green" />
              Impact at a Glance
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="featured-card">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-green-100">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Donations</p>
                      <p className="text-2xl font-bold">${stats.totalDonations.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="featured-card">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-blue-100">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Donors</p>
                      <p className="text-2xl font-bold">{stats.totalDonors}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="featured-card">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-purple-100">
                      <Target className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Projects Funded</p>
                      <p className="text-2xl font-bold">{stats.projectsFunded}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="featured-card">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-orange-100">
                      <Trophy className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Goals Achieved</p>
                      <p className="text-2xl font-bold">{stats.goalsAchieved} of 10</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Yearly Goal Progress */}
            <Card className="featured-card">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Target className="h-6 w-6 text-journey-green" />
                  2025 Annual Goal Progress
                </CardTitle>
                <CardDescription>
                  Together, we're making incredible progress toward our year-end goal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-4xl font-bold text-journey-green">
                        ${stats.totalDonations.toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">raised</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-semibold text-muted-foreground">
                        ${yearlyGoal.toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">goal</p>
                    </div>
                  </div>
                  <Progress value={goalProgress} className="h-4" />
                  <p className="text-center text-lg font-semibold">
                    {goalProgress.toFixed(1)}% of annual goal achieved
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* User Progress Widget */}
          {userProgress && (
            <section className="mb-16">
              <Card className="bg-gradient-to-br from-journey-green/10 to-journey-lavender/10 border-journey-green/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-6 w-6 text-journey-gold" />
                    Your Impact Journey
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-journey-green">
                        ${userProgress.totalDonated.toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">Total Donated</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-journey-lavender">
                        {userProgress.campaignsSupported}
                      </p>
                      <p className="text-sm text-muted-foreground">Goals Helped Fund</p>
                    </div>
                    <div className="text-center">
                      <Badge variant="secondary" className="text-lg px-4 py-2">
                        {userProgress.badge} Badge
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-2">Current Reward</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          )}

          {/* Stories & Gallery Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              <Heart className="h-8 w-8 text-destructive" />
              Stories of Impact
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {impactStories.map((story) => (
                <Card key={story.id} className="featured-card overflow-hidden">
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={story.image_url}
                      alt={story.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <Badge className="w-fit mb-2">{story.category}</Badge>
                    <CardTitle className="text-xl">{story.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {story.description}
                    </CardDescription>
                    <Button variant="outline" className="w-full gap-2">
                      Read More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Testimonial */}
            <Card className="mt-8 bg-muted/50">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <Heart className="h-12 w-12 text-destructive mb-4" />
                  <p className="text-xl italic mb-4 max-w-2xl">
                    "Thanks to your donations, we finally have a clean water well in our village! 
                    Our children no longer have to miss school to fetch water from far away."
                  </p>
                  <p className="font-semibold">— Grace, Community Member</p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* How Funds Are Used */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
              <TrendingUp className="h-8 w-8 text-journey-emerald" />
              Where Your Money Goes
            </h2>
            <Card className="featured-card">
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {fundAllocation.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">{item.category}</span>
                        <span className="text-muted-foreground">{item.percentage}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                        <div
                          className={`h-full ${item.color} transition-all duration-500`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-center text-muted-foreground">
                    <strong>Transparency Commitment:</strong> All financial reports are updated monthly for full transparency. 
                    We ensure every dollar makes the maximum impact.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Bottom CTA */}
          <div className="text-center">
            <Card className="featured-card bg-gradient-to-br from-journey-green/10 to-journey-gold/10">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Every donation, no matter the size, creates real change in people's lives. 
                  Join our community of givers today.
                </p>
                <Button size="lg" onClick={() => navigate("/donations")} className="gap-2">
                  <Heart className="h-5 w-5" />
                  Make a Donation Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
