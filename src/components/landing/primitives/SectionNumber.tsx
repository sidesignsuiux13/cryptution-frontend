import { Parallax } from "./Parallax";

export function SectionNumber({ children }: { children: React.ReactNode }) {
  return (
    <Parallax speed={0.6}>
      <div
        aria-hidden
        className="pointer-events-none select-none font-display font-normal leading-none"
        style={{
          fontSize: "clamp(8rem, 18vw, 16rem)",
          color: "#1E2D45",
          opacity: 0.55,
          letterSpacing: "-0.05em",
        }}
      >
        {children}
      </div>
    </Parallax>
  );
}
