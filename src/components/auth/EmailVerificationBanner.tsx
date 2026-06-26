import { useState } from "react";
import { Mail, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { authApi } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export function EmailVerificationBanner() {
  const { emailVerified, email, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [sending, setSending] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (!isAuthenticated || emailVerified || dismissed) return null;

  const handleResend = async () => {
    setSending(true);
    try {
      await authApi.requestEmailVerification();
      toast({
        title: "Verification email sent",
        description: `Check your inbox at ${email ?? "your email"}.`,
      });
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Could not send verification email. Try again later.";
      toast({ title: "Failed to send", description: msg, variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  return (
    <Alert className="mb-6 border-amber-300 bg-amber-50 dark:bg-amber-950/20">
      <Mail className="h-4 w-4" />
      <AlertTitle>Verify your email</AlertTitle>
      <AlertDescription className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <span>
          We sent a verification link to <strong>{email}</strong>. Please verify to secure your account.
        </span>
        <div className="flex gap-2 shrink-0">
          <Button size="sm" variant="outline" onClick={handleResend} disabled={sending}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Resend email"}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setDismissed(true)}>
            Dismiss
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
