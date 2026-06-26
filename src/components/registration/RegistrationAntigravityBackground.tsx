import { useEffect, useRef, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  Heart,
  BookOpen,
  Compass,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";

const BLOB_PALETTES = [
  { a: "bg-primary/15", b: "bg-[hsl(var(--sanctuary-teal))]/12" },
  { a: "bg-[hsl(var(--sanctuary-purple))]/12", b: "bg-accent/10" },
  { a: "bg-[hsl(var(--sanctuary-sage))]/12", b: "bg-primary/10" },
] as const;

const PARTICLE_COLORS = [
  "rgba(79, 70, 229, 0.14)",
  "rgba(45, 212, 191, 0.12)",
  "rgba(168, 85, 247, 0.1)",
  "rgba(99, 102, 241, 0.08)",
];

interface DotParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  pulse: number;
  pulseSpeed: number;
}

function createDots(width: number, height: number): DotParticle[] {
  const count = Math.min(38, Math.floor((width * height) / 22000));
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22 - 0.05,
    size: Math.random() * 3 + 2,
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.015 + Math.random() * 0.02,
  }));
}

type MotifAccent = "primary" | "teal" | "amber" | "purple" | "rose" | "sage";

const ACCENT_STYLES: Record<
  MotifAccent,
  { ring: string; iconBg: string; icon: string; glow: string }
> = {
  primary: {
    ring: "from-primary/30 to-primary/5",
    iconBg: "bg-primary/15",
    icon: "text-primary",
    glow: "bg-primary/25",
  },
  teal: {
    ring: "from-[hsl(var(--sanctuary-teal))]/35 to-[hsl(var(--sanctuary-teal))]/5",
    iconBg: "bg-[hsl(var(--sanctuary-teal))]/15",
    icon: "text-[hsl(var(--sanctuary-teal))]",
    glow: "bg-[hsl(var(--sanctuary-teal))]/20",
  },
  amber: {
    ring: "from-accent/35 to-accent/5",
    iconBg: "bg-accent/15",
    icon: "text-accent",
    glow: "bg-accent/20",
  },
  purple: {
    ring: "from-[hsl(var(--sanctuary-purple))]/35 to-[hsl(var(--sanctuary-purple))]/5",
    iconBg: "bg-[hsl(var(--sanctuary-purple))]/15",
    icon: "text-[hsl(var(--sanctuary-purple))]",
    glow: "bg-[hsl(var(--sanctuary-purple))]/20",
  },
  rose: {
    ring: "from-[hsl(var(--sanctuary-rose))]/35 to-[hsl(var(--sanctuary-rose))]/5",
    iconBg: "bg-[hsl(var(--sanctuary-rose))]/15",
    icon: "text-[hsl(var(--sanctuary-rose))]",
    glow: "bg-[hsl(var(--sanctuary-rose))]/20",
  },
  sage: {
    ring: "from-[hsl(var(--sanctuary-sage))]/35 to-[hsl(var(--sanctuary-sage))]/5",
    iconBg: "bg-[hsl(var(--sanctuary-sage))]/15",
    icon: "text-[hsl(var(--sanctuary-sage))]",
    glow: "bg-[hsl(var(--sanctuary-sage))]/20",
  },
};

interface FloatingMotifConfig {
  icon: LucideIcon;
  accent: MotifAccent;
  className: string;
  size: "sm" | "md" | "lg";
  floatDuration: number;
  parallaxFactor: number;
  hidden?: "sm" | "md";
}

const FLOATING_MOTIFS: FloatingMotifConfig[] = [
  {
    icon: Sparkles,
    accent: "amber",
    className: "top-[10%] left-[5%]",
    size: "lg",
    floatDuration: 7,
    parallaxFactor: 2,
  },
  {
    icon: Heart,
    accent: "rose",
    className: "top-[18%] right-[6%]",
    size: "md",
    floatDuration: 8.5,
    parallaxFactor: -1.6,
    hidden: "sm",
  },
  {
    icon: BookOpen,
    accent: "primary",
    className: "bottom-[20%] left-[7%]",
    size: "md",
    floatDuration: 7.8,
    parallaxFactor: 2.4,
    hidden: "md",
  },
  {
    icon: Compass,
    accent: "teal",
    className: "bottom-[14%] right-[8%]",
    size: "sm",
    floatDuration: 9,
    parallaxFactor: -2,
    hidden: "sm",
  },
  {
    icon: Sun,
    accent: "amber",
    className: "top-[42%] left-[3%]",
    size: "sm",
    floatDuration: 6.2,
    parallaxFactor: 1.2,
    hidden: "md",
  },
  {
    icon: Users,
    accent: "purple",
    className: "top-[38%] right-[4%]",
    size: "sm",
    floatDuration: 8,
    parallaxFactor: -1.8,
    hidden: "md",
  },
];

const SIZE_MAP = {
  sm: { box: "h-11 w-11", icon: "h-4 w-4", pad: "p-2" },
  md: { box: "h-14 w-14", icon: "h-5 w-5", pad: "p-2.5" },
  lg: { box: "h-[4.5rem] w-[4.5rem]", icon: "h-6 w-6", pad: "p-3" },
};

function FloatingMotif({
  icon: Icon,
  accent,
  className,
  size,
  floatDuration,
  parallaxX,
  parallaxY,
  hidden,
}: FloatingMotifConfig & {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}) {
  const styles = ACCENT_STYLES[accent];
  const dim = SIZE_MAP[size];

  return (
    <motion.div
      style={{ x: parallaxX, y: parallaxY }}
      className={cn(
        "absolute",
        hidden === "sm" && "hidden sm:block",
        hidden === "md" && "hidden md:block",
        className
      )}
    >
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 2, -1.5, 0] }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-2xl blur-2xl scale-[1.6] opacity-60",
            styles.glow
          )}
        />
        <div className={cn("relative rounded-2xl p-[1px] bg-gradient-to-br shadow-md", styles.ring)}>
          <div
            className={cn(
              "rounded-[0.9rem] border border-white/25 bg-white/50 dark:bg-card/40",
              "backdrop-blur-xl flex items-center justify-center",
              dim.box
            )}
          >
            <div className={cn("rounded-xl", styles.iconBg, dim.pad)}>
              <Icon className={cn(dim.icon, styles.icon)} strokeWidth={1.75} />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function useMotifParallax(mouseX: MotionValue<number>, mouseY: MotionValue<number>, factor: number) {
  const rawX = useTransform(mouseX, (v) => v * factor);
  const rawY = useTransform(mouseY, (v) => v * factor);
  const x = useSpring(rawX, { stiffness: 32, damping: 17 });
  const y = useSpring(rawY, { stiffness: 32, damping: 17 });
  return { x, y };
}

interface RegistrationAntigravityBackgroundProps {
  paletteIndex?: number;
}

export function RegistrationAntigravityBackground({
  paletteIndex = 0,
}: RegistrationAntigravityBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<DotParticle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const reducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const blobX = useSpring(mouseX, { stiffness: 40, damping: 18 });
  const blobY = useSpring(mouseY, { stiffness: 40, damping: 18 });

  const motif0 = useMotifParallax(mouseX, mouseY, FLOATING_MOTIFS[0].parallaxFactor);
  const motif1 = useMotifParallax(mouseX, mouseY, FLOATING_MOTIFS[1].parallaxFactor);
  const motif2 = useMotifParallax(mouseX, mouseY, FLOATING_MOTIFS[2].parallaxFactor);
  const motif3 = useMotifParallax(mouseX, mouseY, FLOATING_MOTIFS[3].parallaxFactor);
  const motif4 = useMotifParallax(mouseX, mouseY, FLOATING_MOTIFS[4].parallaxFactor);
  const motif5 = useMotifParallax(mouseX, mouseY, FLOATING_MOTIFS[5].parallaxFactor);
  const motifSprings = [motif0, motif1, motif2, motif3, motif4, motif5];

  const palette = BLOB_PALETTES[paletteIndex % BLOB_PALETTES.length];

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) * 0.035);
      mouseY.set((e.clientY - cy) * 0.035);
    },
    [mouseX, mouseY]
  );

  const handlePointerLeave = useCallback(() => {
    mouseRef.current = { x: -9999, y: -9999 };
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (reducedMotion) return;

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reducedMotion, handlePointerMove, handlePointerLeave]);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particlesRef.current = createDots(window.innerWidth, window.innerHeight);
    };

    resize();
    window.addEventListener("resize", resize);

    const REPEL_RADIUS = 110;
    const REPEL_FORCE = 0.42;

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const { x: mx, y: my } = mouseRef.current;

      ctx.clearRect(0, 0, w, h);

      for (const p of particlesRef.current) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.hypot(dx, dy);

        if (dist < REPEL_RADIUS && dist > 0) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_FORCE;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.vx += (Math.random() - 0.5) * 0.008;
        p.vy += (Math.random() - 0.5) * 0.008 - 0.006;
        p.vx *= 0.98;
        p.vy *= 0.98;

        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        const alpha = 0.35 + Math.sin(p.pulse) * 0.15;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${alpha})`);
        ctx.fill();
      }

      if (mx > 0 && my > 0) {
        const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 100);
        grad.addColorStop(0, "rgba(79, 70, 229, 0.05)");
        grad.addColorStop(1, "rgba(79, 70, 229, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(mx - 100, my - 100, 200, 200);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className={cn("absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl", palette.a)} />
        <div className={cn("absolute -bottom-32 -left-32 h-80 w-80 rounded-full blur-3xl", palette.b)} />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <canvas ref={canvasRef} className="absolute inset-0 opacity-80" />

      <motion.div
        style={{ x: blobX, y: blobY }}
        className={cn("absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full blur-3xl", palette.a)}
      />
      <motion.div
        style={{ x: blobX, y: blobY }}
        className={cn("absolute -bottom-32 -left-32 h-80 w-80 rounded-full blur-3xl", palette.b)}
      />

      {FLOATING_MOTIFS.map((motif, i) => (
        <FloatingMotif
          key={`${motif.accent}-${motif.className}`}
          {...motif}
          parallaxX={motifSprings[i].x}
          parallaxY={motifSprings[i].y}
        />
      ))}
    </div>
  );
}
