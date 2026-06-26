import { createContext, useContext, useState, ReactNode } from "react";

interface LeftSidebarContextType {
  isOpen: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
}

const LeftSidebarContext = createContext<LeftSidebarContextType | undefined>(undefined);

export const LeftSidebarProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <LeftSidebarContext.Provider
      value={{
        isOpen,
        openSidebar: () => setIsOpen(true),
        closeSidebar: () => setIsOpen(false),
        toggleSidebar: () => setIsOpen((prev) => !prev),
      }}
    >
      {children}
    </LeftSidebarContext.Provider>
  );
};

export const useLeftSidebar = () => {
  const context = useContext(LeftSidebarContext);
  if (!context) {
    throw new Error("useLeftSidebar must be used within a LeftSidebarProvider");
  }
  return context;
};

export const useLeftSidebarOptional = () => useContext(LeftSidebarContext);
