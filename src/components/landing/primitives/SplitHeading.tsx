import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactNode,
} from "react";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.065, delayChildren: 0.05 } },
};

const word: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
  },
};

function splitNode(node: ReactNode, path = "root"): ReactNode {
  return Children.map(node, (child, index) => {
    if (typeof child === "string") {
      const parts = child.split(/(\s+)/);
      return parts.map((part, partIndex) => {
        if (part === "" || /^\s+$/.test(part)) return part;
        return (
          <motion.span
            key={`${path}-${partIndex}-${part}`}
            variants={word}
            className="inline-block will-change-transform"
          >
            {part}
          </motion.span>
        );
      });
    }
    if (isValidElement(child)) {
      const inner = splitNode(
        (child.props as { children?: ReactNode }).children,
        `${path}-${index}`,
      );
      return cloneElement(
        child,
        { key: child.key ?? `${path}-node-${index}` },
        inner,
      );
    }
    return child;
  });
}

type HeadingTag = "h1" | "h2" | "h3";

export function SplitHeading({
  as = "h2",
  className,
  style,
  children,
}: {
  as?: HeadingTag;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      style={style}
      initial={reduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={container}
    >
      {splitNode(children)}
    </M>
  );
}
