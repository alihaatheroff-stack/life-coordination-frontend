import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Sparkles, TrendingUp, Info, Lightbulb } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface JourneyResponses {
  doctrinal_maturity?: string;
  spirit_assessment?: string;
  soul_assessment?: string;
  body_assessment?: string;
  wlb_category?: string;
  current_state?: string;
  perspective?: string;
  az_topic?: string;
  sub_category?: string;
}

interface SpiritualSnapshotProps {
  journeyComplete: boolean;
  responses: JourneyResponses | null;
}

const SpiritualSnapshot = ({ journeyComplete, responses }: SpiritualSnapshotProps) => {
  const navigate = useNavigate();
  const [animatedMaturity, setAnimatedMaturity] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Parse numeric values from responses
  const maturity = responses?.doctrinal_maturity ? parseInt(responses.doctrinal_maturity) : 0;
  const maturityPercent = Math.min(100, Math.max(0, maturity * 10));

  // Current state from journey
  const currentState = responses?.current_state || "";

  // Animate the gauge on mount
  useEffect(() => {
    if (journeyComplete) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        let current = 0;
        const interval = setInterval(() => {
          current += 1;
          if (current >= maturityPercent) {
            setAnimatedMaturity(maturityPercent);
            clearInterval(interval);
          } else {
            setAnimatedMaturity(current);
          }
        }, 20);
        return () => clearInterval(interval);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [journeyComplete, maturityPercent]);

  // Parse spirit/soul/body assessments
  const parseAssessment = (value: string | undefined): number => {
    if (!value) return 50;
    const num = parseInt(value);
    if (!isNaN(num)) return Math.min(100, Math.max(0, num * 10));
    const textMap: Record<string, number> = {
      'thriving': 90, 'strong': 80, 'growing': 70, 'stable': 60,
      'neutral': 50, 'struggling': 40, 'challenged': 30, 'weak': 20, 'critical': 10,
    };
    return textMap[value.toLowerCase()] ?? 50;
  };

  const spiritValue = parseAssessment(responses?.spirit_assessment);
  const soulValue = parseAssessment(responses?.soul_assessment);
  const bodyValue = parseAssessment(responses?.body_assessment);

  // Radar chart data
  const radarData = [
    { subject: 'Spirit', value: spiritValue, fullMark: 100 },
    { subject: 'Soul', value: soulValue, fullMark: 100 },
    { subject: 'Body', value: bodyValue, fullMark: 100 },
  ];

  // Find lowest area for coordination analysis
  const lowestArea = radarData.reduce((prev, curr) => prev.value < curr.value ? prev : curr);
  
  // Dynamic coordination analysis text
  const getCoordinationAnalysis = () => {
    const analyses: Record<string, { observation: string; recommendation: string }> = {
      Spirit: {
        observation: "Your soul and body foundations show strength, but your spiritual connection may benefit from intentional nurturing.",
        recommendation: "Consider dedicating time to prayer, meditation, or scripture study to deepen your spiritual foundation."
      },
      Soul: {
        observation: "Your spirit and body are well-balanced, yet your emotional and mental wellness could use focused attention.",
        recommendation: "Practices like journaling, counseling, or meaningful community connections can strengthen your soul health."
      },
      Body: {
        observation: "Your spiritual foundation is strong, but focusing on physical discipline will help stabilize your overall balance.",
        recommendation: "Regular exercise, proper rest, and nutritional awareness can enhance your body's capacity to support your journey."
      }
    };
    return analyses[lowestArea.subject] || analyses.Spirit;
  };

  const analysis = getCoordinationAnalysis();

  // Placeholder for incomplete journey
  if (!journeyComplete) {
    return (
      <Card className="bg-[hsl(250_30%_98%)] border-slate-200/60 shadow-lg">
        <CardContent className="pt-8 pb-8">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Unlock Your Spiritual Snapshot
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md text-sm">
                Complete the 16-step journey to reveal personalized insights about your spiritual health and life balance.
              </p>
              <Button 
                onClick={() => navigate("/system")} 
                className="gap-2"
                size="lg"
              >
                <TrendingUp className="w-4 h-4" />
                Begin Your Journey
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Calculate stroke dasharray for animated gauge
  const circumference = 2 * Math.PI * 42;
  const strokeDasharray = `${(animatedMaturity / 100) * circumference} ${circumference}`;

  return (
    <TooltipProvider>
      <Card className={`bg-[hsl(250_30%_98%)] border-slate-200/60 shadow-lg transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="flex items-center gap-3 text-lg font-semibold text-slate-800">
            <div className="p-2 rounded-lg bg-primary/10">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            Spiritual Snapshot
          </CardTitle>
        </CardHeader>
        
        <CardContent className="pt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Doctrinal Maturity Gauge */}
            <div className="flex flex-col items-center">
              <div className="relative w-36 h-36">
                {/* SVG Gauge - cleaner design */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient id="maturityGradientClean" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(230, 60%, 50%)" />
                      <stop offset="100%" stopColor="hsl(200, 70%, 50%)" />
                    </linearGradient>
                  </defs>
                  
                  {/* Background track */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="hsl(230, 20%, 92%)"
                    strokeWidth="8"
                  />
                  
                  {/* Animated gradient stroke */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="url(#maturityGradientClean)"
                    strokeWidth="8"
                    strokeDasharray={strokeDasharray}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                
                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-slate-800">
                    {maturity}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">/10</span>
                </div>
              </div>
              
              <div className="mt-4 text-center flex items-center gap-1.5">
                <p className="text-sm font-medium text-slate-700">Doctrinal Maturity</p>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-xs">
                    <p className="text-xs">Based on Step 1 of your Journey, this score reflects your self-assessed understanding of faith principles.</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>

            {/* Radar Chart - Triangle of Balance */}
            <div className="flex flex-col items-center">
              <div className="w-full h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid 
                      stroke="hsl(230, 20%, 85%)" 
                      strokeWidth={1}
                      gridType="polygon"
                    />
                    <PolarAngleAxis 
                      dataKey="subject" 
                      tick={{ 
                        fill: 'hsl(230, 30%, 40%)', 
                        fontSize: 11,
                        fontWeight: 500
                      }}
                      tickLine={false}
                    />
                    <Radar
                      name="Balance"
                      dataKey="value"
                      stroke="hsl(230, 60%, 50%)"
                      strokeWidth={1.5}
                      fill="hsl(230, 60%, 50%)"
                      fillOpacity={0.15}
                      dot={{
                        r: 3,
                        fill: 'hsl(230, 60%, 50%)',
                        stroke: 'white',
                        strokeWidth: 1.5
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-2 text-center">
                <p className="text-sm font-medium text-slate-700">Triangle of Balance</p>
                <p className="text-xs text-slate-500">Spirit • Soul • Body</p>
              </div>
            </div>

            {/* Coordination Analysis */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <h4 className="text-sm font-semibold text-slate-700">Coordination Analysis</h4>
              </div>
              
              <div className="bg-white/60 rounded-lg p-4 border border-slate-100 flex-1">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Observation</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{analysis.observation}</p>
                  </div>
                  
                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Recommendation</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{analysis.recommendation}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-100 w-fit">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="text-xs text-amber-700 font-medium">
                  Focus: {lowestArea.subject}
                </span>
              </div>
            </div>
          </div>

          {/* Current State footer */}
          {currentState && (
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
              <span className="text-xs text-slate-500">Current State:</span>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                currentState === 'thriving' 
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                currentState === 'persevering' 
                  ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                currentState === 'neutral' 
                  ? 'bg-slate-100 text-slate-600 border border-slate-200' :
                  'bg-amber-50 text-amber-700 border border-amber-100'
              }`}>
                {currentState.charAt(0).toUpperCase() + currentState.slice(1)}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </TooltipProvider>
  );
};

export default SpiritualSnapshot;