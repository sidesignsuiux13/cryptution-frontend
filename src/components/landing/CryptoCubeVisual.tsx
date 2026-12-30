import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type CryptoCubeVisualProps = {
  className?: string;
};

const CUBE_SIZE = 148;
const HALF = CUBE_SIZE / 2;

type FaceConfig = {
  id: string;
  transform: string;
  symbol: string;
  label: string;
  glow: string;
  border: string;
  bg: string;
};

const faces: FaceConfig[] = [
  {
    id: "front",
    transform: `rotateY(0deg) translateZ(${HALF}px)`,
    symbol: "₿",
    label: "BTC",
    glow: "rgba(251,191,36,0.45)",
    border: "rgba(251,191,36,0.35)",
    bg: "linear-gradient(145deg, rgba(251,191,36,0.18), rgba(8,33,63,0.85))",
  },
  {
    id: "back",
    transform: `rotateY(180deg) translateZ(${HALF}px)`,
    symbol: "◎",
    label: "SOL",
    glow: "rgba(192,132,252,0.45)",
    border: "rgba(192,132,252,0.35)",
    bg: "linear-gradient(145deg, rgba(192,132,252,0.18), rgba(8,33,63,0.85))",
  },
  {
    id: "right",
    transform: `rotateY(90deg) translateZ(${HALF}px)`,
    symbol: "Ξ",
    label: "ETH",
    glow: "rgba(139,92,246,0.45)",
    border: "rgba(139,92,246,0.35)",
    bg: "linear-gradient(145deg, rgba(139,92,246,0.18), rgba(8,33,63,0.85))",
  },
  {
    id: "left",
    transform: `rotateY(-90deg) translateZ(${HALF}px)`,
    symbol: "₿",
    label: "BTC",
    glow: "rgba(251,191,36,0.35)",
    border: "rgba(251,191,36,0.25)",
    bg: "linear-gradient(145deg, rgba(251,191,36,0.12), rgba(8,33,63,0.9))",
  },
  {
    id: "top",
    transform: `rotateX(90deg) translateZ(${HALF}px)`,
    symbol: "Ξ",
    label: "ETH",
    glow: "rgba(139,92,246,0.35)",
    border: "rgba(139,92,246,0.25)",
    bg: "linear-gradient(145deg, rgba(139,92,246,0.12), rgba(8,33,63,0.9))",
  },
  {
    id: "bottom",
    transform: `rotateX(-90deg) translateZ(${HALF}px)`,
    symbol: "◎",
    label: "SOL",
    glow: "rgba(192,132,252,0.35)",
    border: "rgba(192,132,252,0.25)",
    bg: "linear-gradient(145deg, rgba(192,132,252,0.12), rgba(8,33,63,0.9))",
  },
];

function CubeFace({ face }: Readonly<{ face: FaceConfig }>) {
  return (
    <div
      className="absolute flex flex-col items-center justify-center border backdrop-blur-md"
      style={{
        width: CUBE_SIZE,
        height: CUBE_SIZE,
        transform: face.transform,
        background: face.bg,
        borderColor: face.border,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.12), 0 0 32px ${face.glow}`,
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
    >
      <span className="font-display text-4xl font-normal text-foreground/95">{face.symbol}</span>
      <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {face.label}
      </span>
    </div>
  );
}

export function CryptoCubeVisual({ className }: Readonly<CryptoCubeVisualProps>) {
  return (
    <div
      className={cn("relative flex aspect-square w-full max-w-[420px] items-center justify-center", className)}
      style={{ perspective: "900px" }}
    >
      <div
        aria-hidden
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(188,209,233,0.25),rgba(139,92,246,0.08),transparent_68%)] blur-3xl"
      />

      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        className="absolute h-[55%] w-[55%] rounded-full border border-accent/15"
      />

      <div
        className="relative"
        style={{
          width: CUBE_SIZE,
          height: CUBE_SIZE,
          transformStyle: "preserve-3d",
          transform: "rotateX(22deg)",
        }}
      >
        <div className="crypto-cube-spin relative h-full w-full">
          {faces.map((face) => (
            <CubeFace key={face.id} face={face} />
          ))}
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, ease: "easeInOut", repeat: Infinity }}
        className="absolute bottom-[8%] rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-md"
      >
        BTC · ETH · SOL
      </motion.div>
    </div>
  );
}
