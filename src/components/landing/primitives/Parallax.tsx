import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Wraps children with a Y-axis scroll-parallax translation.
 * speed: 0.2 = background, 0.5 = mid, 0.8 = foreground. Range ~[-1, 1].
 */
export function Parallax({
  children,
  speed = 0.3,
  className,
  style,
  as = "div",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "section" | "span";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Translate up to ±120px scaled by speed.
  const y = useTransform(scrollYProgress, [0, 1], [120 * speed, -120 * speed]);

  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      ref={ref as never}
      className={className}
      style={{ ...style, y: prefersReduced ? 0 : y, willChange: "transform" }}
    >
      {children}
    </Comp>
  );
}