import { ReactNode, useState, useEffect, useCallback, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { CoordinatorSidebar, COORDINATOR_RIGHT_DOCK_PADDING_CLASS, isCoordinatorMiniDockHidden } from "./CoordinatorSidebar";
import { CoordinatorSidebarProvider } from "./CoordinatorSidebarContext";
import { Button } from "@/components/ui/button";
import { LayoutPanelLeft, Menu } from "lucide-react";
import { AudioTranslate } from "@/components/accessibility/AudioTranslate";
import { JourneyTopNav } from "@/components/journey/JourneyTopNav";
import { CoordinatorHeaderToolbar } from "@/components/coordinator/CoordinatorHeaderToolbar";
import { CoordinatorHeaderAccountActions } from "@/components/coordinator/CoordinatorHeaderAccountActions";
import { cn } from "@/lib/utils";

const SITE_TITLE = "Life Coordination";

interface CoordinatorLayoutProps {
  children: ReactNode;
  topBarActions?: ReactNode;
  title?: string;
  subtitle?: string;
  headerVariant?: "default" | "simple";
  showJourneyNav?: boolean;
  /** Pure #fff page chrome (header, nav, main) — used on Learn More pages */
  plainWhiteBackground?: boolean;
}

function LiveBadge() {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center gap-1.5 rounded-full border border-white/25",
        "bg-white/15 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/95",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)] backdrop-blur-sm"
      )}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30" />
      </span>
      Live
    </span>
  );
}

export function CoordinatorLayout({
  children,
  topBarActions,
  title = SITE_TITLE,
  subtitle = "",
  headerVariant = "simple",
  showJourneyNav = true,
  plainWhiteBackground = false,
}: CoordinatorLayoutProps) {
  const { pathname } = useLocation();
  const hideRightDock = isCoordinatorMiniDockHidden(pathname);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
    setMobileOpen(false);
  }, []);

  const openDesktopSidebar = () => setSidebarOpen(true);
  const openMobileSidebar = () => setMobileOpen(true);

  const openSidebar = useCallback(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      openDesktopSidebar();
    } else {
      openMobileSidebar();
    }
  }, []);

  const sidebarContextValue = useMemo(
    () => ({ openSidebar }),
    [openSidebar]
  );

  const isAnySidebarOpen = sidebarOpen || mobileOpen;

  useEffect(() => {
    if (!isAnySidebarOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-coordinator-sidebar]")) return;
      closeSidebar();
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSidebar();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isAnySidebarOpen, closeSidebar]);

  const showSystemLabel = headerVariant === "simple" || title === SITE_TITLE;
  const headerTitle = headerVariant === "simple" ? SITE_TITLE : title;

  return (
    <CoordinatorSidebarProvider value={sidebarContextValue}>
      <div className={cn("min-h-screen", plainWhiteBackground ? "bg-white" : "bg-background")}>
        <CoordinatorSidebar
          open={sidebarOpen}
          onOpenChange={setSidebarOpen}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
          onNavigate={closeSidebar}
        />

        {isAnySidebarOpen && (
          <div
            className="fixed inset-0 z-[65] bg-slate-900/35 backdrop-blur-[3px] transition-opacity"
            onClick={closeSidebar}
            aria-hidden="true"
          />
        )}

        <div className="flex min-h-screen flex-col">
          <header
            className={cn(
              "sticky top-0 z-50 px-4 py-3 lg:px-8",
              headerVariant === "simple"
                ? cn("border-b border-border", plainWhiteBackground ? "bg-white" : "bg-background")
                : cn(
                  "border-b border-white/10",
                  "bg-[linear-gradient(120deg,#0284c7_0%,#2563eb_42%,#4f46e5_78%,#4338ca_100%)]",
                  "dark:bg-[linear-gradient(120deg,#0369a1_0%,#1d4ed8_42%,#4338ca_78%,#3730a3_100%)]",
                  "py-4 shadow-[0_4px_24px_-4px_rgba(37,99,235,0.45)]"
                )
            )}
          >
            {headerVariant === "default" && (
              <>
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_120%_at_0%_0%,rgba(255,255,255,0.14),transparent_55%)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_100%_100%,rgba(99,102,241,0.25),transparent_50%)]"
                  aria-hidden="true"
                />
              </>
            )}

            <div className="relative flex items-center gap-3 lg:gap-5">
              <Button
                variant="outline"
                size="icon"
                className={cn(
                  "h-9 w-9 shrink-0",
                  headerVariant === "simple"
                    ? "rounded-md"
                    : cn(
                      "rounded-xl border-white/20 bg-white/10 text-white",
                      "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-md",
                      "transition-all duration-200 hover:border-white/30 hover:bg-white/20 hover:text-white"
                    )
                )}
                onClick={openSidebar}
                aria-label="Open navigation menu"
              >
                <Menu className="h-[18px] w-[18px] stroke-[2.25] lg:hidden" />
                <LayoutPanelLeft className="hidden h-[18px] w-[18px] stroke-[2.25] lg:block" />
              </Button>

              {headerVariant === "default" && (
                <div className="hidden h-8 w-px shrink-0 bg-white/20 sm:block" />
              )}

              <div className="min-w-0 flex-1">
                {headerVariant === "simple" ? (
                  <>
                    {subtitle ? (
                      <p className="text-xs text-muted-foreground">{subtitle}</p>
                    ) : null}
                    {headerTitle ? (
                      <h1 className="truncate text-lg font-bold leading-tight text-foreground">{headerTitle}</h1>
                    ) : null}
                    {showSystemLabel ? (
                      <p className="mt-0.5 text-[11px] font-medium tracking-wide text-muted-foreground">
                        V1 System
                      </p>
                    ) : null}
                  </>
                ) : (
                  <>
                    {subtitle ? (
                      <div className="mb-1 flex items-center gap-2.5">
                        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-sky-100/90 leading-none">
                          {subtitle}
                        </p>
                        <LiveBadge />
                      </div>
                    ) : null}
                    {title ? (
                      <h1
                        className={cn(
                          "truncate font-display text-[1.65rem] font-semibold leading-[1.1] tracking-[-0.02em] text-white",
                          "lg:text-[2rem]",
                          "drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
                        )}
                      >
                        {title}
                      </h1>
                    ) : null}
                    {showSystemLabel ? (
                      <p className="mt-0.5 text-[11px] font-medium tracking-wide text-sky-100/80">V1 System</p>
                    ) : null}
                  </>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <CoordinatorHeaderToolbar headerVariant={headerVariant} />
                <div
                  className={cn(
                    "hidden h-7 w-px shrink-0 sm:block",
                    headerVariant === "simple" ? "bg-border" : "bg-white/25"
                  )}
                  aria-hidden="true"
                />
                <AudioTranslate variant={headerVariant === "simple" ? "default" : "header"} />
                {topBarActions ? (
                  <>
                    <div
                      className={cn(
                        "hidden h-7 w-px shrink-0 sm:block",
                        headerVariant === "simple" ? "bg-border" : "bg-white/25"
                      )}
                      aria-hidden="true"
                    />
                    <div className="flex items-center">{topBarActions}</div>
                  </>
                ) : null}
                <CoordinatorHeaderAccountActions headerVariant={headerVariant} />
              </div>
            </div>
          </header>

          {showJourneyNav && <JourneyTopNav plainWhite={plainWhiteBackground} />}

          <main
            className={cn(
              "flex-1",
              plainWhiteBackground && "bg-white",
              !hideRightDock && COORDINATOR_RIGHT_DOCK_PADDING_CLASS
            )}
          >
            {children}
          </main>
        </div>
      </div>
    </CoordinatorSidebarProvider>
  );
}
