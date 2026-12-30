import { cn } from "@/lib/utils";
import balanceImg from "@/assets/balance.svg";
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
    punch: "Structure",
    image: bridgeImg,
    statement: "A clear path, not scattered content.",
    body: "Most people learn crypto from reels, group chats and tips. We take you step by step, from first principles to practice, in an order that makes sense and with Indian examples, rupee figures and Indian tax rules throughout.",
  },
  {
    punch: "Practice",
    image: dumbellImg,
    statement: "You cannot learn markets by watching someone else.",
    body: "Practise in simulated markets with virtual capital, see where your decisions lead and learn from them before real money is involved.",
  },
  {
    punch: "Certification",
    image: penImg,
    statement: "Earned, not attended.",
    body: "Every certificate rests on assessments with pass marks set in advance. We measure discipline and process, never profit.",
  },
  {
    punch: "Practitioners",
    image: chessImg,
    statement: "Taught by people who work in the markets.",
    body: "Lessons carry the judgement of people who see the market every day, not theory read out from slides.",
  },
  {
    punch: "Independence",
    image: balanceImg,
    statement: "Education, never advice.",
    body: "No tips, no token calls and no promise of returns. We teach you how to think, and every decision stays yours.",
  },
  {
    punch: "Legacy",
    image: leafImg,
    statement: "Learn it, then pass it on.",
    body: "Knowledge grows when it is shared. Our learners go on to become peers, mentors and teachers, helping the next generation learn the right way.",
  },
];

const cardGridClass = "sm:grid-cols-[minmax(130px,30%)_1fr]";

function WhyCardItem({ card }: Readonly<{ card: WhyCard }>) {
  return (
    <article
      className={cn(
        "why-card grid h-full min-h-[150px] grid-cols-1 overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]",

        cardGridClass,
      )}
    >
      <div className="relative flex min-h-[150px] items-center justify-center overflow-hidden bg-muted/50 sm:min-h-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--card),var(--background))]" />
        <div className="absolute inset-x-0 top-1 bottom-7 grid place-items-center [container-type:size]">
          <img
            src={card.image}
            alt=""
            className={cn(
              "absolute aspect-square max-w-none object-contain object-center",
              card.image === bridgeImg && "w-[min(96cqw,205cqh)]",
              card.image === dumbellImg && "w-[min(105cqw,182cqh)]",
              card.image === penImg && "w-[min(145cqw,119cqh)] rotate-[32deg]",
              card.image === chessImg && "w-[min(175cqw,118cqh)]",
              card.image === balanceImg && "w-[min(94cqw,103cqh)]",
              card.image === leafImg && "w-[min(165cqw,115cqh)]",
            )}
            loading="lazy"
            decoding="async"
          />
        </div>
        <span className="absolute bottom-[10px] left-[14px] text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground">
          {card.punch}
        </span>
      </div>
      <div className="flex w-full min-w-0 flex-col justify-center px-6 py-5 sm:px-8 sm:py-6">
        <p className="text-[16px] font-medium leading-[1.55] text-foreground transition-colors duration-300">
          {card.statement}
        </p>
        <p className="mt-2 text-[14px] leading-[1.65] text-muted-foreground">
          {card.body}
        </p>
      </div>
    </article>
  );
}

export function WhyCrypTution() {
  return (
    <section
      id="why-cryptution"
      className="section-pad relative overflow-hidden bg-transparent"
    >
      <div className="page-gutters">
        <Reveal className="max-w-4xl">
          <SectionBadge>Why CrypTution</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight text-balance"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Built on <span className="text-accent">substance,</span> not
            hype.
          </SplitHeading>
        </Reveal>

        <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-4 lg:grid-cols-2 md:gap-5">
          {cards.map((card, index) => (
            <Reveal key={card.punch} delay={index * 0.05} className="h-full">
              <WhyCardItem card={card} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
