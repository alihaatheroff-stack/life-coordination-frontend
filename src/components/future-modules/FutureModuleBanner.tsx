import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, ExternalLink, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getFutureModuleBySlug,
  getModuleStatusLabel,
  getModuleStatusBadgeClass,
  type FutureModuleId,
} from "@/constants/futureModules";

interface FutureModuleBannerProps {
  moduleId: FutureModuleId;
  message?: string;
}

export function FutureModuleBanner({ moduleId, message }: FutureModuleBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const module = getFutureModuleBySlug(moduleId);

  if (dismissed || !module) return null;

  const displayMessage =
    message ??
    (module.status === "early-access"
      ? `${module.label} is in early access — explore what's live or join the waiting list for the full launch.`
      : `${module.label} is coming soon — join the waiting list to be first in.`);

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-sky-200/70 bg-gradient-to-r from-sky-50 via-blue-50/80 to-indigo-50 dark:border-sky-800/50 dark:from-sky-950/40 dark:via-blue-950/30 dark:to-indigo-950/30">
      <div className="flex items-start gap-3 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 shadow-sm">
          <Sparkles className="h-5 w-5 text-white" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-foreground">{module.label}</span>
            <Badge
              variant="outline"
              className={`text-[10px] ${getModuleStatusBadgeClass(module.status)}`}
            >
              {getModuleStatusLabel(module.status)}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{displayMessage}</p>

          <div className="mt-3 flex flex-wrap gap-2">
            {module.waitingList && (
              <Button
                size="sm"
                className="h-8 gap-1.5 text-xs"
                onClick={() =>
                  window.open(module.waitingList!.href, "_blank", "noopener,noreferrer")
                }
              >
                {module.waitingList.label}
                <ExternalLink className="h-3 w-3" />
              </Button>
            )}
            {module.exploreLink && !module.exploreLink.external && (
              <Button size="sm" variant="outline" className="h-8 gap-1.5 text-xs" asChild>
                <Link to={module.exploreLink.href}>
                  {module.exploreLink.label}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            )}
            <Button size="sm" variant="ghost" className="h-8 text-xs" asChild>
              <Link to={module.path}>Learn more</Link>
            </Button>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss banner"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
