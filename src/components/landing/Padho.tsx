import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";
import { SectionBadge } from "./primitives/SectionBadge";
import { SectionNumber } from "./primitives/SectionNumber";
import { FlipCard, FlipCardBack, FlipCardFront } from "@/components/ui/flip-card";
import researchReportsImg from "@/assets/research-reports.png";
import marketImg from "@/assets/market.png";
import blockchainImg from "@/assets/blockchain.png";
import web3GuideImg from "@/assets/web3-guide.png";

const items = [
  {
    image: researchReportsImg,
    title: "Research Reports",
    desc: "Institution-grade analysis on emerging digital assets and market structure.",
    flipDirection: "horizontal" as const,
  },
  {
    image: marketImg,
    title: "Market Insights",
    desc: "Weekly briefings on macro flows, on-chain data, and trading regimes.",
    flipDirection: "vertical" as const,
  },
  {
    image: blockchainImg,
    title: "Blockchain Fundamentals",
    desc: "Deep primers on consensus, scaling, and the architecture of value.",
    flipDirection: "vertical" as const,
  },
  {
    image: web3GuideImg,
    title: "Web3 Guides",
    desc: "Practical playbooks for navigating decentralized protocols and tokens.",
    flipDirection: "horizontal" as const,
  },
];

export function Padho() {
  return (
    <section id="padho" className="section-pad relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "var(--gradient-section-a)" }} />
      <div className="pointer-events-none absolute -top-10 right-4 -z-10 md:right-12">
        <SectionNumber>01</SectionNumber>
      </div>
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:px-10 lg:grid-cols-[55fr_45fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <SectionBadge number="01">Padho</SectionBadge>
            <SplitHeading className="mt-7 font-display font-normal leading-[1.02] tracking-tight text-foreground" style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}>
              A <span style={{ color: "#4A9FFF" }}>research library</span> for the digital era.
            </SplitHeading>
            <p className="mt-7 max-w-md text-base font-normal leading-relaxed text-muted-foreground">
              Long-form essays, original research, and expert breakdowns, written
              with the rigor of a financial institution and the clarity of a great teacher.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <FlipCard flipDirection={it.flipDirection} className="aspect-square w-full cursor-pointer">
                <FlipCardFront className="overflow-hidden rounded-2xl bg-white">
                  <img
                    src={it.image}
                    alt={it.title}
                    loading="lazy"
                    className="size-full scale-[1.18] object-cover object-center"
                  />
                </FlipCardFront>
                <FlipCardBack className="glass-card flex flex-col items-center justify-center rounded-2xl border border-primary/30 px-6 py-8 text-center shadow-[0_8px_40px_rgba(30,99,255,0.15)]">
                  <h3 className="font-display text-xl font-normal text-foreground md:text-2xl">{it.title}</h3>
                  <p className="mt-4 text-sm font-normal leading-relaxed text-muted-foreground md:text-base">
                    {it.desc}
                  </p>
                </FlipCardBack>
              </FlipCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
