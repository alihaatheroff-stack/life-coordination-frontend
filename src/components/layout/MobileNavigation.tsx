import { Link, useLocation, useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { 
  Menu, Search, ChevronDown, Shield, FileText, CalendarDays, 
  MessageCircle, Bell, Smartphone, Globe, Users, Briefcase,
  MessageSquare, Landmark, Building2, Brain, TreePine, BookOpen,
  ShoppingBag, Vote, Newspaper, AppWindow, Banknote, Crown
} from "lucide-react";
import { navigationCategories, quickAccessRoutes, adminRoutes } from "@/config/routes";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

// Platform icons for mobile navigation
const platformIcons = [
  { icon: Globe, label: "System", path: "/system" },
  { icon: TreePine, label: "Outdoors", path: "/outdoors" },
  { icon: Users, label: "Sphere", path: "/sphere" },
  { icon: Building2, label: "Directory", path: "/referrals" },
  { icon: Briefcase, label: "Career", path: "/work" },
  { icon: MessageSquare, label: "Communications", path: "/communications" },
  { icon: Brain, label: "AI Evolution", path: "/ai-evolution" },
  { icon: Landmark, label: "Treasury", path: "/treasury" },
  { icon: Crown, label: "B.O.D.", path: "/board-of-directors" },
  { icon: BookOpen, label: "Learning", path: "/learn" },
  { icon: Newspaper, label: "News", path: "/news" },
  { icon: AppWindow, label: "App Store", path: "/app-store" },
  { icon: Vote, label: "Voting", path: "/voting" },
  { icon: ShoppingBag, label: "Acts 4:34-35", path: "/shop" },
  { icon: Banknote, label: "FinTech", path: "/fintech" },
];

export const MobileNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [openCategories, setOpenCategories] = useState<string[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const toggleCategory = (title: string) => {
    setOpenCategories(prev => 
      prev.includes(title) 
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  const handleLinkClick = () => {
    setSheetOpen(false);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSheetOpen(false);
    }
  };

  return (
    <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] p-0 bg-card">
        <div className="flex flex-col h-full">
          {/* Header with Sync Icons */}
          <div className="p-4 border-b bg-muted/30">
            <h2 className="text-lg font-bold text-foreground mb-3">Life Coordination</h2>
            
            {/* Sync Icons Row */}
            <div className="flex items-center justify-between mb-4 p-2 bg-card rounded-lg">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => { navigate("/note-sync"); handleLinkClick(); }}
                className="h-10 w-10"
                title="Note-Sync"
              >
                <FileText className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => { navigate("/calendar-sync"); handleLinkClick(); }}
                className="h-10 w-10"
                title="Calendar-Sync"
              >
                <CalendarDays className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => { navigate("/sphere"); handleLinkClick(); }}
                className="h-10 w-10"
                title="Sphere"
              >
                <MessageCircle className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => { navigate("/messages"); handleLinkClick(); }}
                className="h-10 w-10 relative"
                title="Notifications"
              >
                <Bell className="h-5 w-5" />
              </Button>
            </div>

            {/* Search Bars Stacked */}
            <div className="space-y-2">
              {/* Phone Search */}
              <div className="relative">
                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by phone..." 
                  className="pl-10 bg-background"
                />
              </div>
              
              {/* Main Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search platforms..." 
                  className="pl-10 bg-background"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
            </div>
          </div>

          <ScrollArea className="flex-1">
            {/* Platform Icons Grid */}
            <div className="p-4 border-b">
              <p className="text-xs font-semibold text-muted-foreground mb-3">PLATFORMS</p>
              <div className="space-y-1">
                {platformIcons.map((platform) => (
                  <Link
                    key={platform.path}
                    to={platform.path}
                    onClick={handleLinkClick}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg transition-colors",
                      isActive(platform.path) 
                        ? "bg-primary/10 text-primary" 
                        : "hover:bg-accent"
                    )}
                  >
                    <platform.icon className="h-5 w-5" />
                    <span className="font-medium text-sm">{platform.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Separator />

            {/* Quick Access */}
            <div className="p-4 border-b">
              <p className="text-xs font-semibold text-muted-foreground mb-2">QUICK ACCESS</p>
              <div className="grid grid-cols-2 gap-2">
                {quickAccessRoutes.map((route) => (
                  <Link
                    key={route.path}
                    to={route.path}
                    onClick={handleLinkClick}
                    className={cn(
                      "flex flex-col items-center gap-1 p-3 rounded-md transition-colors",
                      isActive(route.path) 
                        ? "bg-primary/10 text-primary" 
                        : "bg-muted/50 hover:bg-accent"
                    )}
                  >
                    <route.icon className="h-5 w-5" />
                    <span className="text-xs font-medium">{route.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Expandable Categories */}
            <div className="p-4 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground mb-2">MORE</p>
              {navigationCategories.map((category) => (
                <Collapsible
                  key={category.title}
                  open={openCategories.includes(category.title)}
                  onOpenChange={() => toggleCategory(category.title)}
                >
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-md hover:bg-accent transition-colors">
                    <div className="flex items-center gap-2">
                      <category.icon className={cn("h-4 w-4", category.iconClassName)} />
                      <span className="font-medium">{category.title}</span>
                    </div>
                    <ChevronDown className={cn(
                      "h-4 w-4 transition-transform",
                      openCategories.includes(category.title) && "rotate-180"
                    )} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-1">
                    <div className="pl-6 space-y-1">
                      {category.featured?.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={handleLinkClick}
                          className={cn(
                            "flex items-center gap-2 p-2 rounded-md text-sm transition-colors",
                            isActive(item.path)
                              ? "bg-primary/10 text-primary font-medium"
                              : "hover:bg-accent"
                          )}
                        >
                          {item.icon && <item.icon className="h-4 w-4" />}
                          {item.title}
                        </Link>
                      ))}
                      {category.items.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={handleLinkClick}
                          className={cn(
                            "flex items-center gap-2 p-2 rounded-md text-sm transition-colors",
                            isActive(item.path)
                              ? "bg-primary/10 text-primary font-medium"
                              : "hover:bg-accent"
                          )}
                        >
                          {item.icon && <item.icon className="h-4 w-4" />}
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ))}

              {/* Admin Section */}
              {isAdmin && (
                <Collapsible
                  open={openCategories.includes('admin')}
                  onOpenChange={() => toggleCategory('admin')}
                >
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-primary" />
                      <span className="font-medium text-primary">Admin</span>
                    </div>
                    <ChevronDown className={cn(
                      "h-4 w-4 transition-transform",
                      openCategories.includes('admin') && "rotate-180"
                    )} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-1">
                    <div className="pl-6 space-y-1">
                      {adminRoutes.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={handleLinkClick}
                          className={cn(
                            "flex items-center gap-2 p-2 rounded-md text-sm transition-colors",
                            isActive(item.path)
                              ? "bg-primary/10 text-primary font-medium"
                              : "hover:bg-accent"
                          )}
                        >
                          <item.icon className="h-4 w-4" />
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              )}
            </div>
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
};
