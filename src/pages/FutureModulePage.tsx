import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FutureModuleCTA } from "@/components/future-modules/FutureModuleCTA";
import {
  getFutureModuleBySlug,
  getModuleStatusBadgeClass,
  getModuleStatusLabel,
} from "@/constants/futureModules";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import NotFound from "./NotFound";

interface FutureModulePageProps {
  moduleId: string;
}

export default function FutureModulePage({ moduleId }: FutureModulePageProps) {
  const navigate = useNavigate();
  const module = getFutureModuleBySlug(moduleId);

  if (!module) {
    return <NotFound />;
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-10 min-h-[60vh]">
        <Button
          variant="ghost"
          size="sm"
          className="mb-6 gap-2 text-muted-foreground"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="mx-auto max-w-3xl">
          <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-secondary/40 to-background">
            <div className="border-b border-border/50 bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-transparent px-6 py-8 md:px-10 md:py-10">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-3xl shadow-lg">
                  <span aria-hidden>{module.emoji}</span>
                </div>
                <Badge
                  variant="outline"
                  className={`shrink-0 ${getModuleStatusBadgeClass(module.status)}`}
                >
                  {getModuleStatusLabel(module.status)}
                </Badge>
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Life Area
              </p>
              <h1 className="mt-1 text-3xl font-extrabold text-foreground md:text-4xl">
                {module.label}
              </h1>
              <p className="mt-2 text-lg font-medium text-foreground/90">{module.tagline}</p>
            </div>

            <div className="px-6 py-8 md:px-10">
              <p className="text-muted-foreground leading-relaxed">{module.vision}</p>

              <div className="mt-8">
                <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  <Sparkles className="h-4 w-4" />
                  What&apos;s coming
                </h2>
                <ul className="space-y-3">
                  {module.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 rounded-lg bg-muted/40 px-4 py-3 text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-border/50 pt-8">
                <FutureModuleCTA module={module} layout="column" />
              </div>
            </div>
          </Card>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Part of the{" "}
            <Link to="/about" className="font-medium text-primary hover:underline">
              Life Coordination platform vision
            </Link>
            .
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
