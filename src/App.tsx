import { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ThemeProvider } from "@/components/ThemeProvider";
import { HeaderVisibilityProvider } from "@/components/layout/HeaderVisibilityContext";
import { JourneyGuard } from "./components/auth/JourneyGuard";
import { SupabaseAuthBridge } from "./components/auth/SupabaseAuthBridge";
import { FloatingNotesProvider } from "./components/notes/FloatingNoteContext";
import { FloatingNotesOverlay } from "./components/notes/FloatingNotesOverlay";
import { NotificationsSync } from "@/components/NotificationsSync";
import { PageSkeleton } from "@/components/PageSkeleton";
import { publicRoutes } from "./routes/publicRoutes";
import { appRoutes } from "./routes/appRoutes";
import { adminRoutes } from "./routes/adminRoutes";
import { NotFound } from "./routes/lazyPages";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="jesus-network-theme">
      <TooltipProvider>
        <HeaderVisibilityProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <SupabaseAuthBridge />
            <NotificationsSync />
            <FloatingNotesProvider>
            <FloatingNotesOverlay />
            {/* <EdgePanel /> */}
            {/* <SideMenu /> */}
            <JourneyGuard>
              <Suspense fallback={<PageSkeleton />}>
                <Routes>
                  {publicRoutes}
                  {appRoutes}
                  {adminRoutes}
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </JourneyGuard>
            </FloatingNotesProvider>
          </BrowserRouter>
        </HeaderVisibilityProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
