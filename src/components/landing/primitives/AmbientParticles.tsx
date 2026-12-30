import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

/**
 * Soft, ambient blue light dots that drift slowly upward.
 * Decorative only, pointer-events disabled and aria-hidden.
 */
export function AmbientParticles({
  count = 14,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        // Deterministic pseudo-random so layout is stable.
        const r1 = Math.sin(i * 12.9898) * 43758.5453;
        const r2 = Math.sin(i * 78.233) * 43758.5453;
        const r3 = Math.sin(i * 39.346) * 43758.5453;
        return {
          left: ((r1 - Math.floor(r1)) * 100).toFixed(2) + "%",
          top: ((r2 - Math.floor(r2)) * 100).toFixed(2) + "%",
          size: 2 + ((r3 - Math.floor(r3)) * 4),
          duration: 14 + ((r1 - Math.floor(r1)) * 12),
          delay: (r2 - Math.floor(r2)) * 8,
          opacity: 0.25 + ((r3 - Math.floor(r3)) * 0.35),
        };
      }),
    [count],
  );

  if (prefersReduced) return null;

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            background: "radial-gradient(circle, rgba(188,209,233,0.9) 0%, rgba(188,209,233,0) 70%)",
            filter: "blur(0.5px)",
            willChange: "transform, opacity",
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0, d.opacity, d.opacity, 0],
            y: [0, -40, -80, -120],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}