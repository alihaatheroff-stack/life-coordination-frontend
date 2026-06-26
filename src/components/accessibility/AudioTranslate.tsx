import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface AudioTranslateProps {
  variant?: "default" | "header";
}

export const AudioTranslate = ({ variant = "default" }: AudioTranslateProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(
    null
  );
  const { toast } = useToast();

  const getPageText = useCallback(() => {
    const mainContent = document.querySelector("main") || document.body;
    const textElements = mainContent.querySelectorAll(
      "h1, h2, h3, h4, h5, h6, p, span, a, button, li, td, th, label"
    );

    let pageText = "";
    textElements.forEach((el) => {
      const text = el.textContent?.trim();
      if (text && text.length > 0) {
        pageText += text + ". ";
      }
    });

    return pageText.slice(0, 4000);
  }, []);

  const handleAudioTranslate = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setUtterance(null);
      toast({
        title: "Audio Stopped",
        description: "Stopped reading page content aloud.",
      });
      return;
    }

    const pageText = getPageText();
    if (!pageText || pageText.length < 10) {
      toast({
        title: "No content found",
        description:
          "There's not enough text content on this page to read aloud.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const newUtterance = new SpeechSynthesisUtterance(pageText);
      newUtterance.lang = "en-US";

      newUtterance.onend = () => {
        setIsPlaying(false);
        setUtterance(null);
      };

      setUtterance(newUtterance);
      window.speechSynthesis.speak(newUtterance);
      setIsPlaying(true);

      toast({
        title: "Audio Started",
        description: "Reading page content aloud. Click again to stop.",
      });
    } catch (error) {
      console.error("Audio error:", error);
      toast({
        title: "Audio Error",
        description: "Could not play audio. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Sync with global speechSynthesis on mount
  useEffect(() => {
    const checkSpeaking = () => {
      setIsPlaying(window.speechSynthesis.speaking);
    };

    // Check immediately in case speech is ongoing
    checkSpeaking();

    // Listen to speech start/end events globally
    window.speechSynthesis.onvoiceschanged = checkSpeaking;

    const interval = setInterval(checkSpeaking, 500); // periodic check

    return () => {
      clearInterval(interval);
      // Optionally stop speech when unmounting
      window.speechSynthesis.cancel();
    };
  }, []);

  const isHeader = variant === "header";

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleAudioTranslate}
      disabled={isLoading}
      className={cn(
        "flex items-center gap-2 font-medium transition-all duration-200",
        isHeader
          ? "h-9 rounded-lg border-white/20 bg-white/10 px-3 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-md hover:border-white/30 hover:bg-white/20 hover:text-white"
          : "border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
      )}
      aria-label={
        isPlaying
          ? "Stop audio translation"
          : "Start audio translation for visually impaired users"
      }
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isPlaying ? (
        <VolumeX className="h-4 w-4" />
      ) : (
        <Volume2 className="h-4 w-4" />
      )}
      <span className="hidden sm:inline">
        {isLoading
          ? "Loading..."
          : isPlaying
          ? "Stop Audio"
          : "Audio"}
      </span>
    </Button>
  );
};
