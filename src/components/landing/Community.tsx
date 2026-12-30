import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "@/components/icons";
import { communityCards } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";
import mentorship from "@/assets/community-mentorship.jpg";
import events from "@/assets/community-events.jpg";
import challenges from "@/assets/community-challenges.jpg";
import discussions from "@/assets/community-discussions.jpg";
import learningCentres from "@/assets/community-learning-centres.jpg";

const images = [events, mentorship, discussions, challenges, learningCentres];

export function Community() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section id="community" className="section-tone-1 relative overflow-hidden">
      <div className="page-gutters">
        <Reveal className="mx-auto max-w-4xl text-center">
          <SectionBadge>Community</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Learning does not stop at{" "}
            <span className="text-accent">certification.</span>
          </SplitHeading>
          <p className="mt-7 text-base font-normal leading-relaxed text-muted-foreground">
            People grow fastest when they learn with others who share their
            goals. The CrypTution community brings investors, advisors, traders
            and mentors together to keep learning, compare notes and back each
            other through every market cycle.
          </p>
        </Reveal>

        <div className="mt-14 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {communityCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <button
                type="button"
                className="community-card"
                aria-expanded={activeCard === i}
                aria-label={c.title}
                aria-describedby={`community-description-${i}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveCard(i);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setActiveCard(null);
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setActiveCard(i);
                }}
                onBlur={() => setActiveCard(null)}
                onClick={() => setActiveCard(activeCard === i ? null : i)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setActiveCard(null);
                }}
              >
                <img
                  src={images[i]}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="community-caption">
                  <span className="text-xl font-semibold leading-tight tracking-tight">
                    {c.title}
                  </span>
                  <span id={`community-description-${i}`} className="mt-3 text-sm leading-relaxed">
                    {c.desc}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            to="/community"
            className="btn-ghost inline-flex items-center gap-2 text-sm"
          >
            Explore the community <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
