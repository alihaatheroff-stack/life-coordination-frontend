import { LeftSidebar } from "./LeftSidebar";
import { useLeftSidebar } from "./LeftSidebarContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Horizontal space reserved so the fixed rail tab does not cover page content */
export const LEFT_SIDEBAR_RAIL_CLASS = "pl-10";

export function LeftSidebarRail({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(LEFT_SIDEBAR_RAIL_CLASS, className)}>{children}</div>;
}

export const LeftSidebarToggle = () => {
  const {
    isOpen: isSidebarOpen,
    toggleSidebar,
    closeSidebar,
  } = useLeftSidebar();

  return (
    <>
      <button
        type="button"
        className={cn(
          "fixed top-1/3 z-[60]",
          "flex h-96 w-10 flex-col items-center justify-center gap-3 px-1",
          "bg-primary/80 hover:bg-primary",
          "shadow-lg backdrop-blur-sm",
          "rounded-r-full"
        )}
        style={{
          left: isSidebarOpen ? "calc(80%)" : "0",
        }}
        onClick={toggleSidebar}
        aria-label={
          isSidebarOpen
            ? "Hide all LC features and platforms"
            : "Show all LC features and platforms"
        }
      >
        {isSidebarOpen ? (
          <ChevronLeft className="h-5 w-5 text-primary-foreground" />
        ) : (
          <ChevronRight className="h-5 w-5 text-primary-foreground" />
        )}
        <span className="whitespace-nowrap text-xs font-semibold text-primary-foreground [writing-mode:vertical-rl] [transform:rotate(180deg)]">
          {isSidebarOpen
            ? "HIDE ALL LC FEATURES AND PLATFORMS"
            : "SHOW ALL LC FEATURES AND PLATFORMS"}
        </span>
        {isSidebarOpen ? (
          <ChevronLeft className="h-5 w-5 text-primary-foreground" />
        ) : (
          <ChevronRight className="h-5 w-5 text-primary-foreground" />
        )}
      </button>

      <LeftSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
    </>
  );
};
