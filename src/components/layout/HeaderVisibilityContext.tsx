import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface HeaderVisibilityContextType {
  isHeaderVisible: boolean;
  setIsHeaderVisible: (visible: boolean) => void;
}

const HeaderVisibilityContext = createContext<HeaderVisibilityContextType | undefined>(undefined);

export const HeaderVisibilityProvider = ({ children }: { children: ReactNode }) => {
  const [isHeaderVisible, setIsHeaderVisible] = useState(() => {
    const saved = localStorage.getItem("headerVisible");
    return saved !== null ? saved === "true" : true;
  });

  useEffect(() => {
    localStorage.setItem("headerVisible", String(isHeaderVisible));
  }, [isHeaderVisible]);

  return (
    <HeaderVisibilityContext.Provider value={{ isHeaderVisible, setIsHeaderVisible }}>
      {children}
    </HeaderVisibilityContext.Provider>
  );
};

export const useHeaderVisibility = () => {
  const context = useContext(HeaderVisibilityContext);
  if (!context) {
    throw new Error("useHeaderVisibility must be used within a HeaderVisibilityProvider");
  }
  return context;
};
