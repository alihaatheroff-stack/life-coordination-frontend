import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { isAuthenticated } from "@/lib/api";
import { toast } from "sonner";

interface AdminRouteProps {
  children: React.ReactNode;
}

export const AdminRoute = ({ children }: AdminRouteProps) => {
  const { isAdmin } = useAuth();

  if (!isAuthenticated()) {
    return <Navigate to="/auth" replace />;
  }

  if (!isAdmin) {
    toast.error("Access denied", {
      description: "You don't have permission to access the admin area",
    });
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
