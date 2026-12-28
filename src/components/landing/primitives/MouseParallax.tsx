import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useEffect, type CSSProperties, type ReactNode } from "react";
import { useIsCoarsePointer } from "@/hooks/use-media-query";

/**
 * Translates children by a small amount based on global mouse position.
 * strength: ~10-30 px of max travel.
 */
export function MouseParallax({
  children,
  strength = 14,
  className,
  style,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const y = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (prefersReduced || isCoarsePointer) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mx.set(nx * strength);
      my.set(ny * strength);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, strength, prefersReduced, isCoarsePointer]);

  if (prefersReduced || isCoarsePointer) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div className={className} style={{ ...style, x, y, willChange: "transform" }}>
      {children}
    </motion.div>
  );
}