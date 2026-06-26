import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Video, Users, MessageCircle, BookOpen, Globe, FileText, MessageSquare, UserCheck, Sparkles, Play, Heart, GraduationCap, Shield } from "lucide-react";
import { Link } from "react-router-dom";

interface JourneyResponses {
  doctrinal_maturity?: string;
  spirit_assessment?: string;
  soul_assessment?: string;
  body_assessment?: string;
  wlb_category?: string;
  current_state?: string;
  perspective?: string;
  topic_selection?: string;
  az_topic?: string;
  sub_category?: string;
}

interface DashboardRecommendationsProps {
  responses: JourneyResponses | null;
}

// Mock counselors data based on WLB categories
const getCounselorsForCategory = (category: string) => {
  const counselors: { [key: string]: any[] } = {
    self: [
      { id: "1", name: "Pastor Sarah Johnson", avatar: "/placeholder.svg", specialty: "Anxiety & Depression", doctrine: "Baptist", available: true },
      { id: "2", name: "Dr. Michael Chen", avatar: "/placeholder.svg", specialty: "Identity & Self-Worth", doctrine: "Non-denominational", available: true },
      { id: "3", name: "Sister Maria Rodriguez", avatar: "/placeholder.svg", specialty: "Trauma Recovery", doctrine: "Catholic", available: false },
    ],
    family: [
      { id: "4", name: "Pastor David Williams", avatar: "/placeholder.svg", specialty: "Family Restoration", doctrine: "Methodist", available: true },
      { id: "5", name: "Dr. Ruth Thompson", avatar: "/placeholder.svg", specialty: "Parent-Child Relations", doctrine: "Presbyterian", available: true },
    ],
    career: [
      { id: "7", name: "Minister Paul Anderson", avatar: "/placeholder.svg", specialty: "Career Transitions", doctrine: "Pentecostal", available: true },
      { id: "8", name: "Coach Rebecca Lee", avatar: "/placeholder.svg", specialty: "Work-Life Balance", doctrine: "Non-denominational", available: true },
    ],
    faith: [
      { id: "9", name: "Pastor Emmanuel Okonkwo", avatar: "/placeholder.svg", specialty: "Discipleship", doctrine: "Evangelical", available: true },
      { id: "10", name: "Sister Grace Kim", avatar: "/placeholder.svg", specialty: "Prayer & Fasting", doctrine: "Methodist", available: true },
    ],
    finance: [
      { id: "11", name: "Deacon Robert Taylor", avatar: "/placeholder.svg", specialty: "Biblical Stewardship", doctrine: "Baptist", available: true },
      { id: "12", name: "Minister Lisa White", avatar: "/placeholder.svg", specialty: "Debt Freedom", doctrine: "Non-denominational", available: true },
    ],
  };
  
  return counselors[category] || counselors.self;
};

// Mock sphere content based on category
const getSphereContent = (category: string, topic?: string) => {
  return {
    groups: [
      { id: "g1", name: `${(category || "faith").toUpperCase()} Support Group`, members: 234 },
      { id: "g2", name: `Overcoming ${topic || category || "Challenges"}`, members: 156 },
    ],
    forums: [
      { id: "f1", name: `${(category || "faith").toUpperCase()} Discussion`, posts: 89 },
      { id: "f2", name: `${topic || category || "General"} Q&A`, posts: 45 },
    ],
    articles: [
      { id: "a1", title: `How to Navigate ${topic || category || "Life"}`, author: "Pastor J. Smith" },
      { id: "a2", title: `Biblical Perspective on ${topic || category || "Growth"}`, author: "Dr. M. Williams" },
    ],
  };
};

// Mock series based on topic
const getSeriesForTopic = (topic?: string) => {
  return [
    { id: "s1", title: `${topic || "Faith"} Foundations`, episodes: 12, progress: 0 },
    { id: "s2", title: `Growing Through ${topic || "Challenges"}`, episodes: 8, progress: 0 },
    { id: "s3", title: "Daily Devotional Series", episodes: 30, progress: 0 },
  ];
};

const DashboardRecommendations = ({ responses }: DashboardRecommendationsProps) => {
  const category = responses?.wlb_category || "self";
  const topic = responses?.topic_selection || responses?.az_topic || "";
  const currentState = responses?.current_state || "";

  const counselors = getCounselorsForCategory(category);
  const sphereContent = getSphereContent(category, topic);
  const series = getSeriesForTopic(topic);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">
                Your Personalized Journey Awaits
              </h3>
              <p className="text-muted-foreground">
                Based on your selections, we've curated resources to support your growth in{" "}
                <span className="font-medium text-primary">{category.toUpperCase()}</span>
                {topic && (
                  <> with a focus on <span className="font-medium text-primary">{topic.toUpperCase()}</span></>
                )}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Path Summary */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Your Life Coordination Path</CardTitle>
          <CardDescription>Based on your journey responses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {currentState && (
              <div className="p-3 bg-muted rounded-lg">
                <div className="text-xs text-muted-foreground">State</div>
                <div className="font-semibold text-sm">{currentState.toUpperCase()}</div>
              </div>
            )}
            <div className="p-3 bg-muted rounded-lg">
              <div className="text-xs text-muted-foreground">Category</div>
              <div className="font-semibold text-sm">{category.toUpperCase()}</div>
            </div>
            {responses?.perspective && (
              <div className="p-3 bg-muted rounded-lg">
                <div className="text-xs text-muted-foreground">Perspective</div>
                <div className="font-semibold text-sm">{responses.perspective.toUpperCase()}</div>
              </div>
            )}
            {topic && (
              <div className="p-3 bg-muted rounded-lg">
                <div className="text-xs text-muted-foreground">Topic</div>
                <div className="font-semibold text-sm">{topic.toUpperCase()}</div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Counselors Section */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Recommended Counselors</CardTitle>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to={`/referrals?type=counselor&category=${category}`}>
                See All
              </Link>
            </Button>
          </div>
          <CardDescription>
            Available counselors specializing in {topic || category}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {counselors.slice(0, 3).map((counselor) => (
              <div key={counselor.id} className="p-4 border rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Avatar>
                    <AvatarImage src={counselor.avatar} />
                    <AvatarFallback>{counselor.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate">{counselor.name}</div>
                    <div className="text-xs text-muted-foreground">{counselor.doctrine}</div>
                  </div>
                  <Badge variant={counselor.available ? "default" : "secondary"} className="text-xs shrink-0">
                    {counselor.available ? "Available" : "Busy"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{counselor.specialty}</p>
                <Button asChild size="sm" className="w-full" disabled={!counselor.available}>
                  <Link to={`/referrals/${counselor.id}`}>
                    Connect
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Teaching Series */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Play className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Recommended Series</CardTitle>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/videos">View All Series</Link>
            </Button>
          </div>
          <CardDescription>Teaching series tailored to your journey</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {series.map((s) => (
              <div key={s.id} className="p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="aspect-video bg-muted rounded-md mb-3 flex items-center justify-center">
                  <Play className="w-10 h-10 text-muted-foreground" />
                </div>
                <h4 className="font-medium text-sm mb-1">{s.title}</h4>
                <p className="text-xs text-muted-foreground">{s.episodes} episodes</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sphere Content - Groups, Forums, Articles */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              <CardTitle className="text-lg">Community Sphere</CardTitle>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/community">View Full Community</Link>
            </Button>
          </div>
          <CardDescription>Groups, Forums, and Articles for you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Groups */}
          <div>
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <Users className="w-4 h-4" /> Groups
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {sphereContent.groups.map((group) => (
                <Link key={group.id} to={`/groups/${group.id}`} className="p-3 border rounded-lg hover:bg-accent transition-colors">
                  <div className="font-medium text-sm">{group.name}</div>
                  <div className="text-xs text-muted-foreground">{group.members} members</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Forums */}
          <div>
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" /> Forums
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {sphereContent.forums.map((forum) => (
                <Link key={forum.id} to={`/forums/${forum.id}`} className="p-3 border rounded-lg hover:bg-accent transition-colors">
                  <div className="font-medium text-sm">{forum.name}</div>
                  <div className="text-xs text-muted-foreground">{forum.posts} posts</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Articles */}
          <div>
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" /> Articles
            </h4>
            <div className="space-y-2">
              {sphereContent.articles.map((article) => (
                <Link key={article.id} to={`/articles/${article.id}`} className="p-3 border rounded-lg hover:bg-accent transition-colors block">
                  <div className="font-medium text-sm">{article.title}</div>
                  <div className="text-xs text-muted-foreground">By {article.author}</div>
                </Link>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <MessageCircle className="w-5 h-5 text-primary" />
              <h4 className="font-semibold">Meet Someone</h4>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Connect with others who share your situation
            </p>
            <Button asChild size="sm" className="w-full">
              <Link to="/random-chat">Start Chat</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Video className="w-5 h-5 text-primary" />
              <h4 className="font-semibold">Video Rooms</h4>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Join live discussions on your topics
            </p>
            <Button asChild size="sm" variant="secondary" className="w-full">
              <Link to="/video-rooms">Enter Rooms</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <BookOpen className="w-5 h-5 text-primary" />
              <h4 className="font-semibold">Devotionals</h4>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Daily guided spiritual readings
            </p>
            <Button asChild size="sm" variant="outline" className="w-full">
              <Link to="/step-devotionals">Start Today</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardRecommendations;
