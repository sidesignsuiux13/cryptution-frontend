import { createFileRoute, Link } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { brand, coreValues, seo } from "@/lib/content";
import { Target, Compass, Heart, Map, Shield, Users, ArrowUpRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { Reveal } from "@/components/landing/primitives/Reveal";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";
import { SplitHeading } from "@/components/landing/primitives/SplitHeading";

const valueIcons = [Heart, Compass, Target, Map, Users, Shield];

const nameOriginHeading = "CrypTution stands for Crypto Institution.";
const nameOriginBody = brand.nameOrigin.slice(nameOriginHeading.length).trim();

const roadmap = [
  { year: "Phase 1", title: "AI Learning & Market Intelligence", desc: "Enhance the learning experience through personalised AI-driven learning pathways, behavioural insights, simulation feedback, and educational market intelligence designed to improve understanding and decision-making." },
  { year: "Phase 2", title: "Expanded Certification Pathways", desc: "Introduce advanced certification programmes, specialised learning tracks, and progressive competency frameworks that support participants at different stages of their journey." },
  { year: "Phase 3", title: "Mentorship & Community Ecosystem", desc: "Strengthen the CrypTution community through structured mentorship programmes, expert-led events, Train-the-Trainer initiatives, and collaborative learning experiences that support long-term growth." },
  { year: "Phase 4", title: "BitDelta India Ecosystem Integration", desc: "Create deeper integration with the broader BitDelta India ecosystem, enabling participants to access enhanced learning opportunities, practical implementation pathways, and future ecosystem initiatives." },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About CrypTution"
        title="An institution ecosystem for"
        highlight="crypto trading education."
        subtitle="An initiative of BitDelta India, CrypTution combines education, simulation, certification, and community to build the next generation of Certified Virtual Asset Investors (CVAI), Practitioners (CVAP), and Traders (CVAT)."
      />

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal>
            <SectionBadge>Company Overview</SectionBadge>
            <SplitHeading className="mt-6 max-w-4xl font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              Built to address the absence of <span style={{ color: "#4A9FFF" }}>structured crypto education</span> in India.
            </SplitHeading>
            <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-10">
              <div className="space-y-4">
                <p className="text-base font-normal leading-relaxed text-muted-foreground">
                  The digital asset economy has created unprecedented opportunities for investors, advisors, and traders. Yet despite growing adoption, most participants continue to rely on fragmented information, social media narratives, informal communities, and unstructured learning to navigate increasingly complex markets.
                </p>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">
                  The challenge is not the lack of opportunity. The challenge is the lack of structure.
                </p>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">
                  CrypTution was created to bridge this gap.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-base font-normal leading-relaxed text-muted-foreground">
                  Designed as an institution-grade crypto education ecosystem, CrypTution combines structured learning, practical simulation, certification, market intelligence, mentorship, and community into a single framework for progression and growth.
                </p>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">
                  Built on the Padho Seekho Badho framework, CrypTution enables participants to move from knowledge to practice and from practice to implementation through clearly defined pathways for Certified Virtual Asset Investors (CVAI), Certified Virtual Asset Practitioners (CVAP), and Certified Virtual Asset Traders (CVAT).
                </p>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">
                  We believe that successful participation in digital assets is not driven by luck, hype, or speculation. It is built through knowledge, discipline, experience, and continuous learning.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <SectionBadge>Why the Name CrypTution?</SectionBadge>
            <SplitHeading
              className="mt-6 font-display font-normal leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              CrypTution stands for <span style={{ color: "#4A9FFF" }}>Crypto Institution</span>.
            </SplitHeading>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              {nameOriginBody}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:grid-cols-2 md:px-10">
          <Reveal>
            <SectionBadge>Our Mission</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              Transform curiosity into capability through <span style={{ color: "#4A9FFF" }}>institution-grade crypto education</span>.
            </SplitHeading>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              We combine structured learning, practical simulation, certification, and community to help participants develop the knowledge, discipline, and confidence required to navigate the digital asset economy responsibly.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionBadge>Our Vision</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              India&apos;s defining institution for <span style={{ color: "#4A9FFF" }}>crypto education</span>.
            </SplitHeading>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              We envision a future where participation in digital assets is guided by knowledge rather than speculation, discipline rather than emotion, and structured learning rather than chance. Through a growing ecosystem of investors, advisors, traders, mentors, and educators, CrypTution aims to establish crypto participation as a credible, structured, and respected profession.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>Core Values</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              What we stand for in <span style={{ color: "#4A9FFF" }}>practice</span>.
            </SplitHeading>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v, i) => {
              const Icon = valueIcons[i] ?? Heart;
              return (
                <Reveal key={v.title} delay={i * 0.06}>
                  <div className="glass-card h-full p-7 hover:border-primary/40">
                    <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-accent ring-1 ring-inset ring-accent/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-sans text-xl font-normal">{v.title}</h3>
                    <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">{v.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <SectionBadge>From the BitDelta India Ecosystem</SectionBadge>
            <SplitHeading
              className="mt-6 font-display font-normal leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Where education meets <span style={{ color: "#4A9FFF" }}>real market experience</span>.
            </SplitHeading>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              CrypTution is an initiative of BitDelta India, built on the belief that the best learning happens
              when knowledge is connected to practice. As part of the broader BitDelta India ecosystem, CrypTution
              combines institution-grade education with practical market exposure, simulation environments, market
              intelligence, and a community of participants committed to continuous learning. The result is a
              learning experience designed not just to teach digital assets, but to prepare participants to engage
              with them responsibly and confidently.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-2xl">
            <SectionBadge>Future Roadmap</SectionBadge>
            <SplitHeading className="mt-6 font-display font-normal leading-[1.05] tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
              Where we are <span style={{ color: "#4A9FFF" }}>headed</span>.
            </SplitHeading>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border bg-card/40 p-7 backdrop-blur-md">
                  <p className="text-xs font-normal uppercase tracking-[0.16em] text-accent">{r.year}</p>
                  <h3 className="mt-3 font-display text-2xl font-normal text-foreground">{r.title}</h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16">
            <Link
              to="/learning-tracks"
              className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-6 py-3 text-xs font-normal uppercase tracking-[0.16em] text-accent transition-colors hover:bg-accent/20"
            >
              Explore Learning Tracks <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}

export const Route = createFileRoute("/about")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/about");
    return {
      meta: [
        { title: "About CrypTution | Crypto Education India" },
        { name: "description", content: "Mission, vision, and values of India's structured crypto trading education ecosystem under BitDelta India." },
        { name: "keywords", content: "about CrypTution, crypto education India, BitDelta India crypto program" },
        { property: "og:title", content: "About CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: AboutPage,
});
