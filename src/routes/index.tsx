import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/content";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { WhyCrypTution } from "@/components/landing/WhyCrypTution";
import { AboutPreview } from "@/components/landing/AboutPreview";
import { PadhoSeekhoBadho } from "@/components/landing/PadhoSeekhoBadho";
import { CertificationLevels } from "@/components/landing/CertificationLevels";
import { TradingLadder } from "@/components/landing/TradingLadder";
import { IntelligenceRobot } from "@/components/landing/IntelligenceRobot";
import { Markets } from "@/components/landing/Markets";
import { Community } from "@/components/landing/Community";
import { Pricing } from "@/components/landing/Pricing";
import { HomeFinalCTA } from "@/components/landing/HomeFinalCTA";
import { FAQ } from "@/components/landing/FAQ";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { HomepageAnalytics } from "@/components/analytics/HomepageAnalytics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.defaultTitle },
      { name: "description", content: seo.defaultDescription },
      { name: "keywords", content: seo.keywords.primary.join(", ") },
      { property: "og:title", content: seo.defaultTitle },
      { property: "og:description", content: seo.defaultDescription },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HomepageAnalytics />
      <Nav />
      <Hero />
      <AboutPreview />
      <WhyCrypTution />
      <PadhoSeekhoBadho />
      <CertificationLevels />
      <TradingLadder />
      <IntelligenceRobot />
      <Markets />
      <Community />
      <Pricing />
      <HomeFinalCTA />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
