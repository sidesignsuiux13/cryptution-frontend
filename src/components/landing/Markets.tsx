import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { marketDisclaimer } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";
import { SectionBadge } from "./primitives/SectionBadge";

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
              Learn from <span style={{ color: "#4A9FFF" }}>live markets</span>,
              not signals.
            </SplitHeading>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-center">
            <p className="text-base font-normal leading-relaxed text-muted-foreground">
              Real markets are where your lessons come alive. Market
              Intelligence brings them into your learning, so you can watch how
              prices, sentiment and news move together and start reading the
              market for yourself.
            </p>
            <ul className="my-5 list-disc space-y-2 pl-5 marker:text-accent">
              <li>
                Live market overviews, for coins such as Bitcoin and Ethereum
              </li>
              <li>Sentiment tools, such as the Fear &amp; Greed Index</li>
              <li>Real-time crypto news</li>
              <li>Short explainers that put market moves in context</li>
            </ul>
            <p>
              Every tool is there to sharpen your own thinking, never to tell
              you what to buy or sell.
            </p>
            <Link
              to="/market-intelligence"
              className="mt-6 inline-flex items-center gap-2 text-accent"
            >
              Explore Market Intelligence <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-4 rounded-lg border border-border bg-muted/30 px-4 py-3 text-xs font-normal leading-relaxed text-muted-foreground">
              {marketDisclaimer}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <TradingViewWidget />
        </Reveal>
      </div>
    </section>
  );
}
