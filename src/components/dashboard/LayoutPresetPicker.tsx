import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export type LayoutPreset = "full" | "2col" | "3col" | "2x2" | "1-2" | "2-1";

export interface LayoutPresetMeta {
  id: LayoutPreset;
  label: string;
  slots: number;
  icon: React.ReactNode;
}

/** Small SVG icons that mimic the VS Code layout switcher */
const Box = ({ className }: { className?: string }) => (
  <rect className={cn("fill-current", className)} rx="1" />
);

const LayoutIcon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 18" className="h-[18px] w-[26px]" fill="none">
    {children}
  </svg>
);

export const LAYOUT_PRESETS: LayoutPresetMeta[] = [
  {
    id: "full",
    label: "Full",
    slots: 1,
    icon: (
      <LayoutIcon>
        <rect x="1" y="1" width="22" height="16" rx="2" className="fill-current" />
      </LayoutIcon>
    ),
  },
  {
    id: "2x2",
    label: "2×2 Grid",
    slots: 4,
    icon: (
      <LayoutIcon>
        <rect x="1" y="1" width="10" height="7" rx="1" className="fill-current" />
        <rect x="13" y="1" width="10" height="7" rx="1" className="fill-current" />
        <rect x="1" y="10" width="10" height="7" rx="1" className="fill-current" />
        <rect x="13" y="10" width="10" height="7" rx="1" className="fill-current" />
      </LayoutIcon>
    ),
  },
  {
    id: "2col",
    label: "2 Columns",
    slots: 2,
    icon: (
      <LayoutIcon>
        <rect x="1" y="1" width="10" height="16" rx="1.5" className="fill-current" />
        <rect x="13" y="1" width="10" height="16" rx="1.5" className="fill-current" />
      </LayoutIcon>
    ),
  },
  {
    id: "3col",
    label: "3 Columns",
    slots: 3,
    icon: (
      <LayoutIcon>
        <rect x="1" y="1" width="6" height="16" rx="1" className="fill-current" />
        <rect x="9" y="1" width="6" height="16" rx="1" className="fill-current" />
        <rect x="17" y="1" width="6" height="16" rx="1" className="fill-current" />
      </LayoutIcon>
    ),
  },
  {
    id: "1-2",
    label: "1 + 2 Stack",
    slots: 3,
    icon: (
      <LayoutIcon>
        <rect x="1" y="1" width="12" height="16" rx="1.5" className="fill-current" />
        <rect x="15" y="1" width="8" height="7" rx="1" className="fill-current" />
        <rect x="15" y="10" width="8" height="7" rx="1" className="fill-current" />
      </LayoutIcon>
    ),
  },
  {
    id: "2-1",
    label: "2 Stack + 1",
    slots: 3,
    icon: (
      <LayoutIcon>
        <rect x="1" y="1" width="8" height="7" rx="1" className="fill-current" />
        <rect x="1" y="10" width="8" height="7" rx="1" className="fill-current" />
        <rect x="11" y="1" width="12" height="16" rx="1.5" className="fill-current" />
      </LayoutIcon>
    ),
  },
];

export const LayoutPresetPicker = ({
  selected,
  onChange,
  variant = "default",
}: {
  selected: LayoutPreset;
  onChange: (preset: LayoutPreset) => void;
  variant?: "default" | "header";
}) => (
  <TooltipProvider delayDuration={200}>
    <div
      className={cn(
        "flex items-center gap-0.5 rounded-lg p-1",
        variant === "header"
          ? "border border-white/20 bg-white/10 backdrop-blur-md"
          : "border border-border/60 bg-muted/30"
      )}
    >
      {LAYOUT_PRESETS.map((preset) => (
        <Tooltip key={preset.id}>
          <TooltipTrigger asChild>
            <button
              onClick={() => onChange(preset.id)}
              className={cn(
                "rounded-md p-1.5 transition-all",
                variant === "header"
                  ? selected === preset.id
                    ? "bg-white/25 text-white shadow-sm"
                    : "text-white/70 hover:bg-white/15 hover:text-white"
                  : selected === preset.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
              aria-label={preset.label}
            >
              {preset.icon}
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="text-xs">
            {preset.label}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  </TooltipProvider>
);
