import { createFileRoute, Link } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { marketDisclaimer, seo } from "@/lib/content";
import { Newspaper, Gauge, Activity } from "lucide-react";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { TradingViewWidget } from "@/components/landing/TradingViewWidget";
import { Reveal } from "@/components/landing/primitives/Reveal";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";
import { SplitHeading } from "@/components/landing/primitives/SplitHeading";
import { StatTile } from "@/components/landing/primitives/StatTile";

const news = [
  { tag: "Market", title: "Curated developments across digital asset markets, explained through an educational lens.", time: "Daily" },
  { tag: "Regulation", title: "Key policy, taxation, and regulatory developments affecting digital assets in India and globally.", time: "Weekly" },
  { tag: "Technology", title: "Protocol upgrades, ecosystem developments, infrastructure innovation, and emerging blockchain trends.", time: "Weekly" },
  { tag: "Adoption", title: "Institutional participation, retail adoption, enterprise use cases, and global digital asset developments.", time: "Weekly" },
];

function MarketIntelligencePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Market Intelligence"
        title="Educational market"
        highlight="analysis, not signals."
        subtitle="Understand market behaviour through live charts, sentiment indicators, market context, and curated insights designed for learning, not trading recommendations."
      />

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-sm font-normal leading-relaxed text-muted-foreground">
            {marketDisclaimer}
          </p>
        </div>
      </section>

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>Live Market Analysis</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              Practice <span style={{ color: "#4A9FFF" }}>technical analysis</span>.
            </SplitHeading>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              Markets are the classroom. Practice technical analysis through live market data, educational overlays, and structured observation of market behaviour. BTC/USDT and ETH/USDT charts help participants understand price action, volume, trends, volatility, and market structure within an educational framework.
            </p>
          </Reveal>
          <Reveal className="mt-14">
            <TradingViewWidget />
          </Reveal>
        </div>
      </section>

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>Market Overview</SectionBadge>
            <SplitHeading
              className="mt-6 font-display font-normal leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Understand the market before <span style={{ color: "#4A9FFF" }}>participating in it</span>.
            </SplitHeading>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              BTC, ETH &amp; <span style={{ color: "#4A9FFF" }}>sentiment</span>.
            </SplitHeading>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            <Reveal delay={0.05}><StatTile label="BTC / INR" value={6326997} prefix="₹" decimals={2} /></Reveal>
            <Reveal delay={0.1}><StatTile label="ETH / INR" value={185287} prefix="₹" decimals={2} /></Reveal>
            <Reveal delay={0.15}><StatTile label="Fear & Greed" value={74} suffix="" /></Reveal>
            <Reveal delay={0.2}><StatTile label="Sentiment" value={82} suffix=" index" /></Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { icon: Activity, title: "BTC Market Overview", desc: "The foundation of the digital asset economy. Understand Bitcoin's role as the market's dominant asset, including market cycles, dominance, institutional adoption, halving events, and its influence on broader market behaviour." },
              { icon: Gauge, title: "ETH Market Overview", desc: "The infrastructure layer of digital assets. Explore Ethereum's role in smart contracts, decentralised finance, Layer 2 ecosystems, tokenisation, and the broader evolution of blockchain technology." },
              { icon: Newspaper, title: "Market Sentiment", desc: "Understand how markets think and feel. Learn how sentiment indicators, social activity, funding rates, and behavioural patterns influence market psychology and participant decision-making. Understand the difference between sentiment, technical analysis, and fundamental analysis." },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="glass-card h-full p-7">
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-accent ring-1 ring-inset ring-accent/20">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-normal">{c.title}</h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>Crypto News Feed</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              Read news <span style={{ color: "#4A9FFF" }}>without emotional trading</span>.
            </SplitHeading>
          </Reveal>
          <div className="mt-12 divide-y divide-border border-y border-border">
            {news.map((n, i) => (
              <Reveal key={n.title} delay={i * 0.04}>
                <div className="flex items-start justify-between gap-6 py-6">
                  <div>
                    <p className="text-xs font-normal uppercase tracking-[0.16em] text-accent">{n.tag}</p>
                    <p className="mt-2 font-display text-lg font-normal text-foreground">{n.title}</p>
                  </div>
                  <span className="whitespace-nowrap text-xs font-normal text-muted-foreground">{n.time}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <SectionBadge>Our Approach</SectionBadge>
            <SplitHeading
              className="mt-6 font-display font-normal leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Information is everywhere. <span style={{ color: "#4A9FFF" }}>Understanding is rare</span>.
            </SplitHeading>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              CrypTution&apos;s Market Intelligence framework is designed to help participants interpret markets
              independently, develop critical thinking, and build informed decision-making capabilities. The
              objective is not to tell participants what to trade. The objective is to help them understand why
              markets move.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <Link to="/learning-tracks" className="btn-primary hover:btn-primary-hover inline-flex text-sm">
              Explore Learning Tracks
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

export const Route = createFileRoute("/market-intelligence")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/market-intelligence");
    return {
      meta: [
        { title: "Market Intelligence | CrypTution" },
        { name: "description", content: "Educational market analysis, BTC, ETH, sentiment, and curated news. Not financial advice." },
        { name: "keywords", content: "crypto market intelligence education, learn crypto market analysis" },
        { property: "og:title", content: "Market Intelligence | CrypTution" },
        { property: "og:description", content: marketDisclaimer },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: MarketIntelligencePage,
});
