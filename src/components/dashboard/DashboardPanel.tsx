import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, ChevronDown, X } from "lucide-react";
import { DASHBOARD_TOOLS, type PanelConfig, getToolById } from "./DashboardToolsRegistry";
import { BoxContent } from "./BoxContent";

interface DashboardPanelProps {
  panel: PanelConfig;
  onChangeTool: (toolId: string) => void;
  onRemove: () => void;
}

export const DashboardPanel = ({ panel, onChangeTool, onRemove }: DashboardPanelProps) => {
  const tool = getToolById(panel.toolId);
  const [selectorOpen, setSelectorOpen] = useState(false);

  return (
    <div className="flex flex-col h-full border-r border-border/40 last:border-r-0 bg-card/60">
      {/* Tab bar — mimics VS Code tab */}
      <div className="flex items-center gap-1 border-b border-border/50 bg-muted/30 px-1.5 py-1 min-h-[32px]">
        <span className="text-sm leading-none shrink-0">{tool?.icon ?? "🧩"}</span>

        {/* Tool selector dropdown */}
        <Popover open={selectorOpen} onOpenChange={setSelectorOpen}>
          <PopoverTrigger asChild>
            <button className="flex items-center gap-1 min-w-0 rounded px-1.5 py-0.5 text-left transition-colors hover:bg-accent">
              <span className="truncate text-xs font-medium text-foreground">{panel.title}</span>
              <ChevronDown className="h-3 w-3 shrink-0 text-muted-foreground" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-72 max-h-[60vh] overflow-y-auto p-2" align="start">
            <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              Select tool for this panel
            </p>
            <div className="space-y-0.5">
              {DASHBOARD_TOOLS.map((t) => {
                const active = t.id === panel.toolId;
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      onChangeTool(t.id);
                      setSelectorOpen(false);
                    }}
                    className="flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-accent"
                  >
                    <Checkbox checked={active} className="mt-0.5 pointer-events-none h-3.5 w-3.5" />
                    <span className="text-sm leading-none">{t.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-medium text-foreground">{t.label}</span>
                      <span className="block text-[10px] text-muted-foreground">{t.summary}</span>
                    </span>
                    {active && <Check className="mt-0.5 h-3.5 w-3.5 text-primary shrink-0" />}
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex-1" />

        <Button
          variant="ghost"
          size="icon"
          className="h-5 w-5 text-muted-foreground hover:text-destructive shrink-0"
          onClick={onRemove}
        >
          <X className="h-3 w-3" />
        </Button>
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-auto p-3">
        <BoxContent toolId={panel.toolId} />
      </div>
    </div>
  );
};
