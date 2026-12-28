import { createFileRoute, Link } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { seo } from "@/lib/content";
import { Calendar, Users, Network, Sparkles } from "lucide-react";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { Community } from "@/components/landing/Community";
import { Reveal } from "@/components/landing/primitives/Reveal";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";
import { SplitHeading } from "@/components/landing/primitives/SplitHeading";

const events = [
  { date: "Monthly", title: "Market review webinars, certification workshops, and educational sessions designed to help participants stay connected to markets and continuous learning.", type: "Webinar" },
  { date: "Quarterly", title: "Expert-led sessions featuring traders, industry leaders, technologists, and industry experts.", type: "Expert Session" },
  { date: "Ongoing", title: "Ask-Me-Anything sessions with Certified Virtual Asset Traders (CVAT), Certified Virtual Asset Practitioners (CVAP), mentors, and ecosystem contributors.", type: "AMA" },
  { date: "Future", title: "Annual CrypTution Summit, vision for national certification ceremony", type: "Summit" },
];

const initiatives = [
  { icon: Users, title: "Mentorship Expansion", desc: "Expand access to certified mentors, specialist coaches, and Train-the-Trainer participants across learning pathways." },
  { icon: Calendar, title: "Community Recognition", desc: "Introduce milestone-based recognition for learning achievements, certification progression, and contribution to the CrypTution ecosystem." },
  { icon: Network, title: "Knowledge Sharing", desc: "Create opportunities for participants to contribute insights, educational content, and peer-learning experiences within the community." },
  { icon: Sparkles, title: "BitDelta India Ecosystem Integration", desc: "Enable deeper engagement with the broader BitDelta India ecosystem through learning, mentorship, and future participant initiatives." },
];

function CommunityPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Community"
        title="A lifelong professional"
        highlight="community."
        subtitle="CrypTution brings together investors, advisors, traders, mentors, and learners within a structured ecosystem built on knowledge sharing, mentorship, accountability, and continuous learning."
        actions={
          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-full border border-accent/30 bg-accent/10 px-6 py-3 text-xs font-normal uppercase tracking-[0.14em] text-accent hover:bg-accent/20"
          >
            Learn More
          </Link>
        }
      />

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <SectionBadge>Community Vision</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              More than a network. An <span style={{ color: "#4A9FFF" }}>ecosystem</span>.
            </SplitHeading>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              Markets test more than knowledge. They test discipline, conviction, patience, and emotional resilience. CrypTution was built on the belief that no participant should navigate that journey alone. Through mentorship, community interactions, educational events, and the Train-the-Trainer programme, CrypTution creates a supportive ecosystem where participants learn together, grow together, and support one another through every stage of their journey. Built on shared learning, accountability, and continuous improvement, the CrypTution community enables participants to exchange knowledge, celebrate progress, and develop the discipline required for long-term success in the digital asset ecosystem.
            </p>
          </Reveal>
        </div>
      </section>

      <Community />

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>Events & Webinars</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              Learn <span style={{ color: "#4A9FFF" }}>together</span>.
            </SplitHeading>
          </Reveal>
          <div className="mt-12 divide-y divide-border border-y border-border">
            {events.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.05}>
                <div className="grid grid-cols-[100px_1fr_auto] items-center gap-6 py-6">
                  <span className="font-display text-lg font-normal text-accent">{e.date}</span>
                  <p className="font-display text-lg font-normal text-foreground">{e.title}</p>
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs uppercase tracking-[0.14em] text-accent">{e.type}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <Link to="/contact" className="text-sm text-accent hover:text-foreground">
              Register Your Interest for Upcoming Events →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>Mentorship Program</SectionBadge>
            <p className="mt-6 text-base font-normal text-muted-foreground">
              Guidance from those who have walked the path. Mentors are certified, performance-verified, and committed to helping participants progress through the Padho Seekho Badho journey. Participants are matched based on pathway, experience level, goals, and behavioural profile, ensuring mentorship remains relevant, practical, and outcome-oriented.
            </p>
            <p className="mt-6 text-sm font-normal text-muted-foreground">Areas of support include:</p>
            <ul className="mt-3 space-y-2">
              {[
                "Learning and certification progression",
                "Simulation performance and discipline",
                "Risk management and decision-making",
                "Career and professional development",
                "Behavioural coaching and accountability",
              ].map((item) => (
                <li key={item} className="text-sm font-normal text-muted-foreground">
                  · {item}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="mt-6 inline-block text-sm text-accent hover:text-foreground">
              Apply for Mentorship →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>Future Community Initiatives</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              Planned <span style={{ color: "#4A9FFF" }}>expansion</span>.
            </SplitHeading>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {initiatives.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.08}>
                <div className="glass-card h-full p-7 hover:border-primary/40">
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-accent ring-1 ring-inset ring-accent/20">
                    <it.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-normal">{it.title}</h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">{it.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Link to="/contact" className="btn-primary hover:btn-primary-hover text-sm">
              Learn More
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

export const Route = createFileRoute("/community")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/community");
    return {
      meta: [
        { title: "Community | CrypTution" },
        { name: "description", content: "Professional crypto trading community, mentorship, events, networking, and Train-the-Trainer in India." },
        { name: "keywords", content: "crypto trading community India, crypto mentorship program" },
        { property: "og:title", content: "Community | CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: CommunityPage,
});
