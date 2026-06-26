import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CheckCircle, AlertCircle, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  className?: string;
}

const StatCard = ({ title, value, icon, trend, className }: StatCardProps) => (
  <Card className={className}>
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        {title}
      </CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      {trend && (
        <p className="text-xs text-muted-foreground mt-1">
          <TrendingUp className="inline h-3 w-3 mr-1" />
          {trend}
        </p>
      )}
    </CardContent>
  </Card>
);

interface AdminStatsProps {
  stats: {
    totalUsers: number;
    activeUsers: number;
    pendingVerifications: number;
    flaggedContent: number;
  };
}

export const AdminStats = ({ stats }: AdminStatsProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Users"
        value={stats.totalUsers}
        icon={<Users className="h-4 w-4 text-muted-foreground" />}
        trend="+12% from last month"
        className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800"
      />
      <StatCard
        title="Active Users (30d)"
        value={stats.activeUsers}
        icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />}
        trend="+8% from last month"
        className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800"
      />
      <StatCard
        title="Pending Verifications"
        value={stats.pendingVerifications}
        icon={<AlertCircle className="h-4 w-4 text-muted-foreground" />}
        className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 border-orange-200 dark:border-orange-800"
      />
      <StatCard
        title="Flagged Content"
        value={stats.flaggedContent}
        icon={<AlertCircle className="h-4 w-4 text-muted-foreground" />}
        className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800"
      />
    </div>
  );
};
