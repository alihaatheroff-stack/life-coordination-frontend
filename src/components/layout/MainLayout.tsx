import { ReactNode } from "react";
import { LeftSidebarRail, LeftSidebarToggle } from "./LeftSidebarToggle";
import { LeftSidebarProvider } from "./LeftSidebarContext";

interface MainLayoutProps {
  children: ReactNode;
  showBanner?: boolean;
  /** When true, do not wrap with LeftSidebarProvider (caller must wrap with provider). Use when Header and MainLayout are siblings. */
  skipProvider?: boolean;
}

const MainLayoutContent = ({
  children,
  showBanner = true,
}: {
  children: ReactNode;
  showBanner?: boolean;
}) => (
  <div className="min-h-screen flex flex-col">
    {showBanner && <LeftSidebarToggle />}
    {showBanner ? (
      <LeftSidebarRail className="flex flex-1 flex-col">
        <main className="flex-1">{children}</main>
      </LeftSidebarRail>
    ) : (
      <main className="flex-1">{children}</main>
    )}
  </div>
);

export const MainLayout = ({
  children,
  showBanner = true,
  skipProvider = false,
}: MainLayoutProps) => {
  const content = (
    <MainLayoutContent showBanner={showBanner}>
      {children}
    </MainLayoutContent>
  );
  if (skipProvider) {
    return content;
  }
  return <LeftSidebarProvider>{content}</LeftSidebarProvider>;
};
