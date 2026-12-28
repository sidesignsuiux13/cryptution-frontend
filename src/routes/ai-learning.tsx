import { createFileRoute } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { seo } from "@/lib/content";
import { Brain, Sparkles, Compass, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { AILearning } from "@/components/landing/AILearning";
import { Reveal } from "@/components/landing/primitives/Reveal";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";

type Pillar = {
  icon: LucideIcon;
  title: string;
  desc: string;
  bullets: string[];
};

const pillars: Pillar[] = [
  {
    icon: Sparkles,
    title: "Personalised learning",
    desc: "Everyone starts from a different place. AI Learning builds a path around your goals, progress and results, across certifications, CryptoPedia, classroom and campus programmes, and webinars.",
    bullets: [
      "A starting assessment to find your level",
      "A learning path that adapts as you progress",
      "Suggestions on what to study next, in any format",
      "One dashboard for all your learning",
    ],
  },
  {
    icon: Compass,
    title: "Guided practice",
    desc: "In the simulator, AI Learning looks at how you trade, not how much you make, and shows you where to improve.",
    bullets: [
      "Feedback on every practice session",
      "Tracking of your discipline: plans followed, stop-losses set, journal kept",
      "Goals and milestones to work towards",
      "A clear signal of when you are ready for certification",
    ],
  },
  {
    icon: Brain,
    title: "Learning in context",
    desc: "AI Learning connects what you study with what you see in the market.",
    bullets: [
      "Market ideas explained in plain language, when you need them",
      "Content suggestions matched to your interests and gaps",
      "Knowledge gaps spotted across all your courses",
      "Support whenever and wherever you are learning",
    ],
  },
  {
    icon: Rocket,
    title: "Coming Next",
    desc: "AI Learning will keep growing as CrypTution grows.",
    bullets: [
      "An AI mentor you can talk your learning through with",
      "Deeper coaching on trading behaviour",
      "Early warnings on topics you are likely to find hard",
      "Matching with human mentors who suit your goals",
      "Suggestions for community groups and learning paths",
    ],
  },
];

const importantNotice =
  "AI Learning is for education only. It does not give financial advice, investment recommendations or trading signals, and it does not manage portfolios. Its job is not to tell you what to do. It is to help you learn how to think, analyse and improve.";

function AILearningPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="AI Learning"
        title="A personal coach for your learning,"
        highlight="not a chatbot."
        subtitle="AI Learning shapes your learning around you, follows your progress across every CrypTution course and session, and grows with you. It never gives financial advice or trading signals."
      />

      <AILearning />

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>How It Works</SectionBadge>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="glass-card h-full p-7 hover:border-primary/40">
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-accent ring-1 ring-inset ring-accent/20">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-sans text-xl font-normal">{p.title}</h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {p.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-sm font-normal text-muted-foreground"
                      >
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
              <span className="block mb-2 font-semibold text-foreground">
                Important Notice
              </span>
              {importantNotice}
            </p>
          </Reveal>
          <Reveal className="mt-12 flex flex-wrap gap-4">
            <a
              className="btn-primary"
              href="https://seekho.cryptution.com/register"
            >
              Register Now
            </a>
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
        {
          name: "description",
          content:
            "Personalised AI-assisted crypto trading education, diagnostic learning paths and simulation feedback.",
        },
        {
          name: "keywords",
          content: "AI crypto learning India, personalised crypto education",
        },
        { property: "og:title", content: "AI Learning | CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: AILearningPage,
});
