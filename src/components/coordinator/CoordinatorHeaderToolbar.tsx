import { type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Heart, LayoutDashboard, MessageCircle, Newspaper, User, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useNotificationUnreadCount } from "@/hooks/queries/useNotificationsQuery";
import { cn } from "@/lib/utils";

type CoordinatorHeaderToolbarProps = {
  headerVariant?: "default" | "simple";
};

function HeaderIconButton({
  label,
  onClick,
  headerVariant = "simple",
  children,
}: {
  label: string;
  onClick: () => void;
  headerVariant?: "default" | "simple";
  children: ReactNode;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "h-9 w-9 shrink-0 rounded-md",
        headerVariant === "simple"
          ? "text-muted-foreground hover:bg-muted hover:text-foreground"
          : "text-white/90 hover:bg-white/15 hover:text-white"
      )}
    >
      {children}
    </Button>
  );
}

export function CoordinatorHeaderToolbar({ headerVariant = "simple" }: CoordinatorHeaderToolbarProps) {
  const navigate = useNavigate();
  const { isAuthenticated, isGuest } = useAuth();
  const notificationCount = useNotificationUnreadCount();
  const isRegistered = isAuthenticated && !isGuest;

  const goProfile = () => {
    if (isRegistered) {
      navigate("/my-profile");
      return;
    }
    navigate("/auth");
  };

  const goDashboard = () => {
    if (isRegistered) {
      navigate("/coordinator-dashboard");
      return;
    }
    navigate("/guest");
  };

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <HeaderIconButton
        label="Connect"
        headerVariant={headerVariant}
        onClick={() => navigate("/random-chat")}
      >
        <Video className="h-[18px] w-[18px]" />
      </HeaderIconButton>

      <HeaderIconButton
        label="Notifications"
        headerVariant={headerVariant}
        onClick={() => navigate("/notifications")}
      >
        <span className="relative inline-flex">
          <Bell className="h-[18px] w-[18px]" />
          {notificationCount > 0 && (
            <span
              className={cn(
                "absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold",
                headerVariant === "simple"
                  ? "bg-primary text-primary-foreground"
                  : "bg-white text-[#3F3697]"
              )}
            >
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          )}
        </span>
      </HeaderIconButton>

      <HeaderIconButton
        label="Messages"
        headerVariant={headerVariant}
        onClick={() => navigate("/messages")}
      >
        <MessageCircle className="h-[18px] w-[18px]" />
      </HeaderIconButton>

      <HeaderIconButton
        label="LC News & Updates"
        headerVariant={headerVariant}
        onClick={() => navigate("/news")}
      >
        <Newspaper className="h-[18px] w-[18px]" />
      </HeaderIconButton>

      <HeaderIconButton label="Profile" headerVariant={headerVariant} onClick={goProfile}>
        <User className="h-[18px] w-[18px]" />
      </HeaderIconButton>

      <HeaderIconButton label="Dashboard" headerVariant={headerVariant} onClick={goDashboard}>
        <LayoutDashboard className="h-[18px] w-[18px]" />
      </HeaderIconButton>

      <HeaderIconButton
        label="Favorites"
        headerVariant={headerVariant}
        onClick={() => navigate(isRegistered ? "/dashboard" : "/auth")}
      >
        <Heart className="h-[18px] w-[18px]" />
      </HeaderIconButton>
    </div>
  );
}
