import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useFloatingNotesOptional } from "@/components/notes/FloatingNoteContext";
import { useAuth } from "@/hooks/useAuth";
import { navigationCategories, adminRoutes } from "@/config/routes";
import {
  coordinatorLifeAreas,
  coordinatorSyncTools,
  coordinatorQuickActions,
  coordinatorAccountItems,
  type CoordinatorNavItem,
} from "@/config/coordinatorNav";
import {
  CoordinatorSidebarSearch,
  isSectionVisible,
  type SidebarSectionFilter,
} from "./CoordinatorSidebarSearch";
import {
  ChevronDown,
  ChevronRight,
  Shield,
  LogOut,
  Search,
  X,
  LayoutGrid,
  Zap,
  Heart,
  Cloud,
  Wrench,
  User,
  type LucideIcon,
} from "lucide-react";
import { clearTokens, getRefreshToken, authApi } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { getNavBadgeLabel } from "@/constants/futureModules";
import { Clock } from "lucide-react";

export const COORDINATOR_SIDEBAR_WIDTH = 360;

/** Hide the right mini-dock on focused editor / journey planner surfaces. */
export function isCoordinatorMiniDockHidden(pathname: string): boolean {
  const prefixes = [
    "/document",
    "/journal",
    "/goals",
    "/coordinator-dashboard",
    "/random-chat",
  ];
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

/** Right padding so the fixed mini-dock does not cover page content (lg+ when sidebar is closed) */
export const COORDINATOR_RIGHT_DOCK_PADDING_CLASS = "lg:pr-[4.5rem]";

const SIDEBAR_WIDTH_CLASS = "w-[360px] max-w-[92vw]";

const SECTION_META: Record<
  SidebarSectionFilter,
  {
    icon: LucideIcon;
    header: string;
    iconWrap: string;
    ring: string;
    border: string;
    label: string;
  }
> = {
  overview: {
    icon: LayoutGrid,
    header: "from-sky-500/10 via-sky-500/5 to-transparent",
    iconWrap: "from-sky-500 to-blue-600",
    ring: "ring-sky-500/20 hover:ring-sky-500/35",
    border: "border-sky-500/25",
    label: "text-sky-800 dark:text-sky-200",
  },
  quick: {
    icon: Zap,
    header: "from-amber-500/12 via-amber-500/5 to-transparent",
    iconWrap: "from-amber-500 to-orange-600",
    ring: "ring-amber-500/20 hover:ring-amber-500/35",
    border: "border-amber-500/25",
    label: "text-amber-900 dark:text-amber-200",
  },
  life: {
    icon: Heart,
    header: "from-rose-500/10 via-rose-500/5 to-transparent",
    iconWrap: "from-rose-500 to-pink-600",
    ring: "ring-rose-500/20 hover:ring-rose-500/35",
    border: "border-rose-500/25",
    label: "text-rose-900 dark:text-rose-200",
  },
  platforms: {
    icon: Cloud,
    header: "from-indigo-500/12 via-violet-500/6 to-transparent",
    iconWrap: "from-indigo-500 to-violet-600",
    ring: "ring-indigo-500/25 hover:ring-indigo-500/40",
    border: "border-indigo-500/30",
    label: "text-indigo-900 dark:text-indigo-200",
  },
  tools: {
    icon: Wrench,
    header: "from-emerald-500/10 via-emerald-500/5 to-transparent",
    iconWrap: "from-emerald-500 to-teal-600",
    ring: "ring-emerald-500/20 hover:ring-emerald-500/35",
    border: "border-emerald-500/25",
    label: "text-emerald-900 dark:text-emerald-200",
  },
  account: {
    icon: User,
    header: "from-slate-500/10 via-slate-500/5 to-transparent",
    iconWrap: "from-slate-600 to-slate-800",
    ring: "ring-slate-500/20 hover:ring-slate-500/35",
    border: "border-slate-500/25",
    label: "text-slate-800 dark:text-slate-200",
  },
};

interface CoordinatorSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  onNavigate?: () => void;
}

function NavLink({
  item,
  isActive,
  onNavigate,
}: {
  item: CoordinatorNavItem;
  isActive: (path: string) => boolean;
  onNavigate?: () => void;
}) {
  const floatingNotes = useFloatingNotesOptional();
  const active = isActive(item.path);

  const handleClick = (e: React.MouseEvent) => {
    if (item.action === "note-sync" && floatingNotes) {
      e.preventDefault();
      floatingNotes.toggleQuickNote();
    }
    onNavigate?.();
  };

  return (
    <Link
      to={item.path}
      onClick={handleClick}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[14px] font-medium leading-snug transition-all duration-200 min-h-[42px]",
        active
          ? "bg-background text-foreground shadow-sm ring-1 ring-border/50"
          : "text-foreground/80 hover:bg-background/70 hover:text-foreground"
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors",
          active
            ? "bg-muted text-foreground"
            : "bg-muted/40 text-muted-foreground group-hover:bg-muted/70 group-hover:text-foreground"
        )}
      >
        <item.icon className="h-[17px] w-[17px]" strokeWidth={2.25} />
      </span>
      <span className="truncate">{item.label}</span>
      {item.moduleStatus && getNavBadgeLabel(item.moduleStatus) && (
        <Badge
          variant="outline"
          className="ml-auto shrink-0 text-[10px] py-0 px-1.5 gap-0.5 text-amber-600 border-amber-300/80 bg-amber-50/80 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-500/40"
        >
          {item.moduleStatus === "coming-soon" && <Clock className="h-2.5 w-2.5" />}
          {getNavBadgeLabel(item.moduleStatus)}
        </Badge>
      )}
    </Link>
  );
}

function SidebarSection({
  id,
  title,
  selectedSections,
  defaultOpen = true,
  isFirst = false,
  children,
}: {
  id: SidebarSectionFilter;
  title: string;
  selectedSections: SidebarSectionFilter[];
  defaultOpen?: boolean;
  isFirst?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const hasActiveFilters = selectedSections.length > 0;
  const meta = SECTION_META[id];
  const SectionIcon = meta.icon;
  const isOpen = hasActiveFilters ? true : open;

  if (!isSectionVisible(id, selectedSections)) {
    return null;
  }

  return (
    <div className={cn("relative", !isFirst && "pt-1")}>
      {!isFirst && (
        <div
          className="mb-4 flex items-center gap-2 px-1"
          aria-hidden
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border/80 to-border/40" />
          <div className={cn("h-1 w-1 rounded-full bg-gradient-to-br", meta.iconWrap)} />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-border/80 to-border/40" />
        </div>
      )}

      <Collapsible
        open={isOpen}
        onOpenChange={setOpen}
        className="space-y-2"
      >
        <CollapsibleTrigger
          className={cn(
            "group flex w-full items-center gap-3 rounded-xl bg-gradient-to-r px-3 py-2.5 text-left shadow-sm ring-1 transition-all duration-200",
            meta.header,
            meta.ring,
            "hover:shadow-md"
          )}
        >
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br shadow-[0_2px_8px_-2px_rgba(0,0,0,0.25)]",
              meta.iconWrap
            )}
          >
            <SectionIcon className="h-[18px] w-[18px] text-white" strokeWidth={2.25} />
          </span>
          <span className="min-w-0 flex-1">
            <span
              className={cn(
                "block text-[12px] font-bold uppercase tracking-[0.14em]",
                meta.label
              )}
            >
              {title}
            </span>
          </span>
          {!hasActiveFilters && (
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-muted-foreground/80 transition-transform duration-200 group-hover:text-foreground",
                isOpen && "rotate-180"
              )}
            />
          )}
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div
            className={cn(
              "ml-1 space-y-0.5 rounded-xl border-l-2 bg-muted/25 py-1.5 pl-2 pr-1",
              meta.border
            )}
          >
            {children}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export function CoordinatorSidebar({
  open,
  onOpenChange,
  mobileOpen = false,
  onMobileClose,
  onNavigate,
}: CoordinatorSidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [selectedSections, setSelectedSections] = useState<SidebarSectionFilter[]>([]);

  const isActive = (path: string) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname === path || location.pathname.startsWith(path + "/");

  const hideMiniDock = isCoordinatorMiniDockHidden(location.pathname);

  const handleNavigate = () => {
    onNavigate?.();
    onOpenChange(false);
    onMobileClose?.();
  };

  const platformItems = navigationCategories
    .filter((c) => c.directLink)
    .map((c) => ({
      label: c.title,
      path: c.directLink!,
      icon: c.icon,
    }));

  const sidebarContent = (
    <div className="flex h-full flex-col bg-gradient-to-b from-card via-card to-slate-50/80 dark:to-slate-900/50">
      {/* Brand */}
      <div className="flex h-[4.5rem] shrink-0 items-center justify-between gap-3 px-5">
        <Link to="/" onClick={handleNavigate} className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 shadow-[0_4px_14px_-4px_rgba(37,99,235,0.55)]">
            <span className="font-display text-sm font-bold text-white">LC</span>
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-[15px] font-semibold leading-tight text-foreground">
              Life Coordination
            </p>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">Coordinator</p>
          </div>
        </Link>

        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          onClick={() => {
            onOpenChange(false);
            onMobileClose?.();
          }}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5 lg:hidden" />
          <ChevronRight className="hidden h-5 w-5 lg:block" />
        </Button>
      </div>

      <CoordinatorSidebarSearch
        selectedSections={selectedSections}
        onSelectedSectionsChange={setSelectedSections}
      />

      <ScrollArea className="flex-1">
        <div className="space-y-2 px-3 py-2 pb-4">
          <SidebarSection
            id="overview"
            title="Overview"
            selectedSections={selectedSections}
            defaultOpen
            isFirst
          >
            <NavLink
              item={{
                label: "Home",
                path: "/",
                icon: LayoutGrid,
              }}
              isActive={isActive}
              onNavigate={handleNavigate}
            />
            <NavLink
              item={{
                label: "Coordinator Dashboard",
                path: "/coordinator-dashboard",
                icon: coordinatorAccountItems[0].icon,
              }}
              isActive={isActive}
              onNavigate={handleNavigate}
            />
            <NavLink
              item={{
                label: "Workspace Dashboard",
                path: "/dashboard",
                icon: LayoutGrid,
              }}
              isActive={isActive}
              onNavigate={handleNavigate}
            />
          </SidebarSection>

          <SidebarSection
            id="quick"
            title="Quick Access"
            selectedSections={selectedSections}
            defaultOpen
          >
            {coordinatorQuickActions.map((item) => (
              <NavLink
                key={item.path + item.label}
                item={item}
                isActive={isActive}
                onNavigate={handleNavigate}
              />
            ))}
          </SidebarSection>

          <SidebarSection id="life" title="Life Areas" selectedSections={selectedSections}>
            {coordinatorLifeAreas.map((item) => (
              <NavLink
                key={item.path}
                item={item}
                isActive={isActive}
                onNavigate={handleNavigate}
              />
            ))}
          </SidebarSection>

          <SidebarSection id="platforms" title="Platforms" selectedSections={selectedSections}>
            {platformItems.map((item) => (
              <NavLink
                key={item.path}
                item={item}
                isActive={isActive}
                onNavigate={handleNavigate}
              />
            ))}
          </SidebarSection>

          <SidebarSection id="tools" title="Tools & Sync" selectedSections={selectedSections}>
            {coordinatorSyncTools.map((item) => (
              <NavLink
                key={item.path + item.label}
                item={item}
                isActive={isActive}
                onNavigate={handleNavigate}
              />
            ))}
          </SidebarSection>

          <SidebarSection
            id="account"
            title="Account"
            selectedSections={selectedSections}
            defaultOpen={false}
          >
            {coordinatorAccountItems.map((item) => (
              <NavLink
                key={item.path}
                item={item}
                isActive={isActive}
                onNavigate={handleNavigate}
              />
            ))}
            {isAdmin && (
              <>
                <div className="mx-2 my-2 h-px bg-border/40" />
                <div className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  <Shield className="h-3.5 w-3.5" />
                  Admin
                </div>
                {adminRoutes.map((item) => (
                  <NavLink
                    key={item.path}
                    item={{ label: item.title, path: item.path, icon: item.icon }}
                    isActive={isActive}
                    onNavigate={handleNavigate}
                  />
                ))}
              </>
            )}
          </SidebarSection>
        </div>
      </ScrollArea>

      <div className="shrink-0 px-4 py-3">
        <Button
          variant="ghost"
          className="h-11 w-full justify-start gap-3 rounded-xl text-[15px] font-medium text-muted-foreground hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400"
          onClick={async () => {
            const rt = getRefreshToken();
            if (rt) {
              try {
                await authApi.logout(rt);
              } catch {
                /* best-effort */
              }
            }
            clearTokens();
            navigate("/");
            handleNavigate();
          }}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <span className="font-medium">Sign Out</span>
        </Button>
      </div>
    </div>
  );

  const isVisible = open || mobileOpen;
  const dockItems = [
    ...coordinatorQuickActions.slice(0, 6).map((item) => ({
      label: item.label,
      path: item.path,
      icon: item.icon,
    })),
  ];

  return (
    <>
      <aside
        data-coordinator-sidebar
        className={cn(
          "fixed right-0 top-0 z-[70] hidden h-screen flex-col overflow-hidden lg:flex",
          "rounded-l-2xl border-l border-border/40 bg-card/98 shadow-[-4px_0_40px_-12px_rgba(15,23,42,0.18)] backdrop-blur-xl",
          "transition-transform duration-300 ease-out",
          SIDEBAR_WIDTH_CLASS,
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>

      <aside
        data-coordinator-sidebar
        className={cn(
          "fixed right-0 top-0 z-[80] flex h-screen flex-col overflow-hidden lg:hidden",
          "border-l border-border/40 bg-card shadow-2xl backdrop-blur-xl",
          "transition-transform duration-300 ease-out",
          SIDEBAR_WIDTH_CLASS,
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>

      {!isVisible && !hideMiniDock && (
        <div className="fixed right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-border/60 bg-background/95 p-2 shadow-md backdrop-blur lg:flex">
          {dockItems.map((item) => (
            <Button
              key={item.path + item.label}
              variant="ghost"
              size="icon"
              className={cn(
                "h-10 w-10 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60",
                isActive(item.path) &&
                  "bg-sky-500/12 text-sky-700 dark:text-sky-300 border border-sky-400/30"
              )}
              onClick={() => navigate(item.path)}
              title={item.label}
            >
              <item.icon className="h-5 w-5" />
            </Button>
          ))}
        </div>
      )}

      {!isVisible && !hideMiniDock && (
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-6 right-4 z-20 hidden h-11 w-11 rounded-full border-border/60 bg-background/95 shadow-md lg:flex"
          onClick={() => navigate("/search")}
          title="Search"
        >
          <Search className="h-5 w-5" />
        </Button>
      )}
    </>
  );
}
