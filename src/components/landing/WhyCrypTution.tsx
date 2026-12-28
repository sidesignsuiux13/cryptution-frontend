import { cn } from "@/lib/utils";
import chessImg from "@/assets/chess 1.png";
import bridgeImg from "@/assets/bridge 1.png";
import penImg from "@/assets/pen 1.png";
import dumbellImg from "@/assets/dumbell 1.png";
import leafImg from "@/assets/leaf 1.png";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

type WhyCard = {
  punch: string;
  image: string;
  statement: string;
  body: string;
};

const cards: WhyCard[] = [
  {
    punch: "Discipline",
    image: chessImg,
    statement: "Profitable trading is not luck. It is discipline, and discipline can be learned.",
    body: "Sustainable success comes from knowledge, structure, and responsible risk management, not speculation or market noise.",
  },
  {
    punch: "Structure",
    image: bridgeImg,
    statement: "The crypto economy does not lack opportunity. What it lacks is structure.",
    body: "Millions enter the market, but few have access to a credible pathway combining education, practice, and progression.",
  },
  {
    punch: "Profession",
    image: penImg,
    statement: "Trading is a profession. It deserves to be treated like one.",
    body: "Like any profession, crypto mastery requires learning, practice, assessment, and continuous improvement.",
  },
  {
    punch: "Practice",
    image: dumbellImg,
    statement: "You cannot learn trading by watching someone else trade.",
    body: "Real understanding comes from experience. Simulation, application, and performance feedback are the learning process.",
  },
  {
    punch: "Legacy",
    image: leafImg,
    statement: "The best traders do more than build wealth. They build the next generation of traders.",
    body: "Knowledge creates value, but shared knowledge creates ecosystems. True mastery is measured by performance and contribution.",
  },
];

const cardGridClass = "sm:grid-cols-[minmax(130px,30%)_1fr]";

function WhyCardItem({ card }: Readonly<{ card: WhyCard }>) {
  return (
    <article
      className={cn(
        "group grid h-full min-h-[150px] grid-cols-1 overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]",
        "transition-[transform,box-shadow,border-color] duration-300 ease-out",
        "hover:-translate-y-1 hover:scale-[1.01] hover:border-primary/40 hover:shadow-[var(--shadow-card-hover)]",
        cardGridClass,
      )}
    >
      <div className="relative flex min-h-[150px] items-center justify-center overflow-hidden bg-muted/50 sm:min-h-0">
        <img
          src={card.image}
          alt=""
          className="h-[88%] w-[88%] object-contain transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          decoding="async"
        />
        <div
          aria-hidden
          className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-80"
          style={{
            background: "linear-gradient(to right, transparent 0%, var(--background) 100%)",
          }}
        />
        <span className="absolute bottom-[10px] left-[14px] text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground transition-colors duration-300 group-hover:text-accent">
          {card.punch}
        </span>
      </div>
      <div className="flex w-full min-w-0 flex-col justify-center px-6 py-5 sm:px-8 sm:py-6">
        <p className="text-[16px] font-medium leading-[1.55] text-foreground transition-colors duration-300">
          {card.statement}
        </p>
        <p className="mt-2 text-[14px] leading-[1.65] text-muted-foreground transition-colors duration-300 group-hover:text-foreground/70">
          {card.body}
        </p>
      </div>
    </article>
  );
}

export function WhyCrypTution() {
  const topCards = cards.slice(0, 4);
  const legacyCard = cards[4];

  return (
    <section className="section-pad relative overflow-hidden bg-transparent">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="max-w-4xl">
          <SectionBadge>Why CrypTution</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight min-[520px]:whitespace-nowrap"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Built on <span style={{ color: "#4A9FFF" }}>conviction,</span> not hype.
          </SplitHeading>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {topCards.map((card, index) => (
            <Reveal key={card.punch} delay={index * 0.05} className="h-full">
              <WhyCardItem card={card} />
            </Reveal>
          ))}

          <div className="flex justify-center md:col-span-2">
            <Reveal delay={0.2} className="h-full w-full md:w-[calc((100%-1.25rem)/2)]">
              <WhyCardItem card={legacyCard} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
