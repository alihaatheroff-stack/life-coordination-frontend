import { useRef, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useIsMobile } from "@/hooks/use-mobile";
import { Check, GripVertical, MoveDiagonal2, Settings, X } from "lucide-react";
import { DASHBOARD_TOOLS, type DashboardBoxItem, getToolById } from "./DashboardToolsRegistry";

interface DashboardBoxProps {
  box: DashboardBoxItem;
  onRemove: () => void;
  onChangeTool: (newToolId: string) => void;
  onTitleChange: (title: string) => void;
  onResize: (size: { width: number; height: number }) => void;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: () => void;
}

export const DashboardBox = ({
  box,
  onRemove,
  onChangeTool,
  onTitleChange,
  onResize,
  onDragStart,
  onDragOver,
  onDrop,
}: DashboardBoxProps) => {
  const tool = getToolById(box.toolId);
  const isMobile = useIsMobile();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const resizeRef = useRef<{ startX: number; startY: number; startWidth: number; startHeight: number } | null>(null);

  if (!tool) return null;

  const handleResizeStart = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    resizeRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      startWidth: box.width,
      startHeight: box.height,
    };

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!resizeRef.current) return;
      const deltaX = moveEvent.clientX - resizeRef.current.startX;
      const deltaY = moveEvent.clientY - resizeRef.current.startY;

      onResize({
        width: Math.min(Math.max(resizeRef.current.startWidth + deltaX, 280), 760),
        height: Math.min(Math.max(resizeRef.current.startHeight + deltaY, 220), 640),
      });
    };

    const handlePointerUp = () => {
      resizeRef.current = null;
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  return (
    <div
      className="relative w-full md:w-auto shrink-0"
      style={isMobile ? undefined : { width: box.width, height: box.height }}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOver(e);
      }}
      onDrop={onDrop}
    >
      <Card className="group relative h-full border-border/60 bg-card/90 shadow-sm transition-shadow hover:shadow-md overflow-hidden flex flex-col">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0 border-b border-border/50 bg-muted/20 px-3 py-2">
          <button
            draggable
            onDragStart={onDragStart}
            className="cursor-grab rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:cursor-grabbing"
            aria-label="Reorder box"
          >
            <GripVertical className="h-4 w-4" />
          </button>

          <span className="text-base leading-none">{tool.icon}</span>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-foreground">{box.title}</h3>
            <p className="truncate text-[11px] text-muted-foreground">{tool.summary}</p>
          </div>

          <Popover open={settingsOpen} onOpenChange={setSettingsOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                <Settings className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-3" align="end">
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Box title</label>
                  <input
                    value={box.title}
                    onChange={(event) => onTitleChange(event.target.value)}
                    placeholder="Custom title"
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Displayed tool</p>
                  <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
                    {DASHBOARD_TOOLS.map((toolOption) => {
                      const active = toolOption.id === box.toolId;
                      return (
                        <button
                          key={toolOption.id}
                          onClick={() => {
                            onChangeTool(toolOption.id);
                            setSettingsOpen(false);
                          }}
                          className="flex w-full items-start gap-2 rounded-md px-2 py-2 text-left transition-colors hover:bg-accent"
                        >
                          <Checkbox checked={active} className="mt-0.5 pointer-events-none h-4 w-4" />
                          <span className="pt-0.5 text-sm leading-none">{toolOption.icon}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-foreground">{toolOption.label}</span>
                            <span className="block text-[11px] text-muted-foreground">{toolOption.summary}</span>
                          </span>
                          {active && <Check className="mt-0.5 h-4 w-4 text-primary" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={onRemove}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>

        <CardContent className="relative flex-1 overflow-auto p-3">
          <BoxContent toolId={box.toolId} />
        </CardContent>
      </Card>

      {!isMobile && (
        <button
          type="button"
          onPointerDown={handleResizeStart}
          className="absolute bottom-2 right-2 z-20 rounded-md border border-border/60 bg-background/90 p-1 text-muted-foreground shadow-sm transition-colors hover:text-foreground"
          aria-label="Resize box"
        >
          <MoveDiagonal2 className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

const pillClassName = "rounded-full border border-border/60 bg-muted/40 px-2 py-1 text-[10px] font-medium text-muted-foreground";

const BoxContent = ({ toolId }: { toolId: string }) => {
  switch (toolId) {
    case "jetsi":
      return (
        <div className="flex h-full flex-col gap-3">
          <div className="grid gap-3 md:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-xl border border-dashed border-border bg-muted/30 p-3">
              <div className="aspect-video rounded-lg bg-background/80 flex items-center justify-center text-sm text-muted-foreground">
                Jitsi video container placeholder
              </div>
            </div>
            <div className="space-y-2 rounded-xl border border-border/60 bg-muted/20 p-3">
              <p className="text-xs font-semibold text-foreground">Purpose Match</p>
              <p className="text-xs text-muted-foreground">Finding someone who shares your purpose and goals.</p>
              <div className="flex flex-wrap gap-2">
                <span className={pillClassName}>15 min free timer</span>
                <span className={pillClassName}>Goals match</span>
                <span className={pillClassName}>AI starters</span>
              </div>
            </div>
          </div>
        </div>
      );
    case "perspectives":
      return (
        <div className="grid grid-cols-2 gap-2">
          {["Bible", "BOC", "Good", "AI", "Bad", "Reframe"].map((item) => (
            <button
              key={item}
              className="rounded-xl border border-border/60 bg-muted/20 px-3 py-3 text-left text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span className="block text-[11px] text-muted-foreground">Perspective</span>
              {item}
            </button>
          ))}
        </div>
      );
    case "timelapse":
      return (
        <div className="space-y-3">
          <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
            <p className="text-xs font-semibold text-foreground">Alert ringer</p>
            <p className="mt-1 text-xs text-muted-foreground">Set a reminder for journaling, prayer, or a next step.</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-border/60 bg-background p-3 text-center">
              <p className="text-[11px] text-muted-foreground">Countdown</p>
              <p className="mt-1 text-lg font-semibold text-foreground">12:00</p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background p-3 text-center">
              <p className="text-[11px] text-muted-foreground">Stopwatch</p>
              <p className="mt-1 text-lg font-semibold text-foreground">03:41</p>
            </div>
          </div>
        </div>
      );
    case "storytelling":
      return (
        <div className="space-y-3">
          <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
            <p className="text-xs font-semibold text-foreground">Past chapters</p>
            <p className="mt-1 text-xs text-muted-foreground">Use story chapters to document patterns, pain points, and turning points.</p>
          </div>
          <div className="space-y-2">
            {[
              "Chapter 1 — The beginning",
              "Chapter 2 — The rupture",
              "Chapter 3 — What changed",
            ].map((chapter) => (
              <div key={chapter} className="rounded-lg border border-border/60 bg-background px-3 py-2 text-xs text-foreground">
                {chapter}
              </div>
            ))}
          </div>
        </div>
      );
    case "goals":
      return (
        <div className="space-y-3">
          <p className="text-xs italic text-muted-foreground">“Whatever you desire, when you pray, believe...” — Mark 11:24</p>
          {[{ label: "Spiritual growth", value: 65 }, { label: "Career launch", value: 30 }, { label: "Health journey", value: 80 }].map((goal) => (
            <div key={goal.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{goal.label}</span>
                <span className="text-muted-foreground">{goal.value}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${goal.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      );
    case "journaling":
      return (
        <div className="space-y-3">
          <div className="rounded-xl border border-border/60 bg-muted/20 p-3 text-xs text-muted-foreground">
            Tell us how it currently is, document as much as you can, and let AI help identify roadblocks.
          </div>
          <div className="min-h-24 rounded-xl border border-border/60 bg-background p-3 text-xs text-muted-foreground">
            Start writing your current reflection here...
          </div>
          <div className="flex flex-wrap gap-2">
            <span className={pillClassName}>Checklist</span>
            <span className={pillClassName}>Numbered list</span>
            <span className={pillClassName}>Bullet list</span>
            <span className={pillClassName}>Text colors</span>
          </div>
        </div>
      );
    case "encounter":
      return (
        <div className="space-y-3">
          <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
            <p className="text-xs font-semibold text-foreground">Prayer encounter</p>
            <p className="mt-1 text-xs text-muted-foreground">Positive affirmation, healed language, and present surrender.</p>
          </div>
          <div className="space-y-2">
            {[
              "I am being restored.",
              "God is already at work in this area.",
              "My next response will reflect grace and truth.",
            ].map((line) => (
              <div key={line} className="rounded-lg border border-border/60 bg-background px-3 py-2 text-xs text-foreground">
                {line}
              </div>
            ))}
          </div>
        </div>
      );
    case "coordinator":
      return (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-primary/40 bg-primary/10 text-lg font-semibold text-foreground">
              65%
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">Alignment score</p>
              <p className="text-xs text-muted-foreground">Past + Present + Future connected into next action.</p>
            </div>
          </div>
          <div className="space-y-2 text-xs text-muted-foreground">
            <p><span className="font-medium text-foreground">Past:</span> Story shows repeated honesty tests.</p>
            <p><span className="font-medium text-foreground">Present:</span> Journal suggests tension but forward movement.</p>
            <p><span className="font-medium text-foreground">Future:</span> Goals are starting to align around healing and purpose.</p>
          </div>
        </div>
      );
    case "state-selector":
      return (
        <div className="grid grid-cols-2 gap-2">
          {["Thriving", "Bridge-to-Thrive", "Neutral", "Challenged"].map((state) => (
            <button key={state} className="rounded-xl border border-border/60 bg-muted/20 px-3 py-3 text-left text-xs font-medium text-foreground hover:bg-accent">
              {state}
            </button>
          ))}
        </div>
      );
    case "bible":
      return (
        <div className="space-y-3">
          <div className="rounded-xl border border-border/60 bg-muted/20 p-3 text-xs text-muted-foreground">
            Multiple Bible versions, verse references, testimonies, sources, and note-taking.
          </div>
          <div className="space-y-2">
            {["NKJV • Mark 11:24", "ESV • Romans 12:2", "Psalm 23 • comfort"].map((verse) => (
              <div key={verse} className="rounded-lg border border-border/60 bg-background px-3 py-2 text-xs text-foreground">
                {verse}
              </div>
            ))}
          </div>
        </div>
      );
    case "step-devotionals":
      return (
        <div className="space-y-2">
          {["Honesty", "Forgiveness", "Discipline"].map((topic) => (
            <div key={topic} className="rounded-xl border border-border/60 bg-muted/20 p-3">
              <p className="text-xs font-semibold text-foreground">{topic}</p>
              <p className="mt-1 text-xs text-muted-foreground">Daily and weekly guided steps tailored to your state.</p>
            </div>
          ))}
        </div>
      );
    case "reflections":
      return (
        <div className="space-y-2">
          {[
            "What do you want someone to ask you before the session ends?",
            "What truth do you need to practice this week?",
            "What did this encounter reveal about your next step?",
          ].map((question) => (
            <div key={question} className="rounded-xl border border-border/60 bg-muted/20 p-3 text-xs text-foreground">
              {question}
            </div>
          ))}
        </div>
      );
    case "periodics":
      return (
        <div className="space-y-2">
          {[
            "Reconnect with family before regret",
            "Host a gathering that builds unity",
            "Protect rest before burnout hits",
          ].map((item) => (
            <label key={item} className="flex items-start gap-2 rounded-xl border border-border/60 bg-muted/20 p-3">
              <Checkbox className="mt-0.5 h-4 w-4" />
              <span className="text-xs text-foreground">{item}</span>
            </label>
          ))}
        </div>
      );
    case "dashboard-scores":
      return (
        <div className="space-y-3">
          {[{ label: "Life Coordination", value: 8 }, { label: "WLB", value: 6 }, { label: "Sphere", value: 7 }, { label: "Career", value: 5 }].map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{item.label}</span>
                <span className="text-muted-foreground">{item.value}/10</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${item.value * 10}%` }} />
              </div>
            </div>
          ))}
        </div>
      );
    default:
      return (
        <div className="flex h-full items-center justify-center text-center">
          <div className="space-y-2">
            <div className="text-3xl leading-none">{getToolById(toolId)?.icon ?? "🧩"}</div>
            <div>
              <p className="text-sm font-medium text-foreground">{getToolById(toolId)?.label ?? toolId}</p>
              <p className="mx-auto mt-1 max-w-56 text-xs text-muted-foreground">
                {getToolById(toolId)?.summary ?? "Placeholder content for this tool will be added here."}
              </p>
            </div>
          </div>
        </div>
      );
  }
};
