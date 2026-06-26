import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FutureModuleCTA } from "@/components/future-modules/FutureModuleCTA";
import {
  getFutureModuleByPath,
  getModuleStatusBadgeClass,
  getModuleStatusLabel,
} from "@/constants/futureModules";
import { Construction, ArrowLeft, Bell, Sparkles, CheckCircle2 } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function ComingSoon() {
  const navigate = useNavigate();
  const location = useLocation();
  const module = getFutureModuleByPath(location.pathname);

  const getPageName = () => {
    if (module) return module.label;
    const path = location.pathname.replace("/", "").replace(/-/g, " ");
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12 min-h-[60vh] flex items-center justify-center">
        <Card className="max-w-2xl w-full p-8 md:p-12 text-center bg-gradient-to-br from-secondary/50 to-background border-primary/20">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                {module ? (
                  <span className="text-4xl" aria-hidden>
                    {module.emoji}
                  </span>
                ) : (
                  <Construction className="h-12 w-12 text-primary" />
                )}
              </div>
              <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {getPageName()}
          </h1>

          {module ? (
            <>
              <Badge
                variant="outline"
                className={`mb-4 ${getModuleStatusBadgeClass(module.status)}`}
              >
                {getModuleStatusLabel(module.status)}
              </Badge>
              <p className="text-lg font-medium text-foreground/90 mb-2">{module.tagline}</p>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto leading-relaxed">
                {module.vision}
              </p>
              <ul className="text-left max-w-md mx-auto mb-8 space-y-2">
                {module.highlights.slice(0, 3).map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-foreground/85">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <FutureModuleCTA module={module} layout="column" size="sm" />
            </>
          ) : (
            <>
              <div className="inline-block px-4 py-2 rounded-full bg-amber-500/10 text-amber-600 font-medium mb-6">
                Under Construction
              </div>
              <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                We&apos;re working hard to bring you this exciting new feature. Stay tuned for
                updates as we build something amazing for our community.
              </p>
            </>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button onClick={() => navigate(-1)} variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
            <Button onClick={() => navigate("/dashboard")} className="gap-2">
              <Bell className="h-4 w-4" />
              Return to Dashboard
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-8">
            {module ? (
              <>
                Part of the{" "}
                <Link to="/about" className="text-primary hover:underline font-medium">
                  Life Coordination platform vision
                </Link>
                .
              </>
            ) : (
              <>
                Have suggestions? We&apos;d love to hear from you as we develop this platform.{" "}
                <Link to="/about" className="text-primary hover:underline font-medium">
                  Learn about our vision
                </Link>
                .
              </>
            )}
          </p>
        </Card>
      </div>
    </PageLayout>
  );
}
