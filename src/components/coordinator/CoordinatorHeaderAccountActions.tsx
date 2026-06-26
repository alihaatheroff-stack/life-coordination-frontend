import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CoordinatorUserMenu } from "@/components/coordinator/CoordinatorUserMenu";
import { useAuth } from "@/hooks/useAuth";

type CoordinatorHeaderAccountActionsProps = {
  headerVariant?: "default" | "simple";
};

export function CoordinatorHeaderAccountActions({
  headerVariant = "simple",
}: CoordinatorHeaderAccountActionsProps) {
  const navigate = useNavigate();
  const { isAuthenticated, isGuest } = useAuth();
  const isRegistered = isAuthenticated && !isGuest;

  if (isRegistered) {
    return <CoordinatorUserMenu headerVariant={headerVariant} />;
  }

  if (isGuest) {
    return (
      <Button onClick={() => navigate("/register")} size="sm">
        Complete signup
      </Button>
    );
  }

  return (
    <Button onClick={() => navigate("/auth")} size="sm">
      Get Started
    </Button>
  );
}
