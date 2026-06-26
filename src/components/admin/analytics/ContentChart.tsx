import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

interface ContentChartProps {
  timeRange: "7d" | "30d" | "90d" | "1y";
}

export const ContentChart = ({ timeRange }: ContentChartProps) => {
  const { data: chartData, isLoading } = useQuery({
    queryKey: ["content-chart", timeRange],
    queryFn: async () => {
      const [
        { count: posts },
        { count: videos },
        { count: articles },
        { count: events },
      ] = await Promise.all([
        supabase.from("social_posts").select("*", { count: "exact", head: true }),
        supabase.from("videos").select("*", { count: "exact", head: true }),
        supabase.from("articles").select("*", { count: "exact", head: true }),
        supabase.from("events").select("*", { count: "exact", head: true }),
      ]);

      return [
        { category: "Posts", count: posts || 0 },
        { category: "Videos", count: videos || 0 },
        { category: "Articles", count: articles || 0 },
        { category: "Events", count: events || 0 },
      ];
    },
  });

  const chartConfig = {
    count: {
      label: "Count",
      color: "hsl(var(--chart-4))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Content Distribution</CardTitle>
        <CardDescription>Total content by type</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading || !chartData ? (
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">Loading...</div>
        ) : (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="hsl(var(--chart-4))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};
