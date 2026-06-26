import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { authApi, saveTokens } from "@/lib/api";
import { redirectAfterAuth } from "@/lib/authRedirect";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? "";

export const isGoogleSignInEnabled = Boolean(GOOGLE_CLIENT_ID);

type GoogleSignInButtonProps = {
  disabled?: boolean;
  onLoadingChange?: (loading: boolean) => void;
};

function getApiErrorMessage(error: unknown, fallback: string): string {
  const err = error as {
    response?: { data?: { message?: string } };
    message?: string;
  };
  return err.response?.data?.message ?? err.message ?? fallback;
}

export function GoogleSignInButton({
  disabled = false,
  onLoadingChange,
}: GoogleSignInButtonProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (!GOOGLE_CLIENT_ID) {
    return null;
  }

  const setBusy = (next: boolean) => {
    setLoading(next);
    onLoadingChange?.(next);
  };

  const handleSuccess = async (response: CredentialResponse) => {
    const idToken = response.credential;
    if (!idToken) {
      toast.error("Google sign-in did not return a credential");
      return;
    }

    setBusy(true);
    try {
      const { data } = await authApi.google(idToken);
      saveTokens(data.access_token, data.refresh_token, data.user);
      toast.success("Signed in with Google");
      await redirectAfterAuth(navigate);
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error, "Google sign-in failed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative w-full">
      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-md bg-background/80">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      )}
      <div
        className={`flex w-full justify-center [&>div]:w-full [&_iframe]:!w-full ${
          disabled || loading ? "pointer-events-none opacity-60" : ""
        }`}
      >
        <GoogleLogin
          onSuccess={(response) => void handleSuccess(response)}
          onError={() => toast.error("Google sign-in was cancelled or failed")}
          text="continue_with"
          shape="rectangular"
          theme="outline"
          size="large"
          width="384"
        />
      </div>
    </div>
  );
}
