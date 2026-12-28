import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { communityCards } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";
import { TiltCard } from "./primitives/TiltCard";
import mentorship from "@/assets/community-mentorship.jpg";
import events from "@/assets/community-events.jpg";
import challenges from "@/assets/community-challenges.jpg";
import discussions from "@/assets/community-discussions.jpg";
import learningCentres from "@/assets/community-learning-centres.jpg";

const images = [events, mentorship, discussions, challenges, learningCentres];

export function Community() {
  return (
    <section id="community" className="section-tone-1 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <SectionBadge>Community</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Learning does not stop at{" "}
            <span style={{ color: "#4A9FFF" }}>certification.</span>
          </SplitHeading>
          <p className="mt-7 text-base font-normal leading-relaxed text-muted-foreground">
            People grow fastest when they learn with others who share their
            goals. The CrypTution community brings investors, advisors, traders
            and mentors together to keep learning, compare notes and back each
            other through every market cycle.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {communityCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <TiltCard className="glass-card group relative h-full overflow-hidden p-0 hover:border-primary/40 hover:shadow-[0_8px_40px_rgba(30,99,255,0.18)]">
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={images[i]}
                    alt={c.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="card-image-overlay-soft absolute inset-0" />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl font-normal">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal text-muted-foreground">
                    {c.desc}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Link
            to="/community"
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-5 py-2.5 text-xs font-normal tracking-wide text-accent hover:bg-accent/20"
          >
            Explore the community <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
