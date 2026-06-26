import { AdminLayout } from "./AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Eye, Heart, MessageSquare, Video } from "lucide-react";
import { useState } from "react";
import { AdminStats } from "@/components/admin/AdminStats";
import { CountUp } from "@/components/ui/countup";
import { EngagementChart } from "@/components/admin/analytics/EngagementChart";
import { UserGrowthChart } from "@/components/admin/analytics/UserGrowthChart";
import { ContentChart } from "@/components/admin/analytics/ContentChart";
import { RevenueChart } from "@/components/admin/analytics/RevenueChart";
import { useAdminAnalytics, type TimeRange } from "@/hooks/admin/useAdminAnalytics";

const Analytics = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>("30d");
  const { data: analytics, isLoading } = useAdminAnalytics(timeRange);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Analytics & Reports</h1>
            <p className="text-muted-foreground">Platform analytics and insights</p>
          </div>
          <Select value={timeRange} onValueChange={(value) => setTimeRange(value as TimeRange)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <AdminStats stats={{ totalUsers: 0, activeUsers: 0, pendingVerifications: 0, flaggedContent: 0 }} />
        ) : (
          <AdminStats
            stats={{
              totalUsers: analytics?.totalUsers || 0,
              activeUsers: analytics?.activeUsers || 0,
              pendingVerifications: 0,
              flaggedContent: 0,
            }}
          />
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isLoading ? "..." : <CountUp end={analytics?.totalViews || 0} />}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Likes</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isLoading ? "..." : <CountUp end={analytics?.totalLikes || 0} />}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Comments</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isLoading ? "..." : <CountUp end={analytics?.totalComments || 0} />}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Videos</CardTitle>
              <Video className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {isLoading ? "..." : <CountUp end={analytics?.totalVideos || 0} />}
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="engagement" className="space-y-4">
          <TabsList>
            <TabsTrigger value="engagement">Engagement</TabsTrigger>
            <TabsTrigger value="users">User Growth</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
          </TabsList>

          <TabsContent value="engagement" className="space-y-4">
            <EngagementChart timeRange={timeRange} />
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <UserGrowthChart timeRange={timeRange} data={analytics?.userGrowth || []} />
          </TabsContent>

          <TabsContent value="content" className="space-y-4">
            <ContentChart timeRange={timeRange} />
          </TabsContent>

          <TabsContent value="revenue" className="space-y-4">
            <RevenueChart timeRange={timeRange} />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default Analytics;
