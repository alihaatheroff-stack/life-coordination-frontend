import { cn } from "@/lib/utils";

interface RegistrationWelcomeBackgroundProps {
  className?: string;
}

export function RegistrationWelcomeBackground({ className }: RegistrationWelcomeBackgroundProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {/* unity illustration — visible colors, card stays readable via its own frosted panel */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.55] saturate-[1.05] scale-[1.02]"
        style={{ backgroundImage: "url('/images/welcome-family-unity.png')" }}
      />

      {/* light center soften — only behind the welcome card, not full washout */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 42% at 50% 48%, hsl(var(--background) / 0.42) 0%, hsl(var(--background) / 0.12) 50%, transparent 78%)",
        }}
      />

      {/* subtle edge fade so image doesn't clip harshly */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/25" />
    </div>
  );
}
