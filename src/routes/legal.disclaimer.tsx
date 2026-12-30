import { createFileRoute } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { legalDisclaimerVerbatim } from "@/lib/content";
import { LegalPage } from "@/components/landing/LegalPage";

function DisclaimerPage() {
  return (
    <LegalPage eyebrow="Legal" title="Disclaimer" updated="June 2026">
      <p>{legalDisclaimerVerbatim}</p>
      <h2>Educational platform</h2>
      <p>
        CrypTution is an education and certification platform. Market tools, AI features, and
        community discussions are for learning, not trading signals or investment recommendations.
      </p>
      <h2>AI outputs</h2>
      <p>
        AI guidance supports how to think and analyse, it does not tell learners what to trade.
        AI outputs may be incomplete or outdated and should not be relied upon as sole sources of
        information.
      </p>
      <h2>Contact</h2>
      <p>Questions? Email legal@cryptution.com.</p>
    </LegalPage>
  );
}

export const Route = createFileRoute("/legal/disclaimer")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/legal/disclaimer");
    return {
      meta: [
        { title: "Disclaimer | CrypTution" },
        { name: "description", content: "CrypTution educational disclaimer, not financial, investment, legal, or tax advice." },
        { property: "og:title", content: "Disclaimer | CrypTution" },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: DisclaimerPage,
});
