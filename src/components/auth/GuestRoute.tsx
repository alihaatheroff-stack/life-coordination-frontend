import { Navigate } from "react-router-dom";
import { isAuthenticated } from "@/lib/api";

interface Props {
  children: React.ReactNode;
}

/** Requires any valid session (guest or registered). */
export function GuestRoute({ children }: Props) {
  if (!isAuthenticated()) {
    return <Navigate to="/guest" replace />;
  }
  return <>{children}</>;
}
