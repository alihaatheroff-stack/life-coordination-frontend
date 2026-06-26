import { Link, useNavigate } from "react-router-dom";
import { useFloatingNotesOptional } from "@/components/notes/FloatingNoteContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  FileText,
  HandCoins,
  MessageCircle,
  Bell,
  ChevronDown,
  ChevronUp,
  Vote,
  NotebookPen,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState, useEffect } from "react";
import { isAuthenticated, getStoredUser, signOut, AUTH_SESSION_CHANGED } from "@/lib/api";
import { useNotificationUnreadCount } from "@/hooks/queries/useNotificationsQuery";
import { MainNavigation } from "./MainNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { MegaSearchBar } from "@/components/search/MegaSearchBar";
import { useHeaderVisibility } from "./HeaderVisibilityContext";
import { useLeftSidebarOptional } from "./LeftSidebarContext";
import { AudioTranslate } from "@/components/accessibility/AudioTranslate";

export const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const notificationCount = useNotificationUnreadCount();
  const { isHeaderVisible, setIsHeaderVisible } = useHeaderVisibility();
  const [isMainNavigationVisible, setIsMainNavigationVisible] = useState(true);
  const leftSidebar = useLeftSidebarOptional();
  const floatingNotes = useFloatingNotesOptional();

  useEffect(() => {
    checkUser();
    const onSessionChanged = () => checkUser();
    window.addEventListener(AUTH_SESSION_CHANGED, onSessionChanged);
    return () => window.removeEventListener(AUTH_SESSION_CHANGED, onSessionChanged);
  }, []);

  const checkUser = () => {
    const u = isAuthenticated() ? getStoredUser() : null;
    setUser(u);
  };

  // When header is hidden, return null (toggle is in LeftSidebarToggle)
  // if (!isHeaderVisible) {
  //   return null;
  // }

  return (
    <header
      className="border-b bg-card sticky top-0 z-50 shadow-sm"
      onClick={() => leftSidebar?.closeSidebar()}
    >
      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">
                LC
              </span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground leading-tight">
                Life Coordination
              </h1>
              <p className="text-xs text-muted-foreground">
                Value's Alignment.{" "}
              </p>
            </div>
          </Link>

          {/* Mega Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-4xl">
            <MegaSearchBar />
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-2">
            {/* Note-Sync */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex"
              onClick={() => floatingNotes ? floatingNotes.toggleQuickNote() : navigate("/note-sync")}
              title="Note-Sync"
            >
              <NotebookPen className="h-5 w-5" />
            </Button>

            {/* Tithe - Treasury/Crowdfunding */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex"
              onClick={() => navigate("/crowdfunding")}
              title="Tithe"
            >
              <HandCoins className="h-5 w-5" />
            </Button>

            {/* Sphere */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex"
              onClick={() => navigate("/messages")}
              title="Message"
            >
              <MessageCircle className="h-5 w-5" />
            </Button>

            {/* Notifications-Sync */}
            <Button
              variant="ghost"
              size="icon"
              className="relative hidden md:flex"
              title="Notifications-Sync"
              onClick={() => navigate("/notifications")}
            >
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-primary">
                  {notificationCount}
                </Badge>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex"
              onClick={() => navigate("/voting")}
              title="Voting"
            >
              <Vote className="h-5 w-5" />
            </Button>

            {/* Audio - Accessibility Feature */}
            <AudioTranslate />

            {/* Profile Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" title="Profile">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-popover">
                {user ? (
                  <>
                    <DropdownMenuItem onClick={() => navigate("/coordinator-dashboard")}>
                      My Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/balance")}>
                      Life Balance
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={async () => {
                        await signOut();
                        navigate("/");
                      }}
                    >
                      Sign Out
                    </DropdownMenuItem>
                  </>
                ) : (
                  <DropdownMenuItem onClick={() => navigate("/auth")}>
                    Sign In
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu */}
            <MobileNavigation />
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      {isMainNavigationVisible && (
        <div className="bg-muted/50 border-t">
          <div className="container mx-auto px-4 py-2">
            <MainNavigation />
          </div>
        </div>
      )}

      {/* Toggle Main Navigation Control - Center bottom of header */}
      <div className="flex justify-center absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full z-0">
        <button
          onClick={() => setIsMainNavigationVisible(!isMainNavigationVisible)}
          aria-label={isMainNavigationVisible ? "Hide Header" : "Show Header"}
          className="px-6 py-2 rounded-b-2xl text-sm flex items-center justify-between min-w-[280px] shadow-lg           
          bg-primary/80 hover:bg-primary transition-colors"
        >
          <span>
            {isMainNavigationVisible ? (
              <ChevronUp className="text-white h-4 w-4" color="#fff" />
            ) : (
              <ChevronDown className="text-white h-4 w-4" color="#fff" />
            )}
          </span>
          <span className="font-medium text-white text-xs">
            {isMainNavigationVisible ? "HIDE HEADER" : "SHOW HEADER"}
          </span>
          <span>
            {isMainNavigationVisible ? (
              <ChevronUp className="text-white h-4 w-4" color="#fff" />
            ) : (
              <ChevronDown className="text-white h-4 w-4" color="#fff" />
            )}
          </span>
        </button>
      </div>
    </header>
  );
};
