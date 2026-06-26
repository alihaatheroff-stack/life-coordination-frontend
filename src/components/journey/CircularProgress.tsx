import { useMemo } from "react";

interface CircularProgressProps {
  totalSteps: number;
  completedSteps: number;
  size?: number;
  strokeWidth?: number;
}

export const CircularProgress = ({ 
  totalSteps, 
  completedSteps, 
  size = 200, 
  strokeWidth = 12 
}: CircularProgressProps) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (completedSteps / totalSteps) * 100;
  const offset = circumference - (progress / 100) * circumference;

  // Generate step markers
  const stepMarkers = useMemo(() => {
    const markers = [];
    for (let i = 0; i < totalSteps; i++) {
      const angle = (i / totalSteps) * 360 - 90; // Start at top
      const x = size / 2 + radius * Math.cos((angle * Math.PI) / 180);
      const y = size / 2 + radius * Math.sin((angle * Math.PI) / 180);
      const isCompleted = i < completedSteps;
      markers.push({ x, y, isCompleted, index: i });
    }
    return markers;
  }, [totalSteps, completedSteps, size, radius]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          fill="none"
        />
        
        {/* Progress circle with gradient */}
        <defs>
          <linearGradient id="journeyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--journey-gold))" />
            <stop offset="100%" stopColor="hsl(var(--journey-emerald))" />
          </linearGradient>
        </defs>
        
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#journeyGradient)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        
        {/* Step markers */}
        {stepMarkers.map((marker) => (
          <circle
            key={marker.index}
            cx={marker.x}
            cy={marker.y}
            r={4}
            fill={marker.isCompleted ? "hsl(var(--journey-emerald))" : "hsl(var(--muted-foreground))"}
            className="transition-all duration-500"
          />
        ))}
      </svg>
      
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold bg-gradient-journey bg-clip-text text-transparent">
          {completedSteps}
        </span>
        <span className="text-sm text-muted-foreground">of {totalSteps}</span>
        <span className="text-xs text-muted-foreground mt-1">Steps</span>
      </div>
    </div>
  );
};
