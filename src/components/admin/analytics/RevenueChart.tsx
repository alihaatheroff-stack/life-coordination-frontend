import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

interface RevenueChartProps {
  timeRange: "7d" | "30d" | "90d" | "1y";
}

export const RevenueChart = ({ timeRange }: RevenueChartProps) => {
  const { data: chartData, isLoading } = useQuery({
    queryKey: ["revenue-chart", timeRange],
    queryFn: async () => {
      const daysAgo = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : timeRange === "90d" ? 90 : 365;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - daysAgo);

      const { data: donations } = await supabase
        .from("donations")
        .select("amount, created_at")
        .gte("created_at", startDate.toISOString());

      const { data: pledges } = await supabase
        .from("pledges")
        .select("amount, created_at")
        .gte("created_at", startDate.toISOString())
        .eq("status", "active");

      // Group by day
      const dayMap: Record<string, { donations: number; pledges: number }> = {};
      
      donations?.forEach((donation) => {
        const day = new Date(donation.created_at).toLocaleDateString();
        if (!dayMap[day]) dayMap[day] = { donations: 0, pledges: 0 };
        dayMap[day].donations += Number(donation.amount) || 0;
      });

      pledges?.forEach((pledge) => {
        const day = new Date(pledge.created_at).toLocaleDateString();
        if (!dayMap[day]) dayMap[day] = { donations: 0, pledges: 0 };
        dayMap[day].pledges += Number(pledge.amount) || 0;
      });

      return Object.entries(dayMap)
        .map(([date, data]) => ({ date, ...data }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(-30);
    },
  });

  const chartConfig = {
    donations: {
      label: "Donations",
      color: "hsl(var(--chart-5))",
    },
    pledges: {
      label: "Pledges",
      color: "hsl(var(--chart-1))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Tracking</CardTitle>
        <CardDescription>Donations and pledge commitments over time</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading || !chartData ? (
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">Loading...</div>
        ) : chartData.length === 0 ? (
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">No revenue data available</div>
        ) : (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="donations" stackId="1" stroke="hsl(var(--chart-5))" fill="hsl(var(--chart-5))" fillOpacity={0.6} />
              <Area type="monotone" dataKey="pledges" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.6} />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
};
