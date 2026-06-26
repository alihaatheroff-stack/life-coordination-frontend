import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { authApi, refreshSession } from "@/lib/api";
import { MainLayout } from "@/components/layout/MainLayout";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) {
      setStatus("error");
      setMessage("No verification token found in the link. Please use the link from your email.");
      return;
    }
    authApi
      .confirmEmailVerification(token)
      .then(async () => {
        try {
          await refreshSession();
        } catch {
          /* confirm succeeded; user can re-login if token is stale */
        }
        setStatus("success");
        setMessage("Your email has been verified successfully!");
      })
      .catch((err) => {
        const msg = err.response?.data?.message ?? "This verification link is invalid or has expired.";
        setStatus("error");
        setMessage(msg);
      });
  }, [searchParams]);

  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="flex justify-center mb-2">
              {status === "loading" && <Loader2 className="w-12 h-12 text-primary animate-spin" />}
              {status === "success" && <CheckCircle className="w-12 h-12 text-emerald-500" />}
              {status === "error"   && <XCircle className="w-12 h-12 text-destructive" />}
            </div>
            <CardTitle>
              {status === "loading" && "Verifying your email..."}
              {status === "success" && "Email Verified!"}
              {status === "error"   && "Verification Failed"}
            </CardTitle>
            <CardDescription>{message}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {status === "success" && (
              <Button className="w-full" onClick={() => navigate("/")}>
                Go to Home
              </Button>
            )}
            {status === "error" && (
              <>
                <Button variant="outline" className="w-full" onClick={() => navigate("/auth")}>
                  Back to Sign In
                </Button>
                <Button className="w-full" onClick={() => navigate("/")}>
                  Go to Home
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default VerifyEmail;
