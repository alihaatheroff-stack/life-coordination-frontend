import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { FutureModuleConfig } from "@/constants/futureModules";

interface FutureModuleCTAProps {
  module: FutureModuleConfig;
  layout?: "row" | "column";
  size?: "sm" | "md";
}

function openExternal(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}

export function FutureModuleCTA({
  module,
  layout = "row",
  size = "md",
}: FutureModuleCTAProps) {
  const buttonSize = size === "sm" ? "sm" : "default";
  const flexClass = layout === "column" ? "flex-col" : "flex-col sm:flex-row";

  return (
    <div className={`flex gap-3 justify-center ${flexClass}`}>
      {module.waitingList &&
        (module.waitingList.external ? (
          <Button
            size={buttonSize}
            className="gap-2"
            onClick={() => openExternal(module.waitingList!.href)}
          >
            {module.waitingList.label}
            <ExternalLink className="h-4 w-4" />
          </Button>
        ) : (
          <Button size={buttonSize} className="gap-2" asChild>
            <Link to={module.waitingList.href}>{module.waitingList.label}</Link>
          </Button>
        ))}

      {module.exploreLink &&
        (module.exploreLink.external ? (
          <Button
            size={buttonSize}
            variant="outline"
            className="gap-2"
            onClick={() => openExternal(module.exploreLink!.href)}
          >
            {module.exploreLink.label}
            <ExternalLink className="h-4 w-4" />
          </Button>
        ) : (
          <Button size={buttonSize} variant="outline" className="gap-2" asChild>
            <Link to={module.exploreLink.href}>
              {module.exploreLink.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        ))}
    </div>
  );
}
