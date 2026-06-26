import type { LucideIcon } from "lucide-react";
import { Loader2, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  registrationCardSelectedClass,
  registrationCardUnselectedClass,
} from "@/components/registration/registrationCardStyles";
import { optionItemVariants } from "@/components/registration/registrationMotion";

interface AuthChoiceCardProps {
  icon: LucideIcon;
  iconBgClass: string;
  iconClass: string;
  title: string;
  description: string;
  onClick: () => void;
  highlighted?: boolean;
  badge?: string;
  index?: number;
  disabled?: boolean;
  loading?: boolean;
}

export function AuthChoiceCard({
  icon: Icon,
  iconBgClass,
  iconClass,
  title,
  description,
  onClick,
  highlighted = false,
  badge,
  index = 0,
  disabled = false,
  loading = false,
}: AuthChoiceCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      custom={index}
      variants={reducedMotion ? undefined : optionItemVariants}
      initial={reducedMotion ? false : "hidden"}
      animate={reducedMotion ? undefined : "show"}
      whileTap={reducedMotion || disabled ? undefined : { scale: 0.99 }}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        "group relative flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all duration-200",
        "disabled:pointer-events-none disabled:opacity-60",
        highlighted ? registrationCardSelectedClass : registrationCardUnselectedClass,
        highlighted && "shadow-md shadow-primary/5"
      )}
    >
      {badge && (
        <span className="absolute right-3 top-3 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-accent">
          {badge}
        </span>
      )}

      <div
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-black/[0.04]",
          iconBgClass
        )}
      >
        {loading ? (
          <Loader2 className={cn("h-5 w-5 animate-spin", iconClass)} />
        ) : (
          <Icon className={cn("h-5 w-5", iconClass)} strokeWidth={2} />
        )}
      </div>

      <div className="min-w-0 flex-1 pr-6">
        <p className="font-medium text-foreground">{title}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      </div>

      <ChevronRight
        className={cn(
          "h-4 w-4 shrink-0 text-muted-foreground/50 transition-transform duration-200",
          "group-hover:translate-x-0.5 group-hover:text-primary/70"
        )}
        aria-hidden
      />
    </motion.button>
  );
}
