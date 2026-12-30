import { motion } from "framer-motion";
import highresStackImg from "@/assets/Highresstack.png";
import { cn } from "@/lib/utils";

type FloatingStackImageProps = {
  className?: string;
};

export function FloatingStackImage({ className }: Readonly<FloatingStackImageProps>) {
  return (
    <div className={cn("relative", className)} style={{ perspective: "1200px" }}>
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, -16, 0],
          rotateX: [5, -5, 5],
          rotateY: [-8, 8, -8],
        }}
        transition={{
          duration: 5.5,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <img
          src={highresStackImg}
          alt="Layered AI learning stack"
          className="h-auto w-full object-contain drop-shadow-[0_28px_56px_rgba(188,209,233,0.35)]"
        />
      </motion.div>
    </div>
  );
}
