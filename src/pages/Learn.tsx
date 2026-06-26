import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, getStoredUser, clearTokens, authApi, getRefreshToken } from "@/lib/api";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  BookOpen, GraduationCap, Heart, Search, Play, Clock,
  Award, TrendingUp, CheckCircle, Star, Users, Calendar,
  LayoutGrid, Compass, Bell, Settings, LogOut, User,
  Video, FileText, Trophy, Target, Flame, BookMarked
} from "lucide-react";

const Learn = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    setUser(isAuthenticated() ? getStoredUser() : null);
    setLoading(false);
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageLayout>
    );
  }

  // Logged-in LMS Dashboard view
  if (user) {
    return (
      <PageLayout>
        <div className="flex min-h-[calc(100vh-80px)]">
          {/* Left Sidebar */}
          <aside className="w-64 border-r bg-card/50 p-4 hidden lg:block">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl">JN-LEARN</span>
            </div>
            
            <nav className="space-y-1">
              {[
                { icon: LayoutGrid, label: "Dashboard", active: true, path: "/learn" },
                { icon: BookOpen, label: "My Courses", path: "/learn" },
                { icon: Video, label: "Live Classes", path: "/live-streams" },
                { icon: Trophy, label: "Achievements", path: "/achievements" },
                { icon: Calendar, label: "Schedule", path: "/calendar-sync" },
                { icon: User, label: "Profile", path: "/social-profile" },
                { icon: Settings, label: "Settings", path: "/life-coord/settings" },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                    item.active 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
              <button
                onClick={async () => {
                  const rt = getRefreshToken();
                  if (rt) {
                    try {
                      await authApi.logout(rt);
                    } catch {
                      /* best-effort */
                    }
                  }
                  clearTokens();
                  setUser(null);
                  navigate("/landing");
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors hover:bg-muted text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-5 w-5" />
                <span className="font-medium">Logout</span>
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-4 lg:p-6 overflow-auto">
            {/* Welcome Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold">Welcome back!</h1>
                <p className="text-muted-foreground">Continue your learning journey</p>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search courses..." 
                  className="pl-10 w-64 bg-card border-border/50 rounded-xl"
                />
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Courses Enrolled", value: "12", icon: BookOpen, color: "text-blue-500" },
                { label: "Hours Learned", value: "48", icon: Clock, color: "text-green-500" },
                { label: "Certificates", value: "5", icon: Award, color: "text-amber-500" },
                { label: "Day Streak", value: "7", icon: Flame, color: "text-orange-500" },
              ].map((stat) => (
                <Card key={stat.label} className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Continue Learning */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Continue Learning</h2>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Biblical Foundations", progress: 65, lessons: "12/20", image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&h=200&fit=crop" },
                  { title: "Faith & Leadership", progress: 40, lessons: "8/20", image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=200&fit=crop" },
                  { title: "Family Life Skills", progress: 85, lessons: "17/20", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=200&fit=crop" },
                ].map((course) => (
                  <Card key={course.title} className="overflow-hidden cursor-pointer group">
                    <div className="relative h-32">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                      <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="h-5 w-5 text-primary-foreground" />
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-2">{course.title}</h3>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                        <span>{course.lessons} lessons</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recommended & Schedule */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recommended Courses */}
              <Card className="lg:col-span-2 p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Recommended For You</h2>
                  <Button variant="ghost" size="sm">See All</Button>
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Prayer & Meditation", instructor: "Pastor John", rating: 4.9, students: 1240, duration: "6 hours" },
                    { title: "Christian Finance", instructor: "Sarah Davis", rating: 4.8, students: 890, duration: "8 hours" },
                    { title: "Marriage Enrichment", instructor: "The Smiths", rating: 4.7, students: 2100, duration: "10 hours" },
                  ].map((course) => (
                    <div key={course.title} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                        <BookMarked className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{course.title}</h3>
                        <p className="text-sm text-muted-foreground">{course.instructor}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1 text-xs">
                            <Star className="h-3 w-3 text-amber-500 fill-amber-500" /> {course.rating}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Users className="h-3 w-3" /> {course.students}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" /> {course.duration}
                          </span>
                        </div>
                      </div>
                      <Button size="sm">Enroll</Button>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Upcoming Schedule */}
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Upcoming</h2>
                  <Button variant="ghost" size="sm">View Calendar</Button>
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Live Bible Study", time: "Today, 3:00 PM", type: "Live" },
                    { title: "Quiz: Chapter 5", time: "Tomorrow, 10:00 AM", type: "Quiz" },
                    { title: "Group Discussion", time: "Fri, 2:00 PM", type: "Group" },
                  ].map((event) => (
                    <div key={event.title} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                      <div className={`p-2 rounded-lg ${
                        event.type === "Live" ? "bg-red-500/20 text-red-500" :
                        event.type === "Quiz" ? "bg-amber-500/20 text-amber-500" :
                        "bg-blue-500/20 text-blue-500"
                      }`}>
                        {event.type === "Live" ? <Video className="h-4 w-4" /> :
                         event.type === "Quiz" ? <FileText className="h-4 w-4" /> :
                         <Users className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{event.title}</p>
                        <p className="text-xs text-muted-foreground">{event.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </main>

          {/* Right Sidebar - Leaderboard */}
          <aside className="w-72 border-l bg-card/50 p-4 hidden xl:block">
            <h2 className="font-semibold mb-4">Leaderboard</h2>
            <div className="space-y-3">
              {[
                { name: "Michael J.", points: 2450, rank: 1 },
                { name: "Sarah K.", points: 2380, rank: 2 },
                { name: "David L.", points: 2210, rank: 3 },
                { name: "Grace M.", points: 2100, rank: 4 },
                { name: "You", points: 1950, rank: 5, isUser: true },
              ].map((student) => (
                <div key={student.name} className={`flex items-center gap-3 p-3 rounded-lg ${student.isUser ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    student.rank === 1 ? "bg-amber-500 text-white" :
                    student.rank === 2 ? "bg-gray-400 text-white" :
                    student.rank === 3 ? "bg-amber-700 text-white" :
                    "bg-muted text-muted-foreground"
                  }`}>{student.rank}</span>
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">{student.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.points} XP</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievement Preview */}
            <div className="mt-6">
              <h2 className="font-semibold mb-4">Recent Achievements</h2>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: "🏆", label: "First Course" },
                  { icon: "🔥", label: "7 Day Streak" },
                  { icon: "⭐", label: "Top Student" },
                ].map((badge) => (
                  <div key={badge.label} className="flex flex-col items-center p-2 rounded-lg bg-muted/50">
                    <span className="text-2xl mb-1">{badge.icon}</span>
                    <span className="text-[10px] text-center text-muted-foreground">{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </PageLayout>
    );
  }

  // Logged-out bento grid landing page
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden mb-8 h-[320px]">
          <img 
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=400&fit=crop" 
            alt="Learning"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
            <Badge className="w-fit mb-4 bg-primary/20 text-primary border-primary/30">
              <GraduationCap className="w-3 h-3 mr-1" /> Lifelong Learning
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Learn & Grow</h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-6">
              Personalized educational support for K-12 students, adults, and seniors.
              Faith-centered learning for every stage of life.
            </p>
            <div className="flex gap-3">
              <Button size="lg" onClick={() => navigate("/auth")}>
                <BookOpen className="w-4 h-4 mr-2" /> Start Learning
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/instructors")}>
                <Users className="w-4 h-4 mr-2" /> Find Instructors
              </Button>
            </div>
          </div>
        </div>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* K-12 Learning - Large Featured */}
          <Card className="lg:col-span-2 lg:row-span-2 group cursor-pointer overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=500&fit=crop" 
              alt="K-12 Learning"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="relative h-full min-h-[400px] p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                  <BookOpen className="h-6 w-6 text-blue-400" />
                </div>
                <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">Popular</Badge>
              </div>
              <h2 className="text-2xl font-bold mb-2">K-12 Learning Support</h2>
              <p className="text-muted-foreground mb-4">
                Homework help, school tutoring, and fun learning games for young students.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline"><BookOpen className="w-3 h-3 mr-1" /> 500+ Courses</Badge>
                <Badge variant="outline"><Users className="w-3 h-3 mr-1" /> Expert Tutors</Badge>
                <Badge variant="outline"><Play className="w-3 h-3 mr-1" /> Interactive</Badge>
              </div>
            </div>
          </Card>

          {/* Adult Learning */}
          <Card className="group cursor-pointer overflow-hidden relative min-h-[200px]">
            <img 
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop" 
              alt="Adult Learning"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-purple-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <GraduationCap className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold">Adult Education</h3>
              <p className="text-sm text-muted-foreground">Career development</p>
            </div>
          </Card>

          {/* Senior Programs */}
          <Card className="group cursor-pointer overflow-hidden relative min-h-[200px]">
            <img 
              src="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=400&h=300&fit=crop" 
              alt="Elderly Programs"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-rose-500/20 text-rose-400 border-rose-500/30">Supportive</Badge>
              <div className="p-2 bg-rose-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Heart className="h-5 w-5 text-rose-400" />
              </div>
              <h3 className="text-lg font-bold">Senior Programs</h3>
              <p className="text-sm text-muted-foreground">Tech & wellness</p>
            </div>
          </Card>

          {/* Live Classes */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/live-streams")}
          >
            <img 
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop" 
              alt="Live Classes"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <div className="p-2 bg-red-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Video className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="text-lg font-bold">Live Classes</h3>
              <p className="text-sm text-muted-foreground">Real-time learning</p>
            </div>
          </Card>

          {/* Instructors */}
          <Card 
            className="group cursor-pointer overflow-hidden relative min-h-[200px]"
            onClick={() => navigate("/instructors")}
          >
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop" 
              alt="Instructors"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <Badge className="w-fit mb-2 bg-green-500/20 text-green-400 border-green-500/30">Experts</Badge>
              <div className="p-2 bg-green-500/20 rounded-lg backdrop-blur-sm w-fit mb-2">
                <Users className="h-5 w-5 text-green-400" />
              </div>
              <h3 className="text-lg font-bold">Find Instructors</h3>
              <p className="text-sm text-muted-foreground">Expert guidance</p>
            </div>
          </Card>
        </div>

        {/* Popular Courses & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          {/* Popular Courses */}
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h3 className="font-bold">Popular Courses</h3>
              </div>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              {[
                { title: "Biblical Foundations", students: 2450, rating: 4.9 },
                { title: "Faith & Leadership", students: 1890, rating: 4.8 },
                { title: "Christian Finance", students: 1560, rating: 4.7 },
                { title: "Marriage Enrichment", students: 2100, rating: 4.9 },
              ].map((course, index) => (
                <div
                  key={course.title}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-muted-foreground w-4">{index + 1}</span>
                    <div>
                      <span className="font-medium">{course.title}</span>
                      <p className="text-xs text-muted-foreground">{course.students} students enrolled</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Platform Stats */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Award className="h-5 w-5 text-primary" />
              <h3 className="font-bold">Platform Stats</h3>
            </div>
            <div className="space-y-4">
              {[
                { label: "Active Learners", value: "25,000+" },
                { label: "Courses Available", value: "500+" },
                { label: "Expert Instructors", value: "150+" },
                { label: "Certificates Issued", value: "10,000+" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                  <span className="font-bold">{stat.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* CTA Section */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">Start Your Learning Journey</h3>
              <p className="text-muted-foreground">
                No matter your age, learning never stops. Join our faith-centered community 
                and grow spiritually, professionally, and personally.
              </p>
            </div>
            <Button onClick={() => navigate("/auth")}>
              <GraduationCap className="w-4 h-4 mr-2" /> Get Started
            </Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Learn;
