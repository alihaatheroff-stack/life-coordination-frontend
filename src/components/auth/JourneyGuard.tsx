import { ReactNode } from "react";

interface JourneyGuardProps {
  children: ReactNode;
}

/** Journey check disabled for now — re-enable via GET /journey when backend adds it */
export const JourneyGuard = ({ children }: JourneyGuardProps) => {
  return <>{children}</>;
};
