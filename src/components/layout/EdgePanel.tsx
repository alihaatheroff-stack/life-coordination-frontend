import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";
import {
  LayoutDashboard, Calendar, Users, BookOpen, Building, Briefcase,
  FileText, ShoppingBag, Heart, Vote, DollarSign, MessageSquare,
  Sparkles, Shield, ChevronRight, ChevronLeft, GripVertical, Settings,
  X, Check, StickyNote, CalendarDays, Bell, Search, Smartphone
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PlatformItem {
  id: string;
  name: string;
  path: string;
  icon: any;
  color: string;
}

const defaultPlatforms: PlatformItem[] = [
  { id: "system", name: "System", path: "/system", icon: LayoutDashboard, color: "bg-blue-500" },
  { id: "outdoors", name: "Outdoors", path: "/out-doors", icon: Calendar, color: "bg-green-500" },
  { id: "sphere", name: "Sphere", path: "/sphere", icon: Users, color: "bg-purple-500" },
  { id: "directory", name: "Directory", path: "/referrals", icon: Building, color: "bg-cyan-500" },
  { id: "career", name: "Career", path: "/work", icon: Briefcase, color: "bg-orange-500" },
  { id: "news", name: "News", path: "/news", icon: FileText, color: "bg-red-500" },
  { id: "shop", name: "Acts 4:34-35", path: "/shop", icon: ShoppingBag, color: "bg-pink-500" },
  { id: "soulconnect", name: "SoulConnect", path: "/soulconnect", icon: Heart, color: "bg-rose-500" },
  { id: "civic", name: "Civic", path: "/civic-core", icon: Vote, color: "bg-indigo-500" },
  { id: "donations", name: "Donations", path: "/donations", icon: DollarSign, color: "bg-emerald-500" },
  { id: "office", name: "Office", path: "/drive", icon: FileText, color: "bg-slate-500" },
  { id: "learning", name: "Learning", path: "/learn", icon: BookOpen, color: "bg-amber-500" },
  { id: "communications", name: "Comms", path: "/messenger", icon: MessageSquare, color: "bg-violet-500" },
  { id: "ai", name: "AI Evolution", path: "/ai-evolution", icon: Sparkles, color: "bg-fuchsia-500" },
  { id: "treasury", name: "Treasury", path: "/tithings", icon: DollarSign, color: "bg-yellow-500" },
];

export const EdgePanel = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [phoneSearch, setPhoneSearch] = useState("");
  const [platforms, setPlatforms] = useState<PlatformItem[]>(() => {
    const saved = localStorage.getItem("edgePanelPlatforms");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Restore icon components from defaultPlatforms (icons can't be serialized)
        const platformMap = new Map(defaultPlatforms.map(p => [p.id, p]));
        const restoredPlatforms = parsed
          .filter((p: PlatformItem) => platformMap.has(p.id))
          .map((p: PlatformItem) => ({
            ...platformMap.get(p.id)!,
            // Keep saved order but restore icon from defaults
          }));
        // Add any new platforms that weren't in saved data
        const savedIds = new Set(parsed.map((p: PlatformItem) => p.id));
        const newPlatforms = defaultPlatforms.filter(p => !savedIds.has(p.id));
        return [...restoredPlatforms, ...newPlatforms];
      } catch {
        return defaultPlatforms;
      }
    }
    return defaultPlatforms;
  });

  useEffect(() => {
    localStorage.setItem("edgePanelPlatforms", JSON.stringify(platforms));
  }, [platforms]);

  const handleNavigate = (path: string) => {
    if (!isEditing) {
      navigate(path);
      setIsOpen(false);
    }
  };

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsOpen(false);
    }
  };

  const handlePhoneSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(phoneSearch)}&type=phone`);
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Edge Handle - Always visible */}
      <motion.button
        className={cn(
          "fixed left-0 top-1/2 -translate-y-1/2 z-[60]",
          "w-3 h-24 rounded-r-full",
          "bg-primary/80 hover:bg-primary transition-colors",
          "flex items-center justify-center",
          "shadow-lg backdrop-blur-sm",
          isOpen && "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(true)}
        whileHover={{ width: 16 }}
        whileTap={{ scale: 0.95 }}
      >
        <ChevronRight className="h-3 w-3 text-primary-foreground" />
      </motion.button>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[59]"
            onClick={() => {
              if (!isEditing) setIsOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Edge Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-0 top-0 bottom-0 w-[180px] bg-background/95 backdrop-blur-md border-r shadow-2xl z-[60] flex flex-col"
          >
            {/* Header with Close & Edit */}
            <div className="p-2 border-b flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setIsOpen(false)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant={isEditing ? "default" : "ghost"}
                size="icon"
                className="h-7 w-7"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? <Check className="h-4 w-4" /> : <Settings className="h-4 w-4" />}
              </Button>
            </div>

            {/* Header Icons Row */}
            <div className="px-2 py-2 border-b">
              <div className="flex items-center justify-between gap-1">
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleNavigate('/note-sync')}
                    >
                      <StickyNote className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">Note-Sync</TooltipContent>
                </Tooltip>
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleNavigate('/calendar-sync')}
                    >
                      <CalendarDays className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">Calendar-Sync</TooltipContent>
                </Tooltip>
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleNavigate('/sphere')}
                    >
                      <Users className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">Sphere</TooltipContent>
                </Tooltip>
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 relative"
                      onClick={() => handleNavigate('/notifications')}
                    >
                      <Bell className="h-4 w-4" />
                      <span className="absolute -top-0.5 -right-0.5 h-3 w-3 bg-destructive rounded-full text-[8px] text-white flex items-center justify-center">
                        3
                      </span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">Notifications</TooltipContent>
                </Tooltip>
              </div>
            </div>

            {/* Stacked Search Bars */}
            <div className="px-2 py-2 border-b space-y-2">
              {/* Phone Search */}
              <form onSubmit={handlePhoneSearch}>
                <div className="relative">
                  <Smartphone className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Phone search..."
                    value={phoneSearch}
                    onChange={(e) => setPhoneSearch(e.target.value)}
                    className="h-8 pl-7 pr-2 text-xs"
                  />
                </div>
              </form>
              {/* General Search */}
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-8 pl-7 pr-2 text-xs"
                  />
                </div>
              </form>
            </div>

            {/* Platforms List - 2 Column Grid */}
            <ScrollArea className="flex-1 py-2">
              {isEditing ? (
                <Reorder.Group
                  axis="y"
                  values={platforms}
                  onReorder={setPlatforms}
                  className="grid grid-cols-2 gap-1 px-2"
                >
                  {platforms.map((platform) => (
                    <Reorder.Item
                      key={platform.id}
                      value={platform}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      <div className="flex flex-col items-center gap-1 p-1.5 rounded-lg bg-muted/50 border border-dashed border-border">
                        <GripVertical className="h-2.5 w-2.5 text-muted-foreground" />
                        <div className={cn(
                          "w-9 h-9 rounded-xl flex items-center justify-center",
                          platform.color
                        )}>
                          <platform.icon className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-[8px] text-center font-medium truncate w-full leading-tight">
                          {platform.name}
                        </span>
                      </div>
                    </Reorder.Item>
                  ))}
                </Reorder.Group>
              ) : (
                <div className="grid grid-cols-2 gap-1 px-2">
                  {platforms.map((platform) => (
                    <Tooltip key={platform.id} delayDuration={0}>
                      <TooltipTrigger asChild>
                        <button
                          onClick={() => handleNavigate(platform.path)}
                          className={cn(
                            "flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all",
                            "hover:bg-muted/80",
                            isActive(platform.path) && "bg-primary/10 ring-2 ring-primary/50"
                          )}
                        >
                          <div className={cn(
                            "w-9 h-9 rounded-xl flex items-center justify-center transition-transform hover:scale-110",
                            platform.color,
                            isActive(platform.path) && "ring-2 ring-primary ring-offset-1 ring-offset-background"
                          )}>
                            <platform.icon className="h-4 w-4 text-white" />
                          </div>
                          <span className={cn(
                            "text-[8px] text-center font-medium truncate w-full leading-tight",
                            isActive(platform.path) && "text-primary font-semibold"
                          )}>
                            {platform.name}
                          </span>
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="z-[70]">
                        {platform.name}
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              )}
            </ScrollArea>

            {/* Footer hint */}
            {isEditing && (
              <div className="p-2 border-t">
                <p className="text-[9px] text-center text-muted-foreground">
                  Drag to reorder
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};