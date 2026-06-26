import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

interface EngagementChartProps {
  timeRange: "7d" | "30d" | "90d" | "1y";
}

export const EngagementChart = ({ timeRange }: EngagementChartProps) => {
  const { data: chartData, isLoading } = useQuery({
    queryKey: ["engagement-chart", timeRange],
    queryFn: async () => {
      const daysAgo = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : timeRange === "90d" ? 90 : 365;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - daysAgo);

      const { data: views } = await supabase
        .from("video_views")
        .select("created_at")
        .gte("created_at", startDate.toISOString());

      const { data: posts } = await supabase
        .from("social_posts")
        .select("created_at, like_count, comment_count")
        .gte("created_at", startDate.toISOString());

      // Group by day
      const dayMap: Record<string, { views: number; likes: number; comments: number }> = {};
      
      views?.forEach((view) => {
        const day = new Date(view.created_at).toLocaleDateString();
        if (!dayMap[day]) dayMap[day] = { views: 0, likes: 0, comments: 0 };
        dayMap[day].views++;
      });

      posts?.forEach((post) => {
        const day = new Date(post.created_at).toLocaleDateString();
        if (!dayMap[day]) dayMap[day] = { views: 0, likes: 0, comments: 0 };
        dayMap[day].likes += post.like_count || 0;
        dayMap[day].comments += post.comment_count || 0;
      });

      return Object.entries(dayMap)
        .map(([date, data]) => ({ date, ...data }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(-30);
    },
  });

  const chartConfig = {
    views: {
      label: "Views",
      color: "hsl(var(--primary))",
    },
    likes: {
      label: "Likes",
      color: "hsl(var(--chart-2))",
    },
    comments: {
      label: "Comments",
      color: "hsl(var(--chart-3))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Engagement Over Time</CardTitle>
        <CardDescription>Views, likes, and comments trends</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading || !chartData ? (
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">Loading...</div>
        ) : (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="views" stackId="1" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
              <Area type="monotone" dataKey="likes" stackId="1" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.6} />
              <Area type="monotone" dataKey="comments" stackId="1" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3))" fillOpacity={0.6} />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};
