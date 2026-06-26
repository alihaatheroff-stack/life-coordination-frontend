import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Building,
  Briefcase,
  FileText,
  ShoppingBag,
  Heart,
  Vote,
  DollarSign,
  MessageSquare,
  Sparkles,
  BookOpen,
  MessageCircle,
  Video,
  Newspaper,
  GripVertical,
  X,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

interface PlatformItem {
  id: string;
  name: string;
  path: string;
  icon: any;
  color: string;
  priority: number;
}

// All platforms in the network with default priorities
const allPlatforms: Omit<PlatformItem, "priority">[] = [
  {
    id: "system",
    name: "System",
    path: "/system",
    icon: LayoutDashboard,
    color: "bg-blue-500",
  },
  {
    id: "outdoors",
    name: "Outdoors",
    path: "/out-doors",
    icon: Calendar,
    color: "bg-green-500",
  },
  {
    id: "sphere",
    name: "Sphere",
    path: "/sphere",
    icon: Users,
    color: "bg-purple-500",
  },
  {
    id: "directory",
    name: "Directory",
    path: "/referrals",
    icon: Building,
    color: "bg-cyan-500",
  },
  {
    id: "career",
    name: "Career",
    path: "/work",
    icon: Briefcase,
    color: "bg-orange-500",
  },
  {
    id: "news",
    name: "News",
    path: "/news",
    icon: FileText,
    color: "bg-red-500",
  },
  {
    id: "shop",
    name: "Acts 4:34-35",
    path: "/shop",
    icon: ShoppingBag,
    color: "bg-pink-500",
  },
  {
    id: "soulconnect",
    name: "SoulConnect",
    path: "/soulconnect",
    icon: Heart,
    color: "bg-rose-500",
  },
  {
    id: "civic",
    name: "CivicCore",
    path: "/civic-core",
    icon: Vote,
    color: "bg-indigo-500",
  },
  {
    id: "voting",
    name: "Voting",
    path: "/voting",
    icon: Vote,
    color: "bg-indigo-600",
  },
  {
    id: "donations",
    name: "Donations",
    path: "/donations",
    icon: DollarSign,
    color: "bg-emerald-500",
  },
  {
    id: "office",
    name: "Office",
    path: "/office",
    icon: FileText,
    color: "bg-slate-500",
  },
  {
    id: "learning",
    name: "Learning",
    path: "/learn",
    icon: BookOpen,
    color: "bg-amber-500",
  },
  {
    id: "communications",
    name: "Messenger",
    path: "/messenger",
    icon: MessageSquare,
    color: "bg-violet-500",
  },
  {
    id: "ai",
    name: "AI Evolution",
    path: "/ai-evolution",
    icon: Sparkles,
    color: "bg-fuchsia-500",
  },
  {
    id: "treasury",
    name: "Treasury",
    path: "/tithings",
    icon: DollarSign,
    color: "bg-yellow-500",
  },
  {
    id: "bible",
    name: "Bible",
    path: "/bible",
    icon: BookOpen,
    color: "bg-blue-600",
  },
  {
    id: "devotionals",
    name: "Devotionals",
    path: "/step-devotionals",
    icon: Heart,
    color: "bg-pink-600",
  },
  {
    id: "groups",
    name: "Groups",
    path: "/groups",
    icon: Users,
    color: "bg-purple-600",
  },
  {
    id: "forums",
    name: "Forums",
    path: "/forums",
    icon: MessageCircle,
    color: "bg-cyan-600",
  },
  {
    id: "videos",
    name: "Videos",
    path: "/videos",
    icon: Video,
    color: "bg-red-600",
  },
  {
    id: "articles",
    name: "Articles",
    path: "/articles",
    icon: Newspaper,
    color: "bg-orange-600",
  },
  {
    id: "app-store",
    name: "App Store",
    path: "/app-store",
    icon: Sparkles,
    color: "bg-indigo-600",
  },
  {
    id: "marketplace",
    name: "Marketplace",
    path: "/marketplace",
    icon: ShoppingBag,
    color: "bg-pink-700",
  },
];

export const SideMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [platforms, setPlatforms] = useState<PlatformItem[]>([]);
  const [position, setPosition] = useState({
    x: window.innerWidth - 320,
    y: 100,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);
  const dragHandleRef = useRef<HTMLDivElement>(null);

  // Load platforms with priorities from database
  useEffect(() => {
    const loadPlatforms = async () => {
      try {
        // Fetch platform priorities from platform_rules table
        const { data: platformRules } = await supabase
          .from("platform_rules")
          .select("platform_name, priority")
          .order("priority", { ascending: false });

        // Create a map of platform priorities
        const priorityMap = new Map<string, number>();
        if (platformRules) {
          platformRules.forEach((rule) => {
            const existingPriority = priorityMap.get(
              rule.platform_name.toLowerCase()
            );
            if (!existingPriority || rule.priority > existingPriority) {
              priorityMap.set(rule.platform_name.toLowerCase(), rule.priority);
            }
          });
        }

        // Merge platforms with priorities
        const platformsWithPriority: PlatformItem[] = allPlatforms.map(
          (platform, index) => {
            const platformName = platform.name.toLowerCase();
            const priority = priorityMap.get(platformName) ?? 1000 - index; // Default priority based on order
            return { ...platform, priority };
          }
        );

        // Sort by priority (higher priority first)
        platformsWithPriority.sort((a, b) => b.priority - a.priority);
        setPlatforms(platformsWithPriority);
      } catch (error) {
        console.error("Error loading platforms:", error);
        // Fallback to default platforms with default priorities
        const defaultPlatforms: PlatformItem[] = allPlatforms.map(
          (platform, index) => ({
            ...platform,
            priority: 1000 - index,
          })
        );
        setPlatforms(defaultPlatforms);
      }
    };

    loadPlatforms();
  }, []);

  // Load saved position from localStorage
  useEffect(() => {
    const savedPosition = localStorage.getItem("sideMenuPosition");
    if (savedPosition) {
      try {
        const pos = JSON.parse(savedPosition);
        setPosition(pos);
      } catch (error) {
        console.error("Error loading saved position:", error);
      }
    }
  }, []);

  // Save position to localStorage
  useEffect(() => {
    if (position.x !== window.innerWidth - 320 || position.y !== 100) {
      localStorage.setItem("sideMenuPosition", JSON.stringify(position));
    }
  }, [position]);

  // Handle drag start
  const handleDragStart = (e: React.MouseEvent) => {
    if (!menuRef.current) return;
    const rect = menuRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsDragging(true);
  };

  // Handle drag
  const handleDrag = (e: MouseEvent) => {
    if (!isDragging) return;

    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;

    // Constrain to viewport
    const maxX = window.innerWidth - 300;
    const maxY = window.innerHeight - 100;
    const constrainedX = Math.max(0, Math.min(newX, maxX));
    const constrainedY = Math.max(0, Math.min(newY, maxY));

    setPosition({ x: constrainedX, y: constrainedY });
  };

  // Handle drag end
  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Set up drag listeners
  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleDrag);
      window.addEventListener("mouseup", handleDragEnd);
      return () => {
        window.removeEventListener("mousemove", handleDrag);
        window.removeEventListener("mouseup", handleDragEnd);
      };
    }
  }, [isDragging, dragOffset]);

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  const isActive = (path: string) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  return (
    <>
      {/* Toggle Button - Fixed position on right edge */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className={cn(
              "fixed left-0 top-1/2 -translate-y-1/2 z-[60]",
              "w-8 h-20 rounded-r-full",
              "bg-primary/80 hover:bg-primary transition-colors",
              "flex items-center justify-center",
              "shadow-lg backdrop-blur-sm",
              "border border-primary/20"
            )}
            onClick={() => setIsOpen(true)}
            whileHover={{ width: 56 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Open Platform Menu"
          >
            <Menu className="h-5 w-5 text-primary-foreground" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/10 backdrop-blur-sm z-[58]"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Side Menu - Draggable and Transparent */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed z-[59] w-[280px]"
            style={{
              left: `${position.x}px`,
              top: `0`,
              cursor: isDragging ? "grabbing" : "default",
            }}
          >
            <div
              className={cn(
                "bg-background/80 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl",
                "flex flex-col overflow-hidden",
                "ring-1 ring-black/5"
              )}
            >
              {/* Drag Handle & Header */}
              <div
                ref={dragHandleRef}
                onMouseDown={handleDragStart}
                className={cn(
                  "flex items-center justify-between p-3 border-b border-border/50",
                  "cursor-grab active:cursor-grabbing",
                  "bg-muted/30"
                )}
              >
                <div className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                  <h3 className="text-sm font-semibold text-foreground">
                    Platform Menu
                  </h3>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Platforms List - Vertical Scroll */}
              <ScrollArea className="flex-1 max-h-[88vh] overflow-y-auto">
                <div className="p-2 space-y-1">
                  {platforms.map((platform) => {
                    const Icon = platform.icon;
                    return (
                      <button
                        key={platform.id}
                        onClick={() => handleNavigate(platform.path)}
                        className={cn(
                          "w-full flex items-center gap-3 p-2.5 rounded-lg transition-all",
                          "hover:bg-muted/80 active:scale-[0.98]",
                          isActive(platform.path) &&
                            "bg-primary/10 ring-2 ring-primary/30"
                        )}
                      >
                        <div
                          className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                            platform.color,
                            "shadow-sm"
                          )}
                        >
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <p
                            className={cn(
                              "text-sm font-medium truncate",
                              isActive(platform.path) && "text-primary"
                            )}
                          >
                            {platform.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            Priority: {platform.priority}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </ScrollArea>

              {/* Footer - Platform Count */}
              <div className="p-2 border-t border-border/50 bg-muted/20">
                <p className="text-xs text-center text-muted-foreground">
                  {platforms.length} Platforms Available
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
