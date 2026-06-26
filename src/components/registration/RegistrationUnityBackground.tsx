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

interface NetworkNode {
  angle: number;
  radius: number;
  size: number;
  hue: "primary" | "teal" | "purple";
  phase: number;
}

const OUTER_NODES: NetworkNode[] = Array.from({ length: 10 }, (_, i) => ({
  angle: (i / 10) * Math.PI * 2 - Math.PI / 2,
  radius: 0.32 + (i % 3) * 0.04,
  size: 5 + (i % 3) * 1.5,
  hue: (["primary", "teal", "purple"] as const)[i % 3],
  phase: (i / 10) * Math.PI * 2,
}));

const HUE_COLORS = {
  primary: { fill: "79, 70, 229", glow: "99, 102, 241" },
  teal: { fill: "45, 212, 191", glow: "56, 189, 168" },
  purple: { fill: "168, 85, 247", glow: "192, 132, 252" },
};

function GlassOrb({
  className,
  parallaxX,
  parallaxY,
  delay = 0,
}: {
  className?: string;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  delay?: number;
}) {
  return (
    <motion.div
      style={{ x: parallaxX, y: parallaxY }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay }}
        className="h-full w-full rounded-full border border-white/20 bg-gradient-to-br from-white/30 via-white/10 to-transparent shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-2xl"
      />
    </motion.div>
  );
}

function UnityNetworkSvg({ className }: { className?: string }) {
  const cx = 50;
  const cy = 50;

  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("h-full w-full", className)}
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="unity-hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
          <stop offset="60%" stopColor="hsl(var(--sanctuary-teal))" stopOpacity="0.12" />
          <stop offset="100%" stopColor="hsl(var(--sanctuary-purple))" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="unity-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
          <stop offset="50%" stopColor="hsl(var(--sanctuary-teal))" stopOpacity="0.35" />
          <stop offset="100%" stopColor="hsl(var(--sanctuary-purple))" stopOpacity="0.5" />
        </linearGradient>
        <filter id="unity-soft-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ambient convergence glow */}
      <circle cx={cx} cy={cy} r="38" fill="url(#unity-hub-glow)" />

      {/* outer ring connections — community web */}
      {OUTER_NODES.map((node, i) => {
        const next = OUTER_NODES[(i + 1) % OUTER_NODES.length];
        const x1 = cx + Math.cos(node.angle) * node.radius * 100;
        const y1 = cy + Math.sin(node.angle) * node.radius * 100;
        const x2 = cx + Math.cos(next.angle) * next.radius * 100;
        const y2 = cy + Math.sin(next.angle) * next.radius * 100;
        return (
          <motion.line
            key={`ring-${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="url(#unity-line-grad)"
            strokeWidth="0.15"
            strokeOpacity={0.25}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.25 }}
            transition={{ duration: 1.8, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}

      {/* spokes to center — uniting toward one point */}
      {OUTER_NODES.map((node, i) => {
        const x = cx + Math.cos(node.angle) * node.radius * 100;
        const y = cy + Math.sin(node.angle) * node.radius * 100;
        return (
          <motion.line
            key={`spoke-${i}`}
            x1={x}
            y1={y}
            x2={cx}
            y2={cy}
            stroke="url(#unity-line-grad)"
            strokeWidth="0.2"
            strokeOpacity={0.4}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{ duration: 1.4, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          />
        );
      })}

      {/* traveling pulse along spokes */}
      {OUTER_NODES.map((node, i) => {
        const x = cx + Math.cos(node.angle) * node.radius * 100;
        const y = cy + Math.sin(node.angle) * node.radius * 100;
        const colors = HUE_COLORS[node.hue];
        return (
          <motion.circle
            key={`pulse-${i}`}
            r="0.55"
            fill={`rgba(${colors.glow}, 0.9)`}
            filter="url(#unity-soft-glow)"
            animate={{
              cx: [x, cx],
              cy: [y, cy],
              opacity: [0, 0.85, 0],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: i * 0.45,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* outer nodes */}
      {OUTER_NODES.map((node, i) => {
        const x = cx + Math.cos(node.angle) * node.radius * 100;
        const y = cy + Math.sin(node.angle) * node.radius * 100;
        const colors = HUE_COLORS[node.hue];
        return (
          <motion.g key={`node-${i}`}>
            <motion.circle
              cx={x}
              cy={y}
              r={node.size * 0.55}
              fill={`rgba(${colors.fill}, 0.15)`}
              animate={{ r: [node.size * 0.55, node.size * 0.7, node.size * 0.55] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                delay: node.phase,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx={x}
              cy={y}
              r={node.size * 0.28}
              fill={`rgba(${colors.glow}, 0.75)`}
              filter="url(#unity-soft-glow)"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay: node.phase * 0.5,
                ease: "easeInOut",
              }}
            />
          </motion.g>
        );
      })}

      {/* central hub — where everyone meets */}
      <motion.circle
        cx={cx}
        cy={cy}
        r="4.5"
        fill="hsl(var(--primary) / 0.12)"
        stroke="hsl(var(--primary) / 0.25)"
        strokeWidth="0.2"
        animate={{ r: [4.5, 5.2, 4.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r="2"
        fill="hsl(var(--primary))"
        filter="url(#unity-soft-glow)"
        animate={{ opacity: [0.7, 1, 0.7], r: [1.8, 2.2, 1.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r="1"
        fill="white"
        opacity={0.9}
      />
    </svg>
  );
}

interface FlowParticle {
  x: number;
  y: number;
  progress: number;
  speed: number;
  fromAngle: number;
  fromRadius: number;
  hue: keyof typeof HUE_COLORS;
}

function createFlowParticles(): FlowParticle[] {
  return OUTER_NODES.map((node) => ({
    x: 0,
    y: 0,
    progress: Math.random(),
    speed: 0.0012 + Math.random() * 0.0008,
    fromAngle: node.angle,
    fromRadius: node.radius,
    hue: node.hue,
  }));
}

export function RegistrationUnityBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<FlowParticle[]>(createFlowParticles());
  const rafRef = useRef<number>(0);
  const reducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const blobX = useSpring(mouseX, { stiffness: 35, damping: 20 });
  const blobY = useSpring(mouseY, { stiffness: 35, damping: 20 });

  const orbX1 = useTransform(mouseX, (v) => v * 1.8);
  const orbY1 = useTransform(mouseY, (v) => v * 1.8);
  const orbX2 = useTransform(mouseX, (v) => v * -1.4);
  const orbY2 = useTransform(mouseY, (v) => v * -1.4);
  const networkX = useTransform(mouseX, (v) => v * 0.6);
  const networkY = useTransform(mouseY, (v) => v * 0.6);

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) * 0.025);
      mouseY.set((e.clientY - cy) * 0.025);
    },
    [mouseX, mouseY]
  );

  const handlePointerLeave = useCallback(() => {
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
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.42;

      ctx.clearRect(0, 0, w, h);

      for (const p of particlesRef.current) {
        p.progress += p.speed;
        if (p.progress > 1) p.progress -= 1;

        const t = p.progress;
        const ease = 1 - Math.pow(1 - t, 2.5);
        const fromX = cx + Math.cos(p.fromAngle) * p.fromRadius * scale;
        const fromY = cy + Math.sin(p.fromAngle) * p.fromRadius * scale;
        p.x = fromX + (cx - fromX) * ease;
        p.y = fromY + (cy - fromY) * ease;

        const alpha = Math.sin(t * Math.PI) * 0.55;
        const colors = HUE_COLORS[p.hue];
        const size = 1.5 + Math.sin(t * Math.PI) * 1.2;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 3);
        grad.addColorStop(0, `rgba(${colors.glow}, ${alpha})`);
        grad.addColorStop(1, `rgba(${colors.glow}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 3, 0, Math.PI * 2);
        ctx.fill();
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
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-[hsl(var(--sanctuary-teal))]/[0.06] to-[hsl(var(--sanctuary-purple))]/[0.05]" />
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[hsl(var(--sanctuary-teal))]/[0.08] blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[hsl(var(--sanctuary-purple))]/[0.07] blur-3xl" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* mesh gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/[0.02] to-[hsl(var(--sanctuary-teal))]/[0.04]" />

      <motion.div
        style={{ x: blobX, y: blobY }}
        className="absolute -top-48 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-primary/[0.08] via-[hsl(var(--sanctuary-teal))]/[0.06] to-transparent blur-3xl"
      />
      <motion.div
        style={{ x: blobX, y: blobY }}
        className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[hsl(var(--sanctuary-purple))]/[0.07] blur-3xl"
      />
      <motion.div
        style={{ x: blobX, y: blobY }}
        className="absolute top-1/3 -right-28 h-80 w-80 rounded-full bg-[hsl(var(--sanctuary-teal))]/[0.06] blur-3xl"
      />

      {/* glass orbs — overlapping layers converging */}
      <GlassOrb
        className="left-[8%] top-[22%] h-28 w-28 opacity-70"
        parallaxX={orbX1}
        parallaxY={orbY1}
        delay={0}
      />
      <GlassOrb
        className="right-[10%] top-[30%] h-20 w-20 opacity-60"
        parallaxX={orbX2}
        parallaxY={orbY2}
        delay={1.2}
      />
      <GlassOrb
        className="bottom-[18%] left-[14%] h-16 w-16 opacity-50"
        parallaxX={orbX2}
        parallaxY={orbY1}
        delay={2.4}
      />
      <GlassOrb
        className="bottom-[24%] right-[12%] h-24 w-24 opacity-55"
        parallaxX={orbX1}
        parallaxY={orbY2}
        delay={0.8}
      />

      {/* flow particles canvas */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* unity network */}
      <motion.div
        style={{ x: networkX, y: networkY }}
        className="absolute inset-0 opacity-[0.55] mix-blend-normal"
      >
        <UnityNetworkSvg />
      </motion.div>

      {/* center vignette — draws eye to welcome card */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 48%, transparent 0%, hsl(var(--background) / 0.35) 75%, hsl(var(--background) / 0.65) 100%)",
        }}
      />
    </div>
  );
}
