import { useEffect, useMemo, useState, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useProfileQuery } from "@/hooks/queries/useProfileQuery";
import { logout } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { CoordinatorLayout } from "@/components/coordinator/CoordinatorLayout";
import {
  DASHBOARD_TOOLS,
  type PanelConfig,
  getToolById,
  serializePanelLayout,
  deserializePanelLayout,
} from "@/components/dashboard/DashboardToolsRegistry";
import { DashboardPanel } from "@/components/dashboard/DashboardPanel";
import { LayoutPresetPicker, type LayoutPreset, LAYOUT_PRESETS } from "@/components/dashboard/LayoutPresetPicker";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { LogOut, Plus, Save, RotateCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";

const makePanel = (toolId: string): PanelConfig => ({
  id: crypto.randomUUID(),
  toolId,
  title: getToolById(toolId)?.label ?? toolId,
});

const DEFAULT_TOOL = "jetsi";

const Dashboard = () => {
  const { isAuthenticated, userId, email } = useAuth();
  const { data: profile, isLoading: profileLoading } = useProfileQuery(
    isAuthenticated && !!userId
  );
  const isMobile = useIsMobile();
  const [panels, setPanels] = useState<PanelConfig[]>([makePanel(DEFAULT_TOOL)]);
  const [layout, setLayout] = useState<LayoutPreset>("full");
  const [addOpen, setAddOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const userName = useMemo(() => {
    const displayName = profile?.name ?? profile?.email ?? email;
    return displayName ? String(displayName).split("@")[0] : "Friend";
  }, [profile, email]);

  useEffect(() => {
    if (!userId) return;

    const saved = localStorage.getItem(`lc_dashboard_layout_${userId}`);
    if (!saved) return;

    try {
      const layoutData = JSON.parse(saved) as string[];
      if (!layoutData.length) return;

      const loaded = deserializePanelLayout(layoutData);
      setPanels(loaded);
      const preset = LAYOUT_PRESETS.find(
        (p) => p.id !== "full" && p.slots === loaded.length
      );
      setLayout(preset?.id ?? (loaded.length === 1 ? "full" : "2col"));
    } catch (error) {
      console.error(error);
    }
  }, [userId]);

  const loading = profileLoading;

  const saveLayout = async (next: PanelConfig[] = panels) => {
    try {
      setSaving(true);
      if (!userId) return;

      localStorage.setItem(
        `lc_dashboard_layout_${userId}`,
        JSON.stringify(serializePanelLayout(next))
      );

      toast({ title: "Dashboard saved" });
    } catch (error) {
      console.error(error);
      toast({ title: "Could not save dashboard", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
  };

  const updatePanel = useCallback((panelId: string, toolId: string) => {
    setPanels((prev) =>
      prev.map((p) => {
        if (p.id === panelId) {
          const tool = getToolById(toolId);
          return { ...p, toolId, title: tool?.label ?? toolId };
        }
        return p;
      })
    );
  }, []);

  const removePanel = useCallback((panelId: string) => {
    setPanels((prev) => {
      const next = prev.filter((p) => p.id !== panelId);
      if (next.length === 0) return [makePanel(DEFAULT_TOOL)];
      return next;
    });
  }, []);

  const addPanel = useCallback((toolId: string) => {
    setPanels((prev) => {
      const exists = prev.some((p) => p.toolId === toolId);
      if (exists) return prev.filter((p) => p.toolId !== toolId);
      return [...prev, makePanel(toolId)];
    });
  }, []);

  // When user picks a layout preset, adjust panel count to match
  const handleLayoutChange = useCallback((preset: LayoutPreset) => {
    setLayout(preset);
    const meta = LAYOUT_PRESETS.find((p) => p.id === preset);
    if (!meta) return;
    const neededSlots = meta.slots;

    setPanels((prev) => {
      if (prev.length === neededSlots) return prev;
      if (prev.length > neededSlots) return prev.slice(0, neededSlots);
      // Need more panels — fill with defaults
      const defaults = ["jetsi", "perspectives", "journaling", "goals", "coordinator", "bible"];
      const existing = new Set(prev.map((p) => p.toolId));
      const available = defaults.filter((d) => !existing.has(d));
      const next = [...prev];
      while (next.length < neededSlots) {
        const toolId = available.shift() ?? DASHBOARD_TOOLS[next.length % DASHBOARD_TOOLS.length].id;
        next.push(makePanel(toolId));
      }
      return next;
    });
  }, []);

  const activeToolIds = useMemo(() => new Set(panels.map((p) => p.toolId)), [panels]);

  const topBarActions = (
    <DashboardTopBarActions
      addOpen={addOpen}
      setAddOpen={setAddOpen}
      activeToolIds={activeToolIds}
      addPanel={addPanel}
      saving={saving}
      saveLayout={() => void saveLayout()}
      handleSignOut={handleSignOut}
      resetLayout={() => { setLayout("full"); setPanels([makePanel(DEFAULT_TOOL)]); }}
      layout={layout}
      onLayoutChange={handleLayoutChange}
    />
  );

  if (loading) {
    return (
      <CoordinatorLayout topBarActions={topBarActions}>
        <div className="flex min-h-[calc(100dvh-5.5rem)] items-center justify-center bg-gradient-to-br from-slate-50 via-sky-50/40 to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/40">
          <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      </CoordinatorLayout>
    );
  }

  const panelArea = (
    <div className="flex flex-1 flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-sky-50/30 to-indigo-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/40">
      {isMobile ? (
        <div className="flex-1 overflow-y-auto">
          {panels.map((panel) => (
            <div key={panel.id} className="border-b border-border/60" style={{ minHeight: 280 }}>
              <DashboardPanel
                panel={panel}
                onChangeTool={(toolId) => updatePanel(panel.id, toolId)}
                onRemove={() => removePanel(panel.id)}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 overflow-hidden">
          <LayoutRenderer
            layout={layout}
            panels={panels}
            updatePanel={updatePanel}
            removePanel={removePanel}
          />
        </div>
      )}
    </div>
  );

  return (
    <CoordinatorLayout topBarActions={topBarActions}>
      <div className="flex min-h-[calc(100dvh-5.5rem)] flex-col">
        {panelArea}
      </div>
    </CoordinatorLayout>
  );
};

/* ── Layout Renderer ────────────────────────────────── */
const LayoutRenderer = ({
  layout,
  panels,
  updatePanel,
  removePanel,
}: {
  layout: LayoutPreset;
  panels: PanelConfig[];
  updatePanel: (id: string, toolId: string) => void;
  removePanel: (id: string) => void;
}) => {
  const p = (i: number) => panels[i];
  const slot = (i: number) => {
    const panel = p(i);
    if (!panel) return <div className="h-full bg-muted/10" />;
    return (
      <DashboardPanel
        panel={panel}
        onChangeTool={(toolId) => updatePanel(panel.id, toolId)}
        onRemove={() => removePanel(panel.id)}
      />
    );
  };

  switch (layout) {
    case "full":
      return <div className="h-full">{slot(0)}</div>;

    case "2col":
      return (
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={50} minSize={20}>{slot(0)}</ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50} minSize={20}>{slot(1)}</ResizablePanel>
        </ResizablePanelGroup>
      );

    case "3col":
      return (
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={33} minSize={15}>{slot(0)}</ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={34} minSize={15}>{slot(1)}</ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={33} minSize={15}>{slot(2)}</ResizablePanel>
        </ResizablePanelGroup>
      );

    case "2x2":
      return (
        <ResizablePanelGroup direction="vertical" className="h-full">
          <ResizablePanel defaultSize={50} minSize={20}>
            <ResizablePanelGroup direction="horizontal" className="h-full">
              <ResizablePanel defaultSize={50} minSize={20}>{slot(0)}</ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50} minSize={20}>{slot(1)}</ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50} minSize={20}>
            <ResizablePanelGroup direction="horizontal" className="h-full">
              <ResizablePanel defaultSize={50} minSize={20}>{slot(2)}</ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50} minSize={20}>{slot(3)}</ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      );

    case "1-2":
      return (
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={50} minSize={20}>{slot(0)}</ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50} minSize={20}>
            <ResizablePanelGroup direction="vertical" className="h-full">
              <ResizablePanel defaultSize={50} minSize={20}>{slot(1)}</ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50} minSize={20}>{slot(2)}</ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      );

    case "2-1":
      return (
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={50} minSize={20}>
            <ResizablePanelGroup direction="vertical" className="h-full">
              <ResizablePanel defaultSize={50} minSize={20}>{slot(0)}</ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50} minSize={20}>{slot(1)}</ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50} minSize={20}>{slot(2)}</ResizablePanel>
        </ResizablePanelGroup>
      );

    default:
      return <div className="h-full">{slot(0)}</div>;
  }
};

/* ── Top bar actions (CoordinatorLayout header) ─────── */
const headerBtnClass = cn(
  "h-9 gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-medium text-white",
  "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-md",
  "transition-all duration-200 hover:border-white/30 hover:bg-white/20 hover:text-white"
);

const DashboardTopBarActions = ({
  addOpen,
  setAddOpen,
  activeToolIds,
  addPanel,
  saving,
  saveLayout,
  handleSignOut,
  resetLayout,
  layout,
  onLayoutChange,
}: {
  addOpen: boolean;
  setAddOpen: (open: boolean) => void;
  activeToolIds: Set<string>;
  addPanel: (toolId: string) => void;
  saving: boolean;
  saveLayout: () => void;
  handleSignOut: () => void;
  resetLayout: () => void;
  layout: LayoutPreset;
  onLayoutChange: (preset: LayoutPreset) => void;
}) => (
  <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
    <div className="hidden sm:block">
      <LayoutPresetPicker selected={layout} onChange={onLayoutChange} variant="header" />
    </div>

    <Popover open={addOpen} onOpenChange={setAddOpen}>
      <PopoverTrigger asChild>
        <Button size="sm" variant="outline" className={headerBtnClass}>
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Panel</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 max-h-[70vh] overflow-y-auto p-2" align="end">
        <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Toggle panels
        </p>
        <div className="space-y-0.5">
          {DASHBOARD_TOOLS.map((tool) => (
            <button
              key={tool.id}
              onClick={() => addPanel(tool.id)}
              className="flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-accent"
            >
              <Checkbox checked={activeToolIds.has(tool.id)} className="mt-0.5 pointer-events-none h-3.5 w-3.5" />
              <span className="text-sm leading-none">{tool.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-medium text-foreground">{tool.label}</span>
                <span className="block text-[10px] text-muted-foreground">{tool.summary}</span>
              </span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>

    <Button variant="outline" size="sm" className={headerBtnClass} onClick={resetLayout} title="Reset layout">
      <RotateCcw className="h-3.5 w-3.5" />
    </Button>
    <Button variant="outline" size="sm" className={headerBtnClass} onClick={saveLayout} disabled={saving}>
      <Save className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">{saving ? "Saving…" : "Save"}</span>
    </Button>
    <Button variant="outline" size="sm" className={headerBtnClass} onClick={handleSignOut} title="Sign out">
      <LogOut className="h-3.5 w-3.5" />
    </Button>
  </div>
);

export default Dashboard;
