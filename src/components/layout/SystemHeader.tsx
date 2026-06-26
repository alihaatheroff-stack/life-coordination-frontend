import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLeftSidebarOptional } from "./LeftSidebarContext";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useFloatingNotesOptional } from "@/components/notes/FloatingNoteContext";
import { Badge } from "@/components/ui/badge";
import { getNavBadgeLabel, type ModuleStatus } from "@/constants/futureModules";
import type { LucideIcon } from "lucide-react";
import {
  Heart,
  Briefcase,
  DollarSign,
  Users,
  UserCircle,
  UserPlus,
  Scale,
  Leaf,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  BookMarked,
  Lightbulb,
  Target,
  Calendar,
  Activity,
  Mic,
  Sparkles,
  Mail,
  FileText,
  NotebookPen,
  MessageCircle,
  Bell,
  LayoutDashboard,
  Info,
  Maximize2,
  Wind,
  Clock,
} from "lucide-react";

type NavItem = { label: string; path: string; icon: LucideIcon; moduleStatus?: ModuleStatus };

const row1NavItems: NavItem[] = [
  { label: "STORY:", path: "/storytelling", icon: BookOpen },
  { label: "SPIRIT:", path: "/spirit", icon: Wind, moduleStatus: "coming-soon" },
  { label: "SOUL:", path: "/soul", icon: Heart, moduleStatus: "coming-soon" },
  { label: "BODY:", path: "/body", icon: Activity, moduleStatus: "coming-soon" },
  { label: "CAREER:", path: "/career", icon: Briefcase, moduleStatus: "early-access" },
  { label: "FINANCE:", path: "/finance", icon: DollarSign, moduleStatus: "coming-soon" },
  { label: "FAMILY", path: "/family", icon: Users, moduleStatus: "coming-soon" },
  { label: "RELATIVE:", path: "/relative", icon: UserCircle, moduleStatus: "coming-soon" },
  { label: "ACQUAINTANCE'S:", path: "/acquaintances", icon: UserPlus, moduleStatus: "coming-soon" },
  { label: "ADVOCATE", path: "/advocate", icon: Scale, moduleStatus: "coming-soon" },
  { label: "ENVIRONMENT:", path: "/environment", icon: Leaf, moduleStatus: "coming-soon" },
  { label: "LIFE SCHOOL:", path: "/life-school", icon: GraduationCap, moduleStatus: "coming-soon" },
  { label: "BIBLE:", path: "/bible", icon: BookOpen },
  { label: "ACCOUNTABILITY:", path: "/accountability", icon: ShieldCheck, moduleStatus: "coming-soon" },
  { label: "LEARN:", path: "/learn", icon: BookMarked },
  { label: "REFLECTION'S:", path: "/reflections", icon: Lightbulb, moduleStatus: "coming-soon" },
  { label: "PRACTICE'S:", path: "/practices", icon: Target, moduleStatus: "coming-soon" },
  { label: "PERIODIC'S", path: "/periodics", icon: Calendar, moduleStatus: "coming-soon" },
  { label: "BP:", path: "/bp", icon: Activity, moduleStatus: "coming-soon" },
  { label: "A-Z LIVE TESTIMONIES:", path: "/a-z-live-testimonies", icon: Mic, moduleStatus: "coming-soon" },
  { label: "AI:", path: "/ai", icon: Sparkles, moduleStatus: "coming-soon" },
  { label: "CONTACT:", path: "/contacto", icon: Mail, moduleStatus: "coming-soon" },
];

type SyncBarItem = {
  label: string;
  path: string;
  icon: LucideIcon;
  showExpand?: boolean;
};
const syncBarItems: SyncBarItem[] = [
  {
    label: "BIBLE-SYNC",
    path: "/bible-sync",
    icon: BookOpen,
    showExpand: true,
  },
  { label: "NOTE-SYNC", path: "/note-sync", icon: FileText, showExpand: true },
  {
    label: "JOURNAL-SYNC",
    path: "/journal-sync",
    icon: NotebookPen,
    showExpand: true,
  },
  {
    label: "CALENDAR-SYNC",
    path: "/calendar-sync",
    icon: Calendar,
    showExpand: true,
  },
  {
    label: "MESSAGE-SYNC",
    path: "/message-sync",
    icon: MessageCircle,
    showExpand: true,
  },
  {
    label: "NOTIFICATION-SYNC",
    path: "/notification-sync",
    icon: Bell,
    showExpand: true,
  },
  {
    label: "DASHBOARD",
    path: "/dashboard",
    icon: LayoutDashboard,
    showExpand: true,
  },
  { label: "INFO BOX", path: "/info-box", icon: Info, showExpand: false },
];

function NavRow({
  items,
  isActive,
}: {
  items: NavItem[];
  isActive: (path: string) => boolean;
}) {
  return (
    <>
      {items.map(({ label, path, icon: Icon, moduleStatus }) => {
        const active =
          isActive(path) || (path === "/overview" && isActive("/"));
        const badge = moduleStatus ? getNavBadgeLabel(moduleStatus) : undefined;
        return (
          <NavigationMenuItem key={path}>
            <Link
              to={path}
              className={cn(
                "h-10 px-2 text-sm flex items-center gap-2 rounded-md hover:bg-muted/80 transition-colors text-foreground",
                active && "text-primary bg-muted/50"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="text-xs font-medium uppercase tracking-wide">
                {label}
              </span>
              {badge && (
                <Badge
                  variant="outline"
                  className="text-[9px] py-0 px-1 gap-0.5 text-amber-600 border-amber-300/80 bg-amber-50/80 dark:bg-amber-950/30 dark:text-amber-300"
                >
                  {moduleStatus === "coming-soon" && <Clock className="h-2 w-2" />}
                  {badge}
                </Badge>
              )}
            </Link>
          </NavigationMenuItem>
        );
      })}
    </>
  );
}

export const SystemHeader = () => {
  const leftSidebar = useLeftSidebarOptional();
  const floatingNotes = useFloatingNotesOptional();
  const location = useLocation();
  const [showInfoBoxLink, setShowInfoBoxLink] = useState(true);
  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + "/");
  useEffect(() => {
    const handleHideInfoBox = () => setShowInfoBoxLink(false);
    window.addEventListener("hide-info-box", handleHideInfoBox);
    return () => window.removeEventListener("hide-info-box", handleHideInfoBox);
  }, []);
  const visibleSyncItems = showInfoBoxLink
    ? syncBarItems
    : syncBarItems.filter((item) => item.label !== "INFO BOX");

  const handleSyncItemClick = (e: React.MouseEvent, label: string) => {
    if (label === "NOTE-SYNC" && floatingNotes) {
      e.preventDefault();
      floatingNotes.toggleQuickNote();
    }
  };

  return (
    <header
      className="border-b bg-card sticky top-0 z-50 shadow-sm"
      onClick={() => leftSidebar?.closeSidebar()}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo - System */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">
                S
              </span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground leading-tight">
                System
              </h1>
            </div>
          </Link>
        </div>
      </div>

      {/* Navigation Bar - same UI as MainNavigation */}
      <div className="bg-muted/50 border-t" role="presentation">
        <div className="px-4 md:px-8 w-full">
          <NavigationMenu className="hidden lg:flex w-full flex-col gap-2">
            <NavigationMenuList className="flex-wrap justify-evenly w-full relative min-h-0">
              <NavRow items={row1NavItems} isActive={isActive} />
            </NavigationMenuList>
            <NavigationMenuViewport />
          </NavigationMenu>
        </div>
      </div>

      {/* Sync / Dashboard bar - right below nav items */}
      <div className="bg-muted/30">
        <div className="px-4 md:px-8 py-2 w-full">
          <nav className="hidden lg:flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {visibleSyncItems.map(({ label, path, icon: Icon, showExpand }) => (
              <Link
                key={path}
                to={path}
                onClick={(e) => handleSyncItemClick(e, label)}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-md px-3 hover:bg-muted/80 hover:text-foreground transition-colors",
                  label === "NOTE-SYNC" && "cursor-pointer"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="text-xs font-medium uppercase tracking-wide">
                  {label}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
