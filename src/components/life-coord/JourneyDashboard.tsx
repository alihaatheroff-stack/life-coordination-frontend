import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Pie, PieChart, Cell, Line, LineChart, Area, AreaChart, CartesianGrid, XAxis, YAxis, Bar, BarChart, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";
import { Flame, Heart, Users, TrendingUp, Activity, Home, UserCircle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TOTAL_JOURNEY_STEPS = 17;

// Vibrant colorful palette for pie charts
const PIE_COLORS = [
  "#FF6B6B", // Coral Red
  "#4ECDC4", // Turquoise
  "#45B7D1", // Sky Blue
  "#FFA07A", // Light Salmon
  "#98D8C8", // Mint Green
  "#F7DC6F", // Yellow
  "#BB8FCE", // Lavender
  "#85C1E2", // Light Blue
  "#F1948A", // Pink
  "#52BE80", // Green
  "#F8B739", // Orange
  "#AF7AC5", // Purple
];

// Generate colorful gradient colors for 3D effect
const generateGradientColors = (baseColor: string) => {
  return {
    light: baseColor,
    dark: baseColor + "CC", // Add opacity for depth
  };
};

// WLB Category A-Z Topics from JourneySidebar
const WLB_CATEGORY_TOPICS: { [key: string]: { value: string; label: string }[] } = {
  acquaintances: [
    { value: "boundaries", label: "Boundaries" },
    { value: "evangelism", label: "Evangelism" },
    { value: "networking", label: "Networking" },
    { value: "trust", label: "Trust" },
  ],
  spirit: [
    { value: "faith", label: "Faith" },
    { value: "prayer", label: "Prayer" },
    { value: "worship", label: "Worship" },
    { value: "scripture-engagement", label: "Scripture Engagement" },
    { value: "spiritual-disciplines", label: "Spiritual Disciplines" },
    { value: "evangelism", label: "Evangelism" },
    { value: "discipleship", label: "Discipleship" },
  ],
  soul: [
    { value: "identity", label: "Identity" },
    { value: "emotional-health", label: "Emotional Health" },
    { value: "trauma", label: "Trauma" },
    { value: "anxiety", label: "Anxiety" },
    { value: "depression", label: "Depression" },
    { value: "inner-healing", label: "Inner Healing" },
    { value: "self-worth", label: "Self-Worth" },
  ],
  family: [
    { value: "adoption", label: "Adoption" },
    { value: "brother", label: "Brother" },
    { value: "counseling", label: "Counseling" },
    { value: "death", label: "Death" },
    { value: "events", label: "Events" },
    { value: "father", label: "Father" },
    { value: "gatherings", label: "Gatherings" },
    { value: "holidays", label: "Holidays" },
    { value: "mother", label: "Mother" },
    { value: "orphanage", label: "Orphanage" },
    { value: "quality-time", label: "Quality Time" },
    { value: "reconcile", label: "Reconcile" },
    { value: "sister", label: "Sister" },
    { value: "values", label: "Values" },
  ],
  relatives: [
    { value: "aunts-uncles", label: "Aunts & Uncles" },
    { value: "cousins", label: "Cousins" },
    { value: "grandparents", label: "Grandparents" },
    { value: "in-laws", label: "In-Laws" },
    { value: "reconciliation", label: "Reconciliation" },
  ],
};

// Generate Spirit pie data based on user's spirit assessment or default distribution
function generateSpiritPieData(spiritAssessment?: string) {
  if (spiritAssessment) {
    const rating = parseInt(spiritAssessment);
    if (!isNaN(rating) && rating >= 1 && rating <= 10) {
      // User's rating determines which band they're in
      let band = "";
      if (rating >= 9) band = "9–10 Thriving";
      else if (rating >= 7) band = "7–8 Growing";
      else if (rating >= 5) band = "5–6 Stable";
      else if (rating >= 3) band = "3–4 Challenged";
      else band = "1–2 Critical";
      
      // Create distribution with user's band highlighted
      return [
        { name: "9–10 Thriving", value: band === "9–10 Thriving" ? 40 : 20 },
        { name: "7–8 Growing", value: band === "7–8 Growing" ? 40 : 25 },
        { name: "5–6 Stable", value: band === "5–6 Stable" ? 40 : 22 },
        { name: "3–4 Challenged", value: band === "3–4 Challenged" ? 40 : 13 },
        { name: "1–2 Critical", value: band === "1–2 Critical" ? 40 : 10 },
      ];
    }
  }
  // Default distribution
  return [
    { name: "9–10 Thriving", value: 22 },
    { name: "7–8 Growing", value: 28 },
    { name: "5–6 Stable", value: 24 },
    { name: "3–4 Challenged", value: 14 },
    { name: "1–2 Critical", value: 12 },
  ];
}

// Generate Soul pie data based on user's soul assessment
function generateSoulPieData(soulAssessment?: string) {
  if (soulAssessment) {
    const rating = parseInt(soulAssessment);
    if (!isNaN(rating) && rating >= 1 && rating <= 10) {
      let band = "";
      if (rating >= 9) band = "9–10 Thriving";
      else if (rating >= 7) band = "7–8 Growing";
      else if (rating >= 5) band = "5–6 Stable";
      else if (rating >= 3) band = "3–4 Challenged";
      else band = "1–2 Critical";
      
      return [
        { name: "9–10 Thriving", value: band === "9–10 Thriving" ? 40 : 16 },
        { name: "7–8 Growing", value: band === "7–8 Growing" ? 40 : 24 },
        { name: "5–6 Stable", value: band === "5–6 Stable" ? 40 : 28 },
        { name: "3–4 Challenged", value: band === "3–4 Challenged" ? 40 : 14 },
        { name: "1–2 Critical", value: band === "1–2 Critical" ? 40 : 8 },
      ];
    }
  }
  return [
    { name: "9–10 Thriving", value: 18 },
    { name: "7–8 Growing", value: 26 },
    { name: "5–6 Stable", value: 30 },
    { name: "3–4 Challenged", value: 16 },
    { name: "1–2 Critical", value: 10 },
  ];
}

// Generate ACQUAINTANCES pie data based on selected sub-topic
function generateAcquaintancesPieData(selectedTopic?: string, wlbCategory?: string) {
  if (wlbCategory !== "acquaintances") {
    // If not acquaintances category, show default distribution
    return [
      { name: "Boundaries", value: 25 },
      { name: "Evangelism", value: 25 },
      { name: "Networking", value: 25 },
      { name: "Trust", value: 25 },
    ];
  }
  
  const topics = WLB_CATEGORY_TOPICS.acquaintances;
  // If user selected a specific topic, highlight it
  if (selectedTopic) {
    return topics.map((topic) => ({
      name: topic.label,
      value: topic.value === selectedTopic ? 50 : 16.67,
    }));
  }
  
  // Default equal distribution
  return topics.map((topic) => ({
    name: topic.label,
    value: 25,
  }));
}

// Generate Family pie data based on selected sub-topic
function generateFamilyPieData(selectedTopic?: string, wlbCategory?: string) {
  if (wlbCategory !== "family") {
    const topics = WLB_CATEGORY_TOPICS.family.slice(0, 5); // Show top 5 for default
    return topics.map((topic) => ({
      name: topic.label,
      value: 20,
    }));
  }
  
  const topics = WLB_CATEGORY_TOPICS.family;
  // If user selected a specific topic, highlight it
  if (selectedTopic) {
    return topics.map((topic) => ({
      name: topic.label,
      value: topic.value === selectedTopic ? 40 : 4.6,
    }));
  }
  
  // Default distribution - show top 8 most common
  const topTopics = topics.slice(0, 8);
  return topTopics.map((topic) => ({
    name: topic.label,
    value: 12.5,
  }));
}

// Generate Relatives pie data based on selected sub-topic
function generateRelativesPieData(selectedTopic?: string, wlbCategory?: string) {
  if (wlbCategory !== "relatives") {
    const topics = WLB_CATEGORY_TOPICS.relatives;
    return topics.map((topic) => ({
      name: topic.label,
      value: 20,
    }));
  }
  
  const topics = WLB_CATEGORY_TOPICS.relatives;
  // If user selected a specific topic, highlight it
  if (selectedTopic) {
    return topics.map((topic) => ({
      name: topic.label,
      value: topic.value === selectedTopic ? 50 : 12.5,
    }));
  }
  
  // Default equal distribution
  return topics.map((topic) => ({
    name: topic.label,
    value: 20,
  }));
}

type TimeRange = "24h" | "1w" | "1m" | "1y";

function generateLineData(range: TimeRange): { date: string; value: number }[] {
  const now = new Date();
  const data: { date: string; value: number }[] = [];
  let base = 50;
  const points = range === "24h" ? 24 : range === "1w" ? 7 : range === "1m" ? 30 : 12;

  for (let i = points - 1; i >= 0; i--) {
    const d = new Date(now);
    if (range === "24h") {
      d.setHours(d.getHours() - i);
      data.push({
        date: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        value: Math.round(base + Math.sin(i * 0.4) * 15 + Math.random() * 8),
      });
    } else if (range === "1w") {
      d.setDate(d.getDate() - i);
      data.push({
        date: d.toLocaleDateString([], { weekday: "short" }),
        value: Math.round(base + Math.sin(i * 0.8) * 12 + Math.random() * 10),
      });
    } else if (range === "1m") {
      d.setDate(d.getDate() - i);
      data.push({
        date: d.toLocaleDateString([], { month: "short", day: "numeric" }),
        value: Math.round(base + Math.sin(i * 0.2) * 10 + Math.random() * 12),
      });
    } else {
      d.setMonth(d.getMonth() - i);
      data.push({
        date: d.toLocaleDateString([], { month: "short", year: "2-digit" }),
        value: Math.round(base + Math.sin(i * 0.5) * 14 + Math.random() * 6),
      });
    }
  }
  return data;
}

// Generate daily bar chart data based on completed steps activity
function generateDailyData(completedSteps: number[]) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday
  
  return days.map((day, index) => {
    // Simulate activity based on when steps were completed
    // More recent completions = higher activity
    const daysAgo = (dayOfWeek - index + 7) % 7;
    const baseValue = completedSteps.length * 5;
    const variation = Math.sin(daysAgo * 0.5) * 15;
    return {
      day,
      value: Math.max(10, Math.round(baseValue + variation + Math.random() * 10)),
    };
  });
}

// Generate radar chart data for Spirit/Soul/Body balance
function generateRadarData(selections: { [key: string]: string }) {
  const spiritValue = selections["26"] ? parseInt(selections["26"]) * 10 : 50;
  const soulValue = selections["27"] ? parseInt(selections["27"]) * 10 : 50;
  const bodyValue = selections["28"] ? parseInt(selections["28"]) * 10 : 50;
  
  return [
    { subject: "Spirit", value: spiritValue, fullMark: 100 },
    { subject: "Soul", value: soulValue, fullMark: 100 },
    { subject: "Body", value: bodyValue, fullMark: 100 },
  ];
}

// Circular Progress Component
function CircularProgressCard({ 
  title, 
  percentage, 
  value, 
  color = "hsl(var(--chart-1))" 
}: { 
  title: string; 
  percentage: number; 
  value: number | string;
  color?: string;
}) {
  const size = 100;
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold">{percentage}%</span>
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{value}</div>
        </div>
      </CardContent>
    </Card>
  );
}

interface JourneyDashboardProps {
  selections: { [key: string]: string };
  completedSteps: number[];
}

export default function JourneyDashboard({ selections, completedSteps }: JourneyDashboardProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>("1m");
  const completed = completedSteps.length;
  const progressPct = Math.round((completed / TOTAL_JOURNEY_STEPS) * 100);

  // Generate data based on actual selections
  const spiritPieData = useMemo(() => generateSpiritPieData(selections["26"]), [selections]);
  const soulPieData = useMemo(() => generateSoulPieData(selections["27"]), [selections]);
  const acquaintancesPieData = useMemo(
    () => generateAcquaintancesPieData(selections["3"], selections["2"]),
    [selections]
  );
  const familyPieData = useMemo(
    () => generateFamilyPieData(selections["3"], selections["2"]),
    [selections]
  );
  const relativesPieData = useMemo(
    () => generateRelativesPieData(selections["3"], selections["2"]),
    [selections]
  );

  const lineData = useMemo(() => generateLineData(timeRange), [timeRange]);
  const dailyData = useMemo(() => generateDailyData(completedSteps), [completedSteps]);
  const radarData = useMemo(() => generateRadarData(selections), [selections]);

  // Calculate percentages for top cards
  const spiritPct = selections["26"] ? parseInt(selections["26"]) * 10 : 0;
  const soulPct = selections["27"] ? parseInt(selections["27"]) * 10 : 0;
  const acquaintancesPct = selections["2"] === "acquaintances" ? Math.min(100, (completedSteps.length / TOTAL_JOURNEY_STEPS) * 100) : 0;

  // Calculate activity metrics
  const totalActivity = completedSteps.length * 600; // Simulated based on steps
  const weeklyActivity = Math.round(totalActivity * 0.1);
  const activityGaugePct = Math.min(100, Math.round((completed / TOTAL_JOURNEY_STEPS) * 100));

  const spiritConfig = Object.fromEntries(
    spiritPieData.map((d, i) => [d.name, { label: d.name, color: PIE_COLORS[i % PIE_COLORS.length] }])
  );
  const soulConfig = Object.fromEntries(
    soulPieData.map((d, i) => [d.name, { label: d.name, color: PIE_COLORS[i % PIE_COLORS.length] }])
  );
  const acquaintancesConfig = Object.fromEntries(
    acquaintancesPieData.map((d, i) => [d.name, { label: d.name, color: PIE_COLORS[i % PIE_COLORS.length] }])
  );
  const familyConfig = Object.fromEntries(
    familyPieData.map((d, i) => [d.name, { label: d.name, color: PIE_COLORS[i % PIE_COLORS.length] }])
  );
  const relativesConfig = Object.fromEntries(
    relativesPieData.map((d, i) => [d.name, { label: d.name, color: PIE_COLORS[i % PIE_COLORS.length] }])
  );
  const lineConfig = { value: { label: "Activity", color: "hsl(var(--chart-1))" } };
  const dailyConfig = { value: { label: "Daily", color: "hsl(var(--chart-2))" } };
  const radarConfig = {
    value: { label: "Balance", color: "hsl(var(--chart-1))" },
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6 bg-background">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Dashboard</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {new Date().toLocaleDateString([], { month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>

        {/* Top Row - Pie Charts for Spirit, Soul, ACQUAINTANCES, Family, Relatives */}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Flame className="h-4 w-4 text-primary" />
                Spirit
              </CardTitle>
              <CardDescription>Spirit assessment distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={spiritConfig} className="h-[240px] w-full">
                <PieChart>
                  <defs>
                    {spiritPieData.map((_, i) => (
                      <linearGradient key={`spirit-gradient-${i}`} id={`spirit-gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={1} />
                        <stop offset="100%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={0.6} />
                      </linearGradient>
                    ))}
                  </defs>
                  <Pie
                    data={spiritPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    innerRadius={20}
                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    stroke="#fff"
                    strokeWidth={2}
                  >
                    {spiritPieData.map((_, i) => (
                      <Cell 
                        key={i} 
                        fill={`url(#spirit-gradient-${i})`}
                        style={{ filter: "drop-shadow(0px 4px 6px rgba(0,0,0,0.2))" }}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                Soul
              </CardTitle>
              <CardDescription>Soul assessment distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={soulConfig} className="h-[240px] w-full">
                <PieChart>
                  <defs>
                    {soulPieData.map((_, i) => (
                      <linearGradient key={`soul-gradient-${i}`} id={`soul-gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={1} />
                        <stop offset="100%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={0.6} />
                      </linearGradient>
                    ))}
                  </defs>
                  <Pie
                    data={soulPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    innerRadius={20}
                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    stroke="#fff"
                    strokeWidth={2}
                  >
                    {soulPieData.map((_, i) => (
                      <Cell 
                        key={i} 
                        fill={`url(#soul-gradient-${i})`}
                        style={{ filter: "drop-shadow(0px 4px 6px rgba(0,0,0,0.2))" }}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                ACQUAINTANCES
              </CardTitle>
              <CardDescription>
                {selections["2"] === "acquaintances" 
                  ? "Sub-topics distribution" 
                  : "Select Acquaintances category to see data"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selections["2"] === "acquaintances" ? (
                <ChartContainer config={acquaintancesConfig} className="h-[240px] w-full">
                  <PieChart>
                    <defs>
                      {acquaintancesPieData.map((_, i) => (
                        <linearGradient key={`acquaintances-gradient-${i}`} id={`acquaintances-gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={1} />
                          <stop offset="100%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={0.6} />
                        </linearGradient>
                      ))}
                    </defs>
                    <Pie
                      data={acquaintancesPieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      innerRadius={20}
                      label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                      stroke="#fff"
                      strokeWidth={2}
                    >
                      {acquaintancesPieData.map((_, i) => (
                        <Cell 
                          key={i} 
                          fill={`url(#acquaintances-gradient-${i})`}
                          style={{ filter: "drop-shadow(0px 4px 6px rgba(0,0,0,0.2))" }}
                        />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
              ) : (
                <div className="h-[240px] flex items-center justify-center text-muted-foreground text-sm">
                  Select "Acquaintances" as your WLB Category to see the chart
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Home className="h-4 w-4 text-primary" />
                Family
              </CardTitle>
              <CardDescription>
                {selections["2"] === "family" 
                  ? "Sub-topics distribution" 
                  : "Family topics distribution"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={familyConfig} className="h-[240px] w-full">
                <PieChart>
                  <defs>
                    {familyPieData.map((_, i) => (
                      <linearGradient key={`family-gradient-${i}`} id={`family-gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={1} />
                        <stop offset="100%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={0.6} />
                      </linearGradient>
                    ))}
                  </defs>
                  <Pie
                    data={familyPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    innerRadius={20}
                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    stroke="#fff"
                    strokeWidth={2}
                  >
                    {familyPieData.map((_, i) => (
                      <Cell 
                        key={i} 
                        fill={`url(#family-gradient-${i})`}
                        style={{ filter: "drop-shadow(0px 4px 6px rgba(0,0,0,0.2))" }}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <UserCircle className="h-4 w-4 text-primary" />
                Relatives
              </CardTitle>
              <CardDescription>
                {selections["2"] === "relatives" 
                  ? "Sub-topics distribution" 
                  : "Relatives topics distribution"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={relativesConfig} className="h-[240px] w-full">
                <PieChart>
                  <defs>
                    {relativesPieData.map((_, i) => (
                      <linearGradient key={`relatives-gradient-${i}`} id={`relatives-gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={1} />
                        <stop offset="100%" stopColor={PIE_COLORS[i % PIE_COLORS.length]} stopOpacity={0.6} />
                      </linearGradient>
                    ))}
                  </defs>
                  <Pie
                    data={relativesPieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    innerRadius={20}
                    label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    stroke="#fff"
                    strokeWidth={2}
                  >
                    {relativesPieData.map((_, i) => (
                      <Cell 
                        key={i} 
                        fill={`url(#relatives-gradient-${i})`}
                        style={{ filter: "drop-shadow(0px 4px 6px rgba(0,0,0,0.2))" }}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area - Line Chart + Right Column */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Large Line Chart - Takes 2 columns */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle className="text-base">Analysis</CardTitle>
                  <CardDescription>Activity over time</CardDescription>
                </div>
                <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as TimeRange)}>
                  <TabsList>
                    <TabsTrigger value="24h">24h</TabsTrigger>
                    <TabsTrigger value="1w">1w</TabsTrigger>
                    <TabsTrigger value="1m">1m</TabsTrigger>
                    <TabsTrigger value="1y">1y</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <ChartContainer config={lineConfig} className="h-[350px] w-full">
                <AreaChart data={lineData}>
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    fill="url(#areaGradient)"
                    dot={{ r: 4 }}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Daily Charts - Vertical Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Daily Charts</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={dailyConfig} className="h-[180px] w-full">
                  <BarChart data={dailyData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="day" width={50} tick={{ fontSize: 10 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {dailyData.map((_, i) => (
                        <Cell key={i} fill={i % 2 === 0 ? "hsl(var(--chart-2))" : "hsl(var(--chart-1))"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Type of Load - Radar Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Type of Load</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={radarConfig} className="h-[180px] w-full">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                    <PolarGrid strokeDasharray="3 3" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                    <Radar
                      name="Balance"
                      dataKey="value"
                      stroke="hsl(var(--chart-1))"
                      fill="hsl(var(--chart-1))"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </RadarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Activity Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[hsl(var(--chart-1))]"></div>
                    <span className="font-semibold">{totalActivity}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">This Week</span>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[hsl(var(--chart-2))]"></div>
                    <span className="font-semibold">{weeklyActivity}</span>
                  </div>
                </div>
                {/* Gauge */}
                <div className="flex flex-col items-center pt-2">
                  <div className="relative w-32 h-16">
                    <svg className="w-full h-full" viewBox="0 0 100 50">
                      <defs>
                        <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="hsl(var(--chart-2))" />
                          <stop offset="100%" stopColor="hsl(var(--chart-1))" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 10 40 A 40 40 0 0 1 90 40"
                        fill="none"
                        stroke="hsl(var(--muted))"
                        strokeWidth="6"
                      />
                      <path
                        d="M 10 40 A 40 40 0 0 1 90 40"
                        fill="none"
                        stroke="url(#gaugeGradient)"
                        strokeWidth="6"
                        strokeDasharray={`${(activityGaugePct / 100) * 125.66} 125.66`}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
                      <span className="text-xs text-muted-foreground">{activityGaugePct}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
