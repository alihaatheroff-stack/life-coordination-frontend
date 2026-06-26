import { motion, useReducedMotion } from "framer-motion";

interface FaithBundleProgressProps {
  completed: number;
  total: number;
}

export function FaithBundleProgress({ completed, total }: FaithBundleProgressProps) {
  const reducedMotion = useReducedMotion();
  const percent = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span className="font-medium">
          {completed === 0
            ? "Answer what you can"
            : `${completed} of ${total} answered`}
        </span>
        <span className="tabular-nums font-medium text-foreground/70">
          {completed}/{total}
        </span>
      </div>

      <div
        className="h-1 rounded-full bg-primary/10 overflow-hidden"
        role="progressbar"
        aria-valuenow={completed}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`${completed} of ${total} faith questions answered`}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-[hsl(var(--sanctuary-purple))] to-[hsl(var(--sanctuary-teal))]"
          initial={false}
          animate={{ width: `${percent}%` }}
          transition={
            reducedMotion
              ? { duration: 0.15 }
              : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
          }
        />
      </div>
    </div>
  );
}
