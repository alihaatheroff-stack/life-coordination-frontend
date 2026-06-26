import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { UserPlus, Compass } from "lucide-react";
import { toast } from "sonner";
import { ensureGuestSession } from "@/lib/api";
import { AgeGateModal, isAgeGatePassed } from "@/components/auth/AgeGateModal";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthChoiceCard } from "@/components/auth/AuthChoiceCard";
import { getContentStagger } from "@/components/registration/registrationMotion";

function getGuestErrorMessage(error: unknown): { status?: number; message: string } {
  const err = error as {
    response?: { status?: number; data?: { message?: string | string[] } };
    message?: string;
  };
  const raw = err.response?.data?.message;
  const message =
    Array.isArray(raw) ? raw.join(", ") :
    typeof raw === "string" ? raw :
    err.message ?? "Could not start guest session";
  return { status: err.response?.status, message };
}

export default function GuestLanding() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [loading, setLoading] = useState(false);
  const [ageGateOpen, setAgeGateOpen] = useState(false);

  const startGuestSession = async () => {
    setLoading(true);
    try {
      const { session, created } = await ensureGuestSession();

      if (created && session.trials_remaining === 0) {
        toast.message(
          "This is your 2nd free session this week. Ready to make it permanent?"
        );
      }

      navigate("/guest/explore");
    } catch (error: unknown) {
      const { status, message } = getGuestErrorMessage(error);
      const display = status === 403 ? "Register free to continue." : message;
      toast.error(display);
      if (status === 403) {
        navigate("/register");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleExploreAsGuest = () => {
    if (isAgeGatePassed()) {
      void startGuestSession();
    } else {
      setAgeGateOpen(true);
    }
  };

  const formStagger = getContentStagger(!!reducedMotion);

  return (
    <>
      <AuthShell
        viewKey="guest"
        title="Your people are here"
        description="Explore anonymously or create a free account to save your journey."
        footer={
          <button
            type="button"
            onClick={() => navigate("/auth")}
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Already have an account? Sign in
          </button>
        }
      >
        <motion.div
          className="flex flex-col gap-3"
          variants={formStagger}
          initial={reducedMotion ? false : "hidden"}
          animate={reducedMotion ? undefined : "show"}
        >
          <AuthChoiceCard
            index={0}
            icon={Compass}
            iconBgClass="bg-accent/12"
            iconClass="text-accent"
            title="Explore as guest"
            description="Start now — 2 free sessions per week"
            highlighted
            badge="Guest"
            loading={loading}
            disabled={loading}
            onClick={handleExploreAsGuest}
          />
          <AuthChoiceCard
            index={1}
            icon={UserPlus}
            iconBgClass="bg-primary/10"
            iconClass="text-primary"
            title="Register free"
            description="Create an account and keep your progress"
            onClick={() => navigate("/register")}
          />
        </motion.div>
      </AuthShell>

      <AgeGateModal
        open={ageGateOpen}
        onClose={() => setAgeGateOpen(false)}
        onPassed={() => {
          setAgeGateOpen(false);
          void startGuestSession();
        }}
      />
    </>
  );
}
