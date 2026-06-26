import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, User } from "lucide-react";

interface DonorTestimonial {
  id: string;
  name: string;
  location: string;
  amount: number;
  message: string;
  avatarUrl?: string;
  profileUrl: string;
  isAnonymous?: boolean;
}

interface DonorTestimonialsProps {
  testimonials?: DonorTestimonial[];
  interval?: number;
  donationPageUrl?: string;
  className?: string;
  onClose?: () => void;
}

const defaultTestimonials: DonorTestimonial[] = [
  {
    id: "1",
    name: "Sarah Jones",
    location: "Firebaugh, CA",
    amount: 100,
    message: "Finally, a platform that protects what's sacred while still letting creators thrive. LC gets it right!",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    profileUrl: "/social/sarah-jones",
    isAnonymous: false
  },
  {
    id: "2",
    name: "Anonymous Donor",
    location: "Atlanta, GA",
    amount: 250,
    message: "Big Tech exploits our faith and spiritual journeys for profit. Here, what's of God stays sacred.",
    profileUrl: "#",
    isAnonymous: true
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    location: "Houston, TX",
    amount: 75,
    message: "I can sell my content freely here while knowing my spiritual life isn't being mined. That's real freedom!",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    profileUrl: "/social/elena-rodriguez",
    isAnonymous: false
  },
  {
    id: "4",
    name: "Anonymous Donor",
    location: "San Jose, CA",
    amount: 500,
    message: "Commerce is fine. Exploiting sacred data isn't. This network knows the difference. I'm all in.",
    profileUrl: "#",
    isAnonymous: true
  }
];

export function DonorTestimonials({
  testimonials = defaultTestimonials,
  interval = 6000,
  donationPageUrl = "/donations",
  className = "",
  onClose
}: DonorTestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setIsVisible(true);
      }, 300);
    }, interval);

    return () => clearInterval(timer);
  }, [testimonials.length, interval]);

  const current = testimonials[currentIndex];

  if (!isOpen) return null;

  return (
    <div className={`fixed bottom-6 left-6 z-40 max-w-xs ${className}`}>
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
            aria-label="Close testimonials"
          >
            <X className="h-3.5 w-3.5 text-muted-foreground" />
          </button>

          {/* Header with avatar and name */}
          <div className="flex items-center gap-3 p-4 pb-3 bg-gradient-to-r from-blue-500/10 to-primary/5">
            {current.isAnonymous ? (
              <Avatar className="h-12 w-12 border-2 border-white shadow-lg ring-2 ring-blue-500/20">
                <AvatarFallback className="bg-white text-blue-600 font-bold text-sm">
                  AD
                </AvatarFallback>
              </Avatar>
            ) : (
              <Link to={current.profileUrl} className="hover:opacity-80 transition-opacity">
                <Avatar className="h-12 w-12 border-2 border-white shadow-lg ring-2 ring-primary/30">
                  <AvatarImage src={current.avatarUrl} alt={current.name} />
                  <AvatarFallback className="bg-white text-primary font-bold text-sm">
                    {current.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              </Link>
            )}
            <div className="flex-1 min-w-0">
              {current.isAnonymous ? (
                <span className="font-semibold text-foreground text-sm block">{current.name}</span>
              ) : (
                <Link 
                  to={current.profileUrl}
                  className="font-semibold text-foreground hover:text-primary transition-colors text-sm block truncate"
                >
                  {current.name}
                </Link>
              )}
              <p className="text-xs text-muted-foreground">{current.location}</p>
            </div>
            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
              ${current.amount}
            </span>
          </div>

          {/* Quote content */}
          <div className="px-4 py-3">
            <p className="text-sm text-foreground leading-relaxed">
              <span className="text-primary text-lg font-serif">"</span>
              {current.message}
              <span className="text-primary text-lg font-serif">"</span>
            </p>
          </div>
          
          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-t border-border">
            <div className="flex gap-1.5">
              {testimonials.map((_, idx) => (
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
                  aria-label={`View testimonial ${idx + 1}`}
                />
              ))}
            </div>
            <Link 
              to={donationPageUrl}
              className="text-xs text-primary hover:underline transition-colors font-medium"
            >
              Join the movement →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
