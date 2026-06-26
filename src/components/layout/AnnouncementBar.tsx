import { Link } from "react-router-dom";
import { X, Sparkles, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const hidden = localStorage.getItem('announcement-bar-hidden');
    if (hidden === 'true') {
      setIsVisible(false);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('announcement-bar-hidden', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-primary via-primary/90 to-accent text-primary-foreground relative overflow-hidden">
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-pulse" />
      
      <div className="container mx-auto px-4 py-2 relative">
        <div className="flex items-center justify-center gap-3 text-sm">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span className="font-medium">
            Discover what <span className="font-bold text-white">2.4 Billion Christians</span> could accomplish together
          </span>
          <Link 
            to="/about-us" 
            className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-white transition-colors group"
          >
            Learn About Us
            <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDismiss}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/10"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
};
