import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  ChartCandlestick,
  Gauge,
  Info,
  Newspaper,
} from "@/components/icons";
import { marketDisclaimer } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";
import { SectionBadge } from "./primitives/SectionBadge";

import { TradingViewWidget } from "./TradingViewWidget";

const features = [
  {
    icon: ChartCandlestick,
    text: "Live market overviews, for coins such as Bitcoin and Ethereum",
  },
  { icon: Gauge, text: "Sentiment tools, such as the Fear & Greed Index" },
  { icon: Newspaper, text: "Real-time crypto news" },
  { icon: BookOpen, text: "Short explainers that put market moves in context" },
];

export function Markets() {
  return (
    <section id="markets" className="section-tone-2 relative overflow-hidden">
      <div className="page-gutters">
        <div className="text-center">
          <Reveal>
            <SectionBadge>Market Intelligence</SectionBadge>
            <SplitHeading
              className="text-balance font-display font-normal leading-[1.02] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
            >
              Learn from <span className="text-accent">live markets</span>, not
              signals.
            </SplitHeading>
          </Reveal>

          <Reveal
            delay={0.1}
            className="mt-6 flex flex-col items-center text-balance"
          >
            <p className="text-base font-normal leading-relaxed text-muted-foreground">
              Real markets are where your lessons come alive. Market
              Intelligence brings them into your learning, so you can watch how
              prices, sentiment and news move together and start reading the
              market for yourself.
            </p>
            <ul className="my-8 grid w-fit max-w-full gap-x-10 gap-y-5 text-left sm:grid-cols-[auto_auto] lg:gap-x-16">
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className="size-6 shrink-0 text-accent" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <p>
              Every tool is there to sharpen your own thinking, never to tell
              you what to buy or sell.
            </p>
            <Link
              to="/market-intelligence"
              className="mt-6 cta-link inline-flex items-center gap-2 text-accent"
            >
              Explore Market Intelligence <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <TradingViewWidget />
          <p
            role="note"
            className="mt-5 flex items-start justify-center gap-3 rounded-xl bg-white/60 px-5 py-4 text-base leading-relaxed text-foreground"
          >
            <Info className="mt-1 size-5 shrink-0 text-accent" />
            <span>{marketDisclaimer}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
