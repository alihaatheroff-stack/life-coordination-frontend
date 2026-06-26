import { ReactNode } from "react";
import { CoordinatorLayout } from "@/components/coordinator/CoordinatorLayout";
import { Footer } from "./Footer";
import { LeftSidebarProvider } from "./LeftSidebarContext";

interface PageLayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
  showJourneyNav?: boolean;
  plainWhiteBackground?: boolean;
  topBarActions?: ReactNode;
  /** @deprecated Use CoordinatorLayout props via PageLayout options instead */
  headerVariant?: "default" | "system";
}

export const PageLayout = ({
  children,
  showHeader = true,
  showFooter = true,
  showJourneyNav = true,
  plainWhiteBackground = false,
  topBarActions,
}: PageLayoutProps) => {
  if (!showHeader) {
    return (
      <LeftSidebarProvider>
        <div className="flex min-h-screen flex-col">
          <main className="flex-1">{children}</main>
          {showFooter && <Footer />}
        </div>
      </LeftSidebarProvider>
    );
  }

  return (
    <LeftSidebarProvider>
      <CoordinatorLayout
        showJourneyNav={showJourneyNav}
        plainWhiteBackground={plainWhiteBackground}
        topBarActions={topBarActions}
      >
        {children}
        {showFooter && <Footer />}
      </CoordinatorLayout>
    </LeftSidebarProvider>
  );
};
