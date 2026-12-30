import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode, type MouseEvent } from "react";
import { useIsCoarsePointer } from "@/hooks/use-media-query";

export function MagneticButton({
  children,
  className,
  style,
  strength = 0.25,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  strength?: number;
  as?: "div" | "span";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isCoarsePointer || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Comp = motion[as] as typeof motion.div;
  if (prefersReduced || isCoarsePointer) {
    return (
      <Comp ref={ref as never} className={className} style={{ ...style, display: "inline-block" }}>
        {children}
      </Comp>
    );
  }

  return (
    <Comp
      ref={ref as never}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{ ...style, x: sx, y: sy, willChange: "transform", display: "inline-block" }}
    >
      {children}
    </Comp>
  );
}