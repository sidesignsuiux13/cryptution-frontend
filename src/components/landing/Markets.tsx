import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { marketDisclaimer } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";
import { SectionBadge } from "./primitives/SectionBadge";
import { StatTile } from "./primitives/StatTile";
import { TradingViewWidget } from "./TradingViewWidget";

export function Markets() {
  return (
    <section id="markets" className="section-tone-2 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionBadge>Market Intelligence</SectionBadge>
            <SplitHeading
              className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
            >
              Learn from <span style={{ color: "#4A9FFF" }}>live markets</span>, not signals.
            </SplitHeading>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-center">
            <p className="text-base font-normal leading-relaxed text-muted-foreground">
              Markets are the classroom. CrypTution&apos;s Market Intelligence layer helps participants understand how markets behave through live data, market sentiment, educational analysis, and curated insights. From Bitcoin and Ethereum market overviews to the Fear &amp; Greed Index and real-time news, every tool is designed to help learners develop independent thinking and informed decision-making.
            </p>
            <p className="mt-4 rounded-lg border border-border bg-muted/30 px-4 py-3 text-xs font-normal leading-relaxed text-muted-foreground">
              {marketDisclaimer}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <TradingViewWidget />
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            <Reveal delay={0.05}><StatTile label="BTC / INR" value={6326997} prefix="₹" decimals={2} /></Reveal>
            <Reveal delay={0.1}><StatTile label="ETH / INR" value={185287} prefix="₹" decimals={2} /></Reveal>
            <Reveal delay={0.15}><StatTile label="Fear & Greed" value={74} suffix="" /></Reveal>
            <Reveal delay={0.2}><StatTile label="Sentiment" value={82} suffix=" index" /></Reveal>
          </div>
        </div>

        <Reveal className="mt-10">
          <Link
            to="/market-intelligence"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-foreground"
          >
            View Market Intelligence <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
