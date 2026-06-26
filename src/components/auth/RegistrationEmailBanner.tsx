import { useState } from "react";
import { Mail, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { authApi, getProfileApiErrorMessage } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export function RegistrationEmailBanner() {
  const { emailVerified, email } = useAuth();
  const [sending, setSending] = useState(false);

  if (emailVerified) return null;

  const handleResend = async () => {
    setSending(true);
    try {
      await authApi.requestEmailVerification();
      toast.success(`Verification email sent to ${email ?? "your inbox"}`);
    } catch (err: unknown) {
      toast.error(getProfileApiErrorMessage(err, "Could not send verification email."));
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
          We sent a link to <strong>{email}</strong>. Check inbox/spam while you finish setup.
        </span>
        <Button size="sm" variant="outline" onClick={handleResend} disabled={sending}>
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Resend email"}
        </Button>
      </AlertDescription>
    </Alert>
  );
}
