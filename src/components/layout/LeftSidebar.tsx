import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import {
  navigationCategories,
  adminRoutes,
  navigationFeatures,
} from "@/config/routes";
import { cn } from "@/lib/utils";
import {
  Shield,
  ChevronDown,
  ChevronRight,
  X,
  LayoutDashboard,
  Building2,
  Users,
  HandHeart,
  ShoppingCart,
  TreePine,
  ArrowLeft,
  ArrowLeftToLine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

interface LeftSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// LC Platforms configuration
const jnPlatforms = [
  {
    title: "Life Coordination",
    path: "/dashboard",
    icon: LayoutDashboard,
    status: "active" as const,
    description: "Your personal dashboard",
  },
  {
    title: "Re Network",
    path: "/re-network",
    icon: Building2,
    status: "active" as const,
    description: "Professional network",
  },
  {
    title: "Crowdfunding",
    path: "/crowdfunding",
    icon: Users,
    status: "active" as const,
    description: "Fund ministry projects",
  },
  {
    title: "Out-Reach",
    path: "/outreach",
    icon: HandHeart,
    status: "coming-soon" as const,
    description: "Community outreach",
  },
  {
    title: "Commerce",
    path: "/commerce",
    icon: ShoppingCart,
    status: "coming-soon" as const,
    description: "Marketplace platform",
  },
  {
    title: "Outdoors",
    path: "/outdoors",
    icon: TreePine,
    status: "coming-soon" as const,
    description: "Outdoor activities",
  },
];

export const LeftSidebar = ({ isOpen, onClose }: LeftSidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    "LC Platforms",
  ]);

  const isActive = (path: string) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  const toggleCategory = (title: string) => {
    setExpandedCategories((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Sidebar Panel - 80% width, anchored/static */}
      <div className="fixed left-0 top-0 h-full w-[80%] bg-card z-50 shadow-2xl border-r">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-secondary">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                JN
              </span>
            </div>
            <span className="font-semibold text-foreground">
              LC Features & Platforms
            </span>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <ArrowLeftToLine className="h-5 w-5" />
            {/* <X className="h-5 w-5" /> */}
          </Button>
        </div>

        {/* Navigation Content */}
        <ScrollArea className="h-[calc(100vh-80px)]">
          <div className="p-4 space-y-2">
            {/* LC Platforms Section - Featured at Top */}
            {/* <div className="border-b border-primary/20 pb-4 mb-4">
              <button
                onClick={() => toggleCategory("LC Platforms")}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-lg transition-colors",
                  "bg-primary/10 hover:bg-primary/20 text-foreground border border-primary/20"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">&gt;&gt;</span>
                  <span className="font-bold text-primary">LC Platforms</span>
                  <span className="text-lg">&gt;&gt;</span>
                </div>
                {expandedCategories.includes("LC Platforms") ? (
                  <ChevronDown className="h-4 w-4 text-primary" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-primary" />
                )}
              </button>

              {expandedCategories.includes("LC Platforms") && (
                <div className="mt-3 space-y-1">
                  {jnPlatforms.map((platform) => (
                    <button
                      key={platform.path}
                      onClick={() => handleNavigation(platform.path)}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 rounded-lg text-sm transition-all",
                        "hover:bg-muted/80",
                        platform.status === "active"
                          ? "text-foreground hover:text-primary"
                          : "text-muted-foreground",
                        isActive(platform.path) &&
                          "bg-primary/10 text-primary border-l-2 border-primary"
                      )}
                    >
                      <platform.icon
                        className={cn(
                          "h-5 w-5",
                          platform.status === "active"
                            ? "text-primary"
                            : "text-muted-foreground"
                        )}
                      />
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{platform.title}</span>
                          {platform.status === "coming-soon" && (
                            <Badge
                              variant="outline"
                              className="text-xs py-0 px-1.5 gap-1 text-amber-600 border-amber-300 bg-amber-50"
                            >
                              <Clock className="h-2.5 w-2.5" />
                              Soon
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {platform.description}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 opacity-50" />
                    </button>
                  ))}
                </div>
              )}
            </div> */}

            {/* Other Navigation Categories */}
            <h3 className="text-base md:text-xl font-bold text-primary text-center">
              Features
            </h3>
            <div className="flex flex-row flex-wrap items-center ">
              {navigationFeatures.map((category) => {
                const hasItems = category.items.length > 0;
                const isExpanded = expandedCategories.includes(category.title);

                return (
                  <div
                    key={category.title}
                    className="border-b border-border/50 pb-2"
                  >
                    {/* Category Header */}
                    <button
                      onClick={() => {
                        if (hasItems) {
                          toggleCategory(category.title);
                        } else if (category.directLink) {
                          handleNavigation(category.directLink);
                        }
                      }}
                      className={cn(
                        "w-full flex items-center justify-between p-3 rounded-lg transition-colors",
                        "hover:bg-muted/80 text-foreground",
                        category.directLink &&
                          isActive(category.directLink) &&
                          "bg-primary/10 text-primary"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        {/* <category.icon className="h-5 w-5" /> */}
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 group-hover:border-primary transition-colors mb-1">
                          <img
                            src={category.image}
                            alt={category.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <category.icon
                              className={cn(
                                "w-4 h-4 text-white drop-shadow-lg",
                                category.iconClassName
                              )}
                            />
                          </div>
                        </div>
                        <span className="font-medium">{category.title}</span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
            <h3 className="text-base md:text-xl font-bold text-primary text-center pt-4">
              Platforms
            </h3>

            <div className="flex flex-row flex-wrap items-center">
              {navigationCategories.map((category) => {
                const hasItems = category.items.length > 0;
                const isExpanded = expandedCategories.includes(category.title);

                return (
                  <div
                    key={category.title}
                    className="border-b border-border/50 pb-2"
                  >
                    {/* Category Header */}
                    <button
                      onClick={() => {
                        if (hasItems) {
                          toggleCategory(category.title);
                        } else if (category.directLink) {
                          handleNavigation(category.directLink);
                        }
                      }}
                      className={cn(
                        "w-full flex items-center justify-between p-3 rounded-lg transition-colors",
                        "hover:bg-muted/80 text-foreground",
                        category.directLink &&
                          isActive(category.directLink) &&
                          "bg-primary/10 text-primary"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        {/* <category.icon className="h-5 w-5" /> */}
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 group-hover:border-primary transition-colors mb-1">
                          <img
                            src={category.image}
                            alt={category.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <category.icon
                              className={cn(
                                "w-4 h-4 text-white drop-shadow-lg",
                                category.iconClassName
                              )}
                            />
                          </div>
                        </div>
                        <span className="font-medium">{category.title}</span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
            {/* Admin Section */}
            {isAdmin && (
              <div className="border-t border-border pt-4 mt-4">
                <button
                  onClick={() => toggleCategory("Admin")}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-lg transition-colors",
                    "bg-primary/10 hover:bg-primary/20 text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="font-medium">Admin</span>
                  </div>
                  {expandedCategories.includes("Admin") ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>

                {expandedCategories.includes("Admin") && (
                  <div className="ml-6 mt-2 space-y-1">
                    {adminRoutes.map((item) => (
                      <button
                        key={item.path}
                        onClick={() => handleNavigation(item.path)}
                        className={cn(
                          "w-full flex items-center gap-2 p-2 rounded-md text-sm transition-colors",
                          "hover:bg-muted/80 text-muted-foreground hover:text-foreground",
                          isActive(item.path) && "bg-muted text-primary"
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </>
  );
};
