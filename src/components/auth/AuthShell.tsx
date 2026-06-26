import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { RegistrationAntigravityBackground } from "@/components/registration/RegistrationAntigravityBackground";

interface AuthShellProps {
  children: ReactNode;
  title?: string;
  description?: string;
  footer?: ReactNode;
  maxWidth?: "md" | "lg";
  viewKey?: string;
  className?: string;
  /** Back link or other control shown above the title */
  leading?: ReactNode;
  /** Center for landing choice; start for sign-in / reset flows */
  align?: "center" | "start";
  /** Subtle rule between header block and form content */
  showHeaderDivider?: boolean;
}

export function AuthShell({
  children,
  title,
  description,
  footer,
  maxWidth = "lg",
  viewKey = "default",
  className,
  leading,
  align = "center",
  showHeaderDivider = false,
}: AuthShellProps) {
  const reducedMotion = useReducedMotion();
  const isFormLayout = align === "start";

  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col overflow-hidden",
        "bg-gradient-to-br from-background via-primary/[0.03] to-[hsl(var(--sanctuary-teal))]/[0.06]",
        className
      )}
    >
      <RegistrationAntigravityBackground paletteIndex={0} />

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 42%, hsl(var(--primary) / 0.07) 0%, transparent 70%)",
        }}
      />

      <header className="relative z-20 flex items-center gap-2 px-4 py-4 md:px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/10">
          <Compass className="h-4 w-4 text-primary" strokeWidth={2} />
        </div>
        <span className="font-display text-sm font-semibold text-foreground/85">
          Life Coordination
        </span>
      </header>

      <div className="relative z-10 flex flex-1 items-center justify-center px-4 pb-10 pt-2">
        <motion.div
          key={viewKey}
          initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "w-full",
            maxWidth === "lg" ? "max-w-lg" : "max-w-md"
          )}
        >
          <div className="rounded-2xl bg-gradient-to-br from-primary/20 via-[hsl(var(--sanctuary-teal))]/15 to-[hsl(var(--sanctuary-purple))]/20 p-px shadow-2xl shadow-primary/10">
            <div
              className={cn(
                "rounded-[calc(1rem-1px)] bg-card/80 backdrop-blur-xl",
                isFormLayout ? "px-6 py-7 md:px-7 md:py-8" : "px-6 py-8 md:px-8 md:py-9"
              )}
            >
              {(leading || title || description) && (
                <div
                  className={cn(
                    showHeaderDivider ? "mb-6 border-b border-border/40 pb-6" : "mb-5",
                    align === "center" ? "text-center" : "text-left"
                  )}
                >
                  {isFormLayout && leading ? (
                    <div className="flex items-start gap-1">
                      <div className="mt-0.5 shrink-0">{leading}</div>
                      {(title || description) && (
                        <div className="min-w-0 flex-1 space-y-1">
                          {title && (
                            <h1 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                              {title}
                            </h1>
                          )}
                          {description && (
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {description}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      {leading && <div className="mb-3">{leading}</div>}
                      {(title || description) && (
                        <div className="space-y-1">
                          {title && (
                            <h1
                              className={cn(
                                "font-display font-semibold tracking-tight text-foreground",
                                isFormLayout ? "text-xl md:text-2xl" : "text-2xl md:text-[1.65rem]"
                              )}
                            >
                              {title}
                            </h1>
                          )}
                          {description && (
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {description}
                            </p>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {children}

              {footer && (
                <div className="mt-6 border-t border-border/50 pt-5 text-center">
                  {footer}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
