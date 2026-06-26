import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  LogIn,
  UserPlus,
  KeyRound,
  ArrowLeft,
  Lock,
  Compass,
  Loader2,
} from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthChoiceCard } from "@/components/auth/AuthChoiceCard";
import { GoogleSignInButton, isGoogleSignInEnabled } from "@/components/auth/GoogleSignInButton";
import { authApi, saveTokens, isAuthenticated } from "@/lib/api";
import { getContentStagger, getFadeUp } from "@/components/registration/registrationMotion";

const AUTH_INPUT_CLASS = "h-12";

function AuthHeaderIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/10">
      {children}
    </div>
  );
}

const Auth = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const reducedMotion = useReducedMotion();
  const mode = searchParams.get("mode");
  const resetToken = searchParams.get("token");
  const [view, setView] = useState<
    "choice" | "signin" | "forgot-password" | "reset-password"
  >(() => {
    if (resetToken && mode === "reset") return "reset-password";
    if (mode === "signin") return "signin";
    return "choice";
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/", { replace: true });
      return;
    }
    if (resetToken && mode === "reset") {
      setView("reset-password");
      return;
    }
    if (mode === "signin") {
      setView("signin");
    }
  }, [navigate, mode, resetToken]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authApi.login(email, password);
      saveTokens(data.access_token, data.refresh_token, data.user);
      toast.success("Welcome back!");
      navigate("/");
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      const msg = err.response?.data?.message ?? err.message;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    setLoading(true);
    try {
      await authApi.forgotPassword(email);
      toast.success("If that email exists, a reset link was sent.");
      setView("signin");
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      const msg = err.response?.data?.message ?? err.message;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    const token = searchParams.get("token") ?? "";
    if (!token) {
      toast.error("Reset token missing — please use the link from your email");
      return;
    }
    setLoading(true);
    try {
      await authApi.resetPassword(token, password);
      toast.success("Password updated! You can now sign in.");
      setPassword("");
      setConfirmPassword("");
      navigate("/auth", { replace: true });
      setView("signin");
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      const msg = err.response?.data?.message ?? err.message;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const backButton = (target: "choice" | "signin" = "choice") => (
    <Button
      type="button"
      variant="ghost"
      className="group -ml-2 h-8 gap-1.5 rounded-lg px-2 text-sm font-normal text-muted-foreground transition-all hover:!bg-primary/5 hover:!text-primary"
      onClick={() => setView(target)}
    >
      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
      Back
    </Button>
  );

  const registerFooter = (
    <p className="text-sm text-muted-foreground">
      Don&apos;t have an account?{" "}
      <button
        type="button"
        onClick={() => navigate("/register")}
        className="font-medium text-primary transition-colors hover:underline"
      >
        Register free
      </button>
    </p>
  );

  const formStagger = getContentStagger(!!reducedMotion);
  const fadeUp = getFadeUp(!!reducedMotion);

  if (view === "reset-password") {
    return (
      <AuthShell
        viewKey="reset-password"
        maxWidth="md"
        align="start"
        showHeaderDivider
        title="Set new password"
        description="Choose a strong password for your account"
        headerIcon={
          <AuthHeaderIcon>
            <Lock className="h-5 w-5 text-primary" strokeWidth={2} />
          </AuthHeaderIcon>
        }
      >
        <form onSubmit={handleResetPassword}>
          <motion.div
            className="space-y-4"
            variants={formStagger}
            initial={reducedMotion ? false : "hidden"}
            animate={reducedMotion ? undefined : "show"}
          >
            <motion.div className="space-y-2" variants={fadeUp}>
              <Label htmlFor="new-password">New password</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="Min 8 characters"
                className={AUTH_INPUT_CLASS}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </motion.div>
            <motion.div className="space-y-2" variants={fadeUp}>
              <Label htmlFor="confirm-password">Confirm password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Repeat password"
                className={AUTH_INPUT_CLASS}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <Button type="submit" className="h-12 w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating…
                  </>
                ) : (
                  <>
                    <Lock className="mr-2 h-4 w-4" />
                    Update password
                  </>
                )}
              </Button>
            </motion.div>
          </motion.div>
        </form>
      </AuthShell>
    );
  }

  if (view === "choice") {
    return (
      <AuthShell
        viewKey="choice"
        title="Begin your journey"
        description="Register free, sign in, or explore anonymously."
        footer={
          <button
            type="button"
            onClick={() => setView("forgot-password")}
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Forgot password?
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
            icon={UserPlus}
            iconBgClass="bg-primary/10"
            iconClass="text-primary"
            title="Register"
            description="Create a free account and save your journey"
            highlighted
            badge="Free"
            onClick={() => navigate("/register")}
          />
          <AuthChoiceCard
            index={1}
            icon={LogIn}
            iconBgClass="bg-[hsl(var(--sanctuary-teal))]/12"
            iconClass="text-[hsl(var(--sanctuary-teal))]"
            title="Sign in"
            description="Access your existing account"
            onClick={() => setView("signin")}
          />
          <AuthChoiceCard
            index={2}
            icon={Compass}
            iconBgClass="bg-accent/12"
            iconClass="text-accent"
            title="Explore as guest"
            description="2 free sessions per week — no account needed"
            onClick={() => navigate("/guest")}
          />
          {isGoogleSignInEnabled && (
            <motion.div variants={fadeUp}>
              <GoogleSignInButton disabled={loading} onLoadingChange={setLoading} />
            </motion.div>
          )}
        </motion.div>
      </AuthShell>
    );
  }

  if (view === "forgot-password") {
    return (
      <AuthShell
        viewKey="forgot-password"
        maxWidth="md"
        align="start"
        showHeaderDivider
        leading={backButton("signin")}
        title="Reset password"
        description="Enter your email and we'll send you a reset link"
        headerIcon={
          <AuthHeaderIcon>
            <KeyRound className="h-5 w-5 text-primary" strokeWidth={2} />
          </AuthHeaderIcon>
        }
        footer={registerFooter}
      >
        <form onSubmit={handleForgotPassword}>
          <motion.div
            className="space-y-4"
            variants={formStagger}
            initial={reducedMotion ? false : "hidden"}
            animate={reducedMotion ? undefined : "show"}
          >
            <motion.div className="space-y-2" variants={fadeUp}>
              <Label htmlFor="reset-email">Email</Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="you@example.com"
                className={AUTH_INPUT_CLASS}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <Button type="submit" className="h-12 w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <KeyRound className="mr-2 h-4 w-4" />
                    Send reset link
                  </>
                )}
              </Button>
            </motion.div>
          </motion.div>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      viewKey="signin"
      maxWidth="md"
      title="Welcome back"
      description="Sign in to continue your journey"
    >
      {backButton("choice")}
      {isGoogleSignInEnabled && (
        <motion.div
          className="mb-4"
          variants={formStagger}
          initial={reducedMotion ? false : "hidden"}
          animate={reducedMotion ? undefined : "show"}
        >
          <motion.div variants={fadeUp}>
            <GoogleSignInButton disabled={loading} onLoadingChange={setLoading} />
          </motion.div>
        </motion.div>
      )}
      <form onSubmit={handleSignIn}>
        <motion.div
          className="space-y-4"
          variants={formStagger}
          initial={reducedMotion ? false : "hidden"}
          animate={reducedMotion ? undefined : "show"}
        >
          <motion.div className="space-y-2" variants={fadeUp}>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              className={AUTH_INPUT_CLASS}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </motion.div>
          <motion.div className="space-y-2" variants={fadeUp}>
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <button
                type="button"
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
                onClick={() => setView("forgot-password")}
              >
                Forgot password?
              </button>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              className={AUTH_INPUT_CLASS}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </motion.div>
          <motion.div variants={fadeUp}>
            <Button type="submit" className="h-12 w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign in
                </>
              )}
            </Button>
          </motion.div>
        </motion.div>
      </form>
    </AuthShell>
  );
};

export default Auth;
