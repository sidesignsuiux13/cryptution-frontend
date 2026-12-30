import { motion } from "framer-motion";
import { Sparkles } from "@/components/icons";
import { cn } from "@/lib/utils";

type RobotTutorVisualProps = {
  className?: string;
};

const hologramPoints = "6,44 22,38 38,40 54,26 70,30 86,18 102,22 118,12";

export function RobotTutorVisual({ className }: Readonly<RobotTutorVisualProps>) {
  return (
    <div
      className={cn("relative mx-auto aspect-square w-full max-w-[420px]", className)}
      style={{ perspective: "1400px" }}
    >
      <div
        aria-hidden
        className="absolute inset-[8%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(188,209,233,0.28),rgba(8,33,63,0.08),transparent_70%)] blur-2xl"
      />

      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ y: [0, -12, 0], rotateX: [3, -2, 3], rotateY: [-4, 4, -4] }}
        transition={{ duration: 6.5, ease: "easeInOut", repeat: Infinity }}
      >
        {/* Hologram chart */}
        <motion.div
          animate={{ y: [0, -6, 0], rotateY: [-18, -14, -18] }}
          transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
          className="absolute right-[2%] top-[14%] z-20 w-[58%]"
          style={{ transform: "translateZ(80px) rotateY(-16deg)" }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-accent/35 bg-accent/[0.08] p-3 shadow-[0_0_40px_rgba(188,209,233,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl">
            <motion.div
              aria-hidden
              animate={{ opacity: [0.15, 0.45, 0.15] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(188,209,233,0.12),transparent_55%)]"
            />
            <motion.div
              aria-hidden
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 3.5, ease: "linear", repeat: Infinity, repeatDelay: 1 }}
              className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-accent/20 to-transparent"
            />

            <div className="relative flex items-center justify-between">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent">Hologram</p>
              <span className="flex items-center gap-1.5 text-[9px] text-emerald-400">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>Live chart</span>
              </span>
            </div>

            <svg viewBox="0 0 124 48" className="relative mt-2 h-20 w-full" aria-hidden>
              <defs>
                <linearGradient id="holoFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(188,209,233,0.4)" />
                  <stop offset="100%" stopColor="rgba(188,209,233,0)" />
                </linearGradient>
              </defs>
              {[12, 24, 36, 48].map((y) => (
                <line key={y} x1="0" y1={y} x2="124" y2={y} stroke="rgba(188,209,233,0.12)" strokeWidth="0.5" />
              ))}
              <motion.path
                d={`M ${hologramPoints} L 118,48 L 6,48 Z`}
                fill="url(#holoFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.5, 0.85, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.polyline
                points={hologramPoints}
                fill="none"
                stroke="#7DD3FC"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <div className="mt-1 flex justify-between text-[9px] text-muted-foreground">
              <span>BTC trend</span>
              <span className="text-emerald-400">+2.4%</span>
            </div>

            <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-accent/50" />
            <span className="absolute right-2 top-2 h-3 w-3 border-r border-t border-accent/50" />
            <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-accent/50" />
            <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-accent/50" />
          </div>

          <div
            aria-hidden
            className="mx-auto mt-2 h-10 w-px bg-gradient-to-b from-accent/60 to-transparent"
            style={{ transform: "translateZ(-10px)" }}
          />
        </motion.div>

        {/* Coach badge */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.8, ease: "easeInOut", repeat: Infinity, delay: 0.5 }}
          className="absolute left-[6%] top-[10%] z-30 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[10px] font-medium text-foreground shadow-lg backdrop-blur-md"
          style={{ transform: "translateZ(100px)" }}
        >
          <Sparkles className="h-3 w-3 text-accent" />
          Learning coach
        </motion.div>

        {/* Robot body */}
        <div
          className="absolute bottom-[6%] left-1/2 z-10 w-[52%]"
          style={{ transform: "translateX(-50%) translateZ(40px)" }}
        >
          {/* Head */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
            className="relative mx-auto w-[78%]"
          >
            <div className="relative rounded-[28px] border border-white/12 bg-gradient-to-b from-white/[0.14] to-white/[0.04] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl">
              <div className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_rgba(188,209,233,0.8)]" />
              <div className="flex items-center justify-center gap-4">
                <motion.div
                  animate={{ scaleY: [1, 0.12, 1] }}
                  transition={{ duration: 0.18, repeat: Infinity, repeatDelay: 3.2 }}
                  className="h-3 w-3 rounded-full bg-accent shadow-[0_0_14px_rgba(188,209,233,0.7)]"
                />
                <motion.div
                  animate={{ scaleY: [1, 0.12, 1] }}
                  transition={{ duration: 0.18, repeat: Infinity, repeatDelay: 3.2 }}
                  className="h-3 w-3 rounded-full bg-accent shadow-[0_0_14px_rgba(188,209,233,0.7)]"
                />
              </div>
              <div className="mx-auto mt-3 h-1 w-8 rounded-full bg-white/20" />
            </div>
          </motion.div>

          {/* Neck */}
          <div className="mx-auto h-3 w-[18%] rounded-b-md bg-white/10" />

          {/* Torso */}
          <div className="relative rounded-[24px] border border-white/10 bg-gradient-to-b from-white/[0.1] to-white/[0.03] px-5 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl">
            <div className="mx-auto h-1.5 w-12 rounded-full bg-accent/40" />
            <div className="mt-4 flex justify-center gap-2">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.6, delay: i * 0.25, repeat: Infinity }}
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
              ))}
            </div>

            {/* Arms */}
            <div className="absolute -left-3 top-1/2 h-14 w-5 -translate-y-1/2 rounded-full border border-white/8 bg-white/[0.06]" />
            <div className="absolute -right-3 top-1/2 h-14 w-5 -translate-y-1/2 rounded-full border border-white/8 bg-white/[0.06]" />
          </div>

          {/* Base */}
          <div className="mx-auto mt-2 h-2 w-[70%] rounded-full bg-white/[0.06]" />
        </div>

        {/* Hologram projector beam from chest */}
        <motion.div
          aria-hidden
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute left-[38%] top-[42%] z-0 h-24 w-16 origin-bottom -rotate-[28deg] bg-gradient-to-t from-accent/30 via-accent/10 to-transparent blur-sm"
          style={{ transform: "translateZ(20px) rotate(-28deg)" }}
        />

        {/* Floating data chips */}
        <motion.span
          animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-[28%] left-[4%] z-20 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[9px] text-muted-foreground backdrop-blur-md"
          style={{ transform: "translateZ(60px)" }}
        >
          Risk check
        </motion.span>
        <motion.span
          animate={{ y: [0, 6, 0], x: [0, -3, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 0.6 }}
          className="absolute bottom-[22%] right-[6%] z-20 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[9px] text-muted-foreground backdrop-blur-md"
          style={{ transform: "translateZ(55px)" }}
        >
          Not a chatbot
        </motion.span>
      </motion.div>
    </div>
  );
}
