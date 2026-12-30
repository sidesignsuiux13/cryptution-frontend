import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import { Brain, TrendingUp, Wallet } from "@/components/icons";
import { cn } from "@/lib/utils";

type TradingHubVisualProps = {
  className?: string;
};

const chartPoints = "8,52 28,44 48,48 68,28 88,32 108,18 128,22 148,10";

function GlassCard({
  children,
  className,
  style,
  float,
}: Readonly<{
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  float: { y: number[]; rotate: number[]; duration: number; delay?: number };
}>) {
  return (
    <motion.div
      animate={{ y: float.y, rotate: float.rotate }}
      transition={{
        duration: float.duration,
        ease: "easeInOut",
        repeat: Infinity,
        delay: float.delay ?? 0,
      }}
      className={cn(
        "relative overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.04] p-4 shadow-[0_24px_64px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl",
        className,
      )}
      style={style}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.08] to-transparent"
      />
      {children}
    </motion.div>
  );
}

export function TradingHubVisual({ className }: Readonly<TradingHubVisualProps>) {
  return (
    <div
      className={cn("relative mx-auto aspect-[4/5] w-full max-w-[400px] sm:aspect-[5/6]", className)}
      style={{ perspective: "1400px" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(188,209,233,0.22),rgba(255,255,255,0.03),transparent_68%)]"
      />

      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateX: [4, -3, 4], rotateY: [-5, 5, -5] }}
        transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
      >
        {/* Chart card — center hero */}
        <GlassCard
          float={{ y: [0, -10, 0], rotate: [-1, 1, -1], duration: 5.2 }}
          className="absolute left-1/2 top-[18%] z-10 w-[78%] -translate-x-1/2 px-4 py-4 sm:w-[82%]"
          style={{ transform: "translateZ(60px)" }}
        >
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Market View
              </p>
              <p className="mt-1 font-display text-2xl font-normal text-foreground">BTC / USDT</p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
              <TrendingUp className="h-3.5 w-3.5" />
              +2.4%
            </div>
          </div>

          <div className="relative mt-5 h-24">
            <svg viewBox="0 0 156 60" className="h-full w-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(188,209,233,0.35)" />
                  <stop offset="100%" stopColor="rgba(188,209,233,0)" />
                </linearGradient>
                <linearGradient id="chartLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--brand-on-navy)" />
                  <stop offset="100%" stopColor="#7DD3FC" />
                </linearGradient>
              </defs>
              <motion.path
                d={`M ${chartPoints} L 148,60 L 8,60 Z`}
                fill="url(#chartFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.3 }}
              />
              <motion.polyline
                points={chartPoints}
                fill="none"
                stroke="url(#chartLine)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                cx="148"
                cy="10"
                r="4"
                fill="var(--brand-on-navy)"
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ delay: 1.4, duration: 2.4, repeat: Infinity }}
              />
            </svg>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3 text-[11px] text-muted-foreground">
            <span>24h volume</span>
            <span className="font-medium text-foreground/80">$28.4B</span>
          </div>
        </GlassCard>

        {/* AI brain card — top right */}
        <GlassCard
          float={{ y: [0, -12, 0], rotate: [1.5, -1.5, 1.5], duration: 4.6, delay: 0.4 }}
          className="absolute right-0 top-0 z-20 w-[46%] px-3 py-3 sm:w-[42%]"
          style={{ transform: "translateZ(90px)" }}
        >
          <div className="relative flex flex-col items-center text-center">
            <div className="relative flex h-12 w-12 items-center justify-center">
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-full border border-accent/30"
                animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2.8, repeat: Infinity }}
              />
              <motion.span
                aria-hidden
                className="absolute inset-1 rounded-full border border-accent/20"
                animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.1, 0.35] }}
                transition={{ duration: 2.8, delay: 0.4, repeat: Infinity }}
              />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                <Brain className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              AI Learning
            </p>
            <p className="mt-0.5 text-xs font-medium text-foreground">Adapting your path</p>
          </div>
        </GlassCard>

        {/* Wallet card — bottom left */}
        <GlassCard
          float={{ y: [0, 10, 0], rotate: [-1.5, 1.5, -1.5], duration: 5.8, delay: 0.8 }}
          className="absolute bottom-[8%] left-0 z-20 w-[50%] px-3 py-3 sm:w-[46%]"
          style={{ transform: "translateZ(75px)" }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-foreground/90">
              <Wallet className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Sim Portfolio
              </p>
              <p className="truncate font-display text-lg font-normal text-foreground">₹4,82,000</p>
              <p className="text-[10px] text-emerald-400">+8.2% this month</p>
            </div>
          </div>

          <div className="mt-3 flex gap-1.5">
            {["BTC", "ETH", "SOL"].map((asset) => (
              <span
                key={asset}
                className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 text-[9px] font-medium text-muted-foreground"
              >
                {asset}
              </span>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
