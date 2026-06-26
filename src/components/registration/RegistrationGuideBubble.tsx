import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

interface RegistrationGuideBubbleProps {
  message: string;
  className?: string;
}

export function RegistrationGuideBubble({ message, className }: RegistrationGuideBubbleProps) {
  return (
    <motion.div
      key={message}
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-primary/15",
        "bg-card/60 backdrop-blur-md px-4 py-3 shadow-sm max-w-md",
        className
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-[hsl(var(--sanctuary-teal))]/20">
        <Compass className="h-4 w-4 text-primary" strokeWidth={2} />
      </div>
      <p className="text-sm text-foreground/70 leading-relaxed pt-1.5">{message}</p>
    </motion.div>
  );
}
