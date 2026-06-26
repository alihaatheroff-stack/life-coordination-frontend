import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Header } from "./Header";

export const CenterCurtain = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* Toggle Button - Samsung-style curtain handle in center */}
      <motion.button
        className={cn(
          "absolute left-1/2 -translate-x-1/2 z-[50]",
          "px-6 py-2 rounded-b-2xl",
          "bg-primary/90 hover:bg-primary transition-colors",
          "flex items-center gap-2",
          "shadow-lg backdrop-blur-sm"
        )}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ y: 2 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="text-primary-foreground text-xs font-semibold uppercase tracking-wider hidden md:inline">
          Explore Platforms
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-primary-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-primary-foreground" />
        )}
      </motion.button>

      {/* Curtain Panel with Header content */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[48]"
              onClick={() => setIsOpen(false)}
            />

            {/* Curtain Content - Shows the actual Header */}
            <motion.div
              initial={{ y: -500, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -500, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed left-0 right-0 top-0 bg-background z-[49] shadow-2xl"
            >
              {/* Close button in corner */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-[51] bg-muted hover:bg-muted/80 rounded-full p-2 transition-colors"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
              
              {/* The actual Header from IILanding */}
              <Header />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};