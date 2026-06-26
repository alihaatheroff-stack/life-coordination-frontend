import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, Users, Clock, Globe, Heart } from "lucide-react";

interface WaitingUser {
  id: string;
  name: string;
  location: string;
  message: string;
  avatarUrl?: string;
  waitTime: string;
  interests: string[];
}

interface WaitingNotificationProps {
  interval?: number;
  className?: string;
  onClose?: () => void;
}

const waitingUsers: WaitingUser[] = [
  {
    id: "1",
    name: "Grace M.",
    location: "Austin, TX",
    message: "Looking for a prayer partner to share my morning devotion with. Been waiting but staying hopeful!",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    waitTime: "2 min ago",
    interests: ["Prayer", "Worship"]
  },
  {
    id: "2",
    name: "Emmanuel K.",
    location: "Lagos, Nigeria",
    message: "New to the faith and eager to connect with other believers around the world!",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    waitTime: "5 min ago",
    interests: ["Bible Study", "Fellowship"]
  },
  {
    id: "3",
    name: "Maria L.",
    location: "São Paulo, Brazil",
    message: "Would love to practice English while talking about our faith journeys together!",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    waitTime: "1 min ago",
    interests: ["Missions", "Languages"]
  },
  {
    id: "4",
    name: "David C.",
    location: "London, UK",
    message: "Late night here but feeling led to connect with someone. Trust God's timing!",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    waitTime: "3 min ago",
    interests: ["Counseling", "Mentorship"]
  }
];

export function WaitingNotification({
  interval = 5000,
  className = "",
  onClose
}: WaitingNotificationProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % waitingUsers.length);
        setIsVisible(true);
      }, 300);
    }, interval);

    return () => clearInterval(timer);
  }, [interval]);

  const current = waitingUsers[currentIndex];

  if (!isOpen) return null;

  return (
    <div className={`fixed bottom-6 left-6 z-50 max-w-sm ${className}`}>
      <div
        className={`transition-all duration-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Main card container */}
        <div className="relative bg-card/95 backdrop-blur-md border border-border rounded-xl shadow-2xl overflow-hidden">
          {/* Close button */}
          <button
            onClick={() => {
              setIsOpen(false);
              onClose?.();
            }}
            className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-muted/80 hover:bg-muted flex items-center justify-center transition-colors"
            aria-label="Close notification"
          >
            <X className="h-3.5 w-3.5 text-muted-foreground" />
          </button>

          {/* Header badge */}
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/10 border-b border-border">
            <Users className="h-4 w-4 text-amber-600" />
            <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Believers Waiting to Connect
            </span>
            <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {current.waitTime}
            </span>
          </div>

          {/* User info */}
          <div className="flex items-start gap-3 p-4 pb-3">
            <Avatar className="h-12 w-12 border-2 border-white shadow-lg ring-2 ring-primary/20">
              <AvatarImage src={current.avatarUrl} alt={current.name} />
              <AvatarFallback className="bg-primary/10 text-primary font-bold text-sm">
                {current.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground text-sm">{current.name}</span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Globe className="h-3 w-3" />
                  {current.location}
                </span>
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                {current.interests.map((interest, idx) => (
                  <span 
                    key={idx}
                    className="text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quote content */}
          <div className="px-4 pb-3">
            <p className="text-sm text-muted-foreground leading-relaxed italic">
              <span className="text-primary text-lg font-serif">"</span>
              {current.message}
              <span className="text-primary text-lg font-serif">"</span>
            </p>
          </div>
          
          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-t border-border">
            <div className="flex gap-1.5">
              {waitingUsers.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsVisible(false);
                    setTimeout(() => {
                      setCurrentIndex(idx);
                      setIsVisible(true);
                    }, 300);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === currentIndex 
                      ? "bg-primary w-4" 
                      : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`View user ${idx + 1}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1 text-xs text-primary font-medium">
              <Heart className="h-3 w-3" />
              Stay patient, God's timing is perfect
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
