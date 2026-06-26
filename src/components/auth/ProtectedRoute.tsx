import { Navigate } from "react-router-dom";
import { isAuthenticated } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";

interface Props {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: Props) {
  const { isGuest } = useAuth();

  if (!isAuthenticated()) {
    return <Navigate to="/auth" replace />;
  }

  if (isGuest) {
    return <Navigate to="/guest/explore" replace />;
  }

  return <>{children}</>;
}
