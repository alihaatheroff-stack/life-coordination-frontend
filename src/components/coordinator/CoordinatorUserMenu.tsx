import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, Mail, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { profileApi, signOut } from "@/lib/api";
import { cn } from "@/lib/utils";

function getInitials(name: string | null, email: string | null): string {
  if (name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
  if (email) return email.charAt(0).toUpperCase();
  return "?";
}

type CoordinatorUserMenuProps = {
  headerVariant?: "default" | "simple";
};

export function CoordinatorUserMenu({ headerVariant = "default" }: CoordinatorUserMenuProps) {
  const navigate = useNavigate();
  const { email } = useAuth();
  const [profileName, setProfileName] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    profileApi
      .get()
      .then(({ data }) => {
        if (cancelled) return;
        const name = (data.displayName ?? data.name)?.trim();
        if (name) setProfileName(name);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const initials = getInitials(profileName, email);
  const showNameOnTrigger = !!profileName;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={cn(
            "h-9 font-medium transition-all duration-200",
            headerVariant === "simple"
              ? cn(
                  "rounded-full border-border bg-background p-0 text-foreground",
                  "hover:bg-muted hover:text-foreground",
                  "data-[state=open]:bg-muted",
                  showNameOnTrigger ? "gap-2 pl-1.5 pr-2.5" : "w-9"
                )
              : cn(
                  "rounded-full border-white/25 bg-white/10 text-white",
                  "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(0,0,0,0.12)] backdrop-blur-md",
                  "hover:border-white/40 hover:bg-white/20 hover:text-white",
                  "data-[state=open]:border-white/40 data-[state=open]:bg-white/20",
                  showNameOnTrigger ? "gap-2 pl-1.5 pr-2.5" : "w-9 rounded-full p-0"
                )
          )}
          aria-label={showNameOnTrigger ? profileName! : "Account menu"}
        >
          <Avatar
            className={cn(
              showNameOnTrigger ? "h-6 w-6" : "h-7 w-7",
              headerVariant === "simple" ? "border border-border" : "border border-white/30"
            )}
          >
            <AvatarFallback className="bg-gradient-to-br from-sky-400 to-indigo-500 text-[10px] font-bold text-white">
              {initials}
            </AvatarFallback>
          </Avatar>
          {showNameOnTrigger && (
            <>
              <span className="max-w-[120px] truncate text-sm font-semibold">{profileName}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className={cn(
          "w-72 max-w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border/60 p-0",
          "bg-popover/95 shadow-[0_22px_60px_-16px_rgba(15,23,42,0.28)] backdrop-blur-xl",
          "dark:border-white/10 dark:bg-slate-900/95"
        )}
      >
        {/* Profile header */}
        <div className="relative overflow-hidden border-b border-border/50 px-4 pb-4 pt-4">
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/[0.12] via-indigo-500/[0.08] to-violet-500/[0.06]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-sky-400/10 blur-2xl"
            aria-hidden
          />

          <div className="relative flex items-center gap-3">
            <Avatar className="h-12 w-12 shrink-0 shadow-lg ring-2 ring-background">
              <AvatarFallback className="bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-bold text-white">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-base font-semibold tracking-tight text-foreground">
                {profileName ?? "My account"}
              </p>
              {email && (
                <div className="mt-1.5 flex items-start gap-1.5 rounded-lg bg-muted/50 px-2 py-1.5 dark:bg-white/5">
                  <Mail className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground" />
                  <p className="break-all text-[11px] leading-relaxed text-muted-foreground">
                    {email}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-1 p-2">
          <DropdownMenuItem
            onClick={() => navigate("/my-profile")}
            className={cn(
              "group cursor-pointer gap-3 rounded-xl px-3 py-2.5",
              "focus:bg-sky-50 dark:focus:bg-sky-950/40"
            )}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/15 to-indigo-500/15 text-sky-600 transition-transform group-hover:scale-105 dark:text-sky-400">
              <User className="h-4 w-4" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-semibold text-foreground">Profile</span>
              <span className="text-xs text-muted-foreground">View & edit your account</span>
            </span>
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={handleSignOut}
            className={cn(
              "group cursor-pointer gap-3 rounded-xl px-3 py-2.5",
              "focus:bg-red-50 dark:focus:bg-red-950/30"
            )}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-600 transition-transform group-hover:scale-105 dark:text-red-400">
              <LogOut className="h-4 w-4" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-semibold text-red-600 dark:text-red-400">Sign out</span>
              <span className="text-xs text-muted-foreground">End your session safely</span>
            </span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
