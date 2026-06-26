import { createContext, useContext } from "react";

interface CoordinatorSidebarContextType {
  openSidebar: () => void;
}

const CoordinatorSidebarContext = createContext<
  CoordinatorSidebarContextType | undefined
>(undefined);

export const CoordinatorSidebarProvider = CoordinatorSidebarContext.Provider;

export const useCoordinatorSidebar = () => {
  const context = useContext(CoordinatorSidebarContext);
  if (!context) {
    throw new Error("useCoordinatorSidebar must be used within CoordinatorLayout");
  }
  return context;
};

export const useCoordinatorSidebarOptional = () =>
  useContext(CoordinatorSidebarContext);
