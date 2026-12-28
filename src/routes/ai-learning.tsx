import { createFileRoute, Link } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { seo } from "@/lib/content";
import { Brain, Sparkles, Compass, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { AILearning } from "@/components/landing/AILearning";
import { Reveal } from "@/components/landing/primitives/Reveal";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";
import { SplitHeading } from "@/components/landing/primitives/SplitHeading";

type Pillar = {
  icon: LucideIcon;
  title: string;
  desc: string;
  bullets: string[];
};

const pillars: Pillar[] = [
  {
    icon: Sparkles,
    title: "Personalised Learning",
    desc: "Every participant begins from a different starting point. AI helps create adaptive learning pathways based on individual goals, progress, and performance.",
    bullets: [
      "Diagnostic assessments",
      "Adaptive learning journeys",
      "Progress tracking and recommendations",
      "Personalised learning dashboards",
    ],
  },
  {
    icon: Compass,
    title: "AI-Assisted Practice",
    desc: "AI supports participants throughout the simulation environment by identifying behavioural patterns and areas for improvement.",
    bullets: [
      "Simulation performance feedback",
      "Behaviour and discipline tracking",
      "Goal setting and milestone monitoring",
      "Certification readiness indicators",
    ],
  },
  {
    icon: Brain,
    title: "Learning Intelligence",
    desc: "AI helps connect theory with practical market understanding by delivering educational insights, contextual explanations, and personalised learning support.",
    bullets: [
      "Market concepts explained in context",
      "Educational intelligence and content recommendations",
      "Personalised knowledge-gap identification",
      "Continuous learning support",
    ],
  },
  {
    icon: Rocket,
    title: "Future Capabilities",
    desc: "CrypTution's AI Learning Layer will continue to evolve as the ecosystem grows.",
    bullets: [
      "AI Mentor",
      "Advanced behavioural coaching",
      "Predictive learning and performance insights",
      "AI-powered mentor matching",
      "AI-powered community and learning-path recommendations",
    ],
  },
];

const importantNotice =
  "CrypTution's AI Learning Layer is designed exclusively for educational purposes. It does not provide financial advice, investment recommendations, trading signals, or portfolio management services. The objective of AI at CrypTution is not to tell participants what to do. It is to help them learn how to think, analyse, and improve.";

function AILearningPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="AI Learning"
        title="A learning intelligence layer, "
        highlight="not a chatbot."
        subtitle="AI personalises learning, guides progress through simulation, and evolves with the learner. It does not provide financial advice or trading signals."
      />

      <AILearning />

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>How it works</SectionBadge>
            <SplitHeading
              className="mt-6 font-display font-normal leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              AI that supports <span style={{ color: "#4A9FFF" }}>discipline</span>.
            </SplitHeading>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="glass-card h-full p-7 hover:border-primary/40">
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-accent ring-1 ring-inset ring-accent/20">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-sans text-xl font-normal">{p.title}</h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">{p.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {p.bullets.map((bullet) => (
                      <li key={bullet} className="text-sm font-normal text-muted-foreground">
                        · {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-10">
            <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-sm font-normal leading-relaxed text-muted-foreground">
              <span className="font-normal text-foreground">Important Notice. </span>
              {importantNotice}
            </p>
          </Reveal>
          <Reveal className="mt-12 flex flex-wrap gap-4">
            <Link to="/community" className="btn-primary hover:btn-primary-hover text-sm">
              Join the CrypTution Community
            </Link>
            <Link to="/contact" className="btn-ghost hover:btn-ghost-hover text-sm">
              Stay Informed
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

export const Route = createFileRoute("/ai-learning")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/ai-learning");
    return {
      meta: [
        { title: "AI Learning | CrypTution" },
        { name: "description", content: "Personalised AI-assisted crypto trading education, diagnostic learning paths and simulation feedback." },
        { name: "keywords", content: "AI crypto learning India, personalised crypto education" },
        { property: "og:title", content: "AI Learning | CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: AILearningPage,
});
