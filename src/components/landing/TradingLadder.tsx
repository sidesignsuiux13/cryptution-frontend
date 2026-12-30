import { StageMark } from "./StageMark";
import { tradingLadder } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

import foundation from "@/assets/trader-trees/01-Foundation.webp";
import advanced from "@/assets/trader-trees/02-Advanced.webp";
import expert from "@/assets/trader-trees/03-Expert.webp";
import master from "@/assets/trader-trees/04-Master.webp";

const trees = [foundation, advanced, expert, master];

export function TradingLadder() {
  return (
    <section
      id="trading-ladder"
      className="section-tone-2 relative overflow-hidden"
    >
      <div className="page-gutters">
        <Reveal className="mx-auto max-w-6xl text-center">
          <SectionBadge>{tradingLadder.badge}</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            From Curiosity to{" "}
            <span className="text-accent">Institutional Discipline</span>
          </SplitHeading>
          <div className="mt-7 space-y-5 text-pretty">
            {tradingLadder.intro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-base font-normal leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid auto-rows-fr gap-6 lg:grid-cols-2">
          {tradingLadder.levels.map((level, i) => (
            <Reveal key={level.n} delay={i * 0.08} className="@container">
              <article
                data-level={level.n}
                className="trader-card relative h-full rounded-2xl border border-border"
              >
                <StageMark index={i} trader />
                <h3 className="mt-5 font-display text-[1.625rem] leading-tight font-normal text-foreground">
                  {level.title}
                </h3>
                <p className="mt-2 text-lg font-medium text-accent">
                  {level.tagline}
                </p>
                <p className="mt-4 text-lg font-normal leading-[1.55] text-muted-foreground">
                  {level.desc}
                </p>
                <img
                  src={trees[i]}
                  alt=""
                  loading="lazy"
                  width={800}
                  height={800}
                />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-6xl text-center">
          <p className="text-sm font-normal leading-relaxed text-muted-foreground">
            {tradingLadder.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
