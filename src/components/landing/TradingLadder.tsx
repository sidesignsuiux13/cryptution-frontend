import { tradingLadder } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

export function TradingLadder() {
  return (
    <section id="trading-ladder" className="section-tone-2 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionBadge>{tradingLadder.badge}</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            From Curiosity to <span style={{ color: "#4A9FFF" }}>Institutional Discipline</span>
          </SplitHeading>
          <div className="mt-7 space-y-5">
            {tradingLadder.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="text-base font-normal leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {tradingLadder.levels.map((level, i) => (
            <Reveal key={level.n} delay={i * 0.08}>
              <div className="glass-card relative h-full overflow-hidden p-8 hover:border-primary/40 hover:shadow-[0_8px_40px_rgba(30,99,255,0.18)]">
                <div className="pillar-number font-display text-7xl font-normal leading-none">{level.n}</div>
                <h3 className="mt-5 font-display text-2xl font-normal text-foreground">{level.title}</h3>
                <p className="mt-2 text-xs font-normal uppercase tracking-[0.16em] text-accent">{level.tagline}</p>
                <p className="mt-4 text-sm font-normal leading-relaxed text-muted-foreground">{level.desc}</p>
                <div className="absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-sm font-normal leading-relaxed text-muted-foreground">{tradingLadder.closing}</p>
        </Reveal>
      </div>
    </section>
  );
}
