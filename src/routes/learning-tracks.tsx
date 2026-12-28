import { createFileRoute, Link } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import {
  accreditedTrack,
  cwpTrack,
  investorTrack,
  seo,
  trackCards,
} from "@/lib/content";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { Reveal } from "@/components/landing/primitives/Reveal";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";

type TrackDetail = {
  title: string;
  audience: string;
  cta: string;
  padho: readonly string[];
  seekho: readonly string[];
  badho: readonly string[];
};

const tracks: TrackDetail[] = [
  { title: "Certified Virtual Asset Investor (CVAI)", audience: trackCards[0].audience, cta: trackCards[0].cta, ...investorTrack },
  { title: "Certified Virtual Asset Practitioner (CVAP)", audience: trackCards[1].audience, cta: trackCards[1].cta, ...cwpTrack },
  { title: "Certified Virtual Asset Trader (CVAT)", audience: trackCards[2].audience, cta: trackCards[2].cta, ...accreditedTrack },
];

function PskColumn({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div>
      <p className="text-xs font-normal uppercase tracking-[0.16em] text-accent">{label}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm font-normal text-muted-foreground">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LearningTracksPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Learning Tracks"
        title="Padho. Seekho."
        highlight="Badho."
        subtitle="A professional development ecosystem, not a course. Progression is earned through learning, discipline, consistency, and application."
        actions={
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-primary hover:btn-primary-hover inline-flex items-center gap-2 text-sm">
              Find Your Track <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-ghost hover:btn-ghost-hover text-sm">
              Start Your Journey
            </Link>
          </div>
        }
      />

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <SectionBadge>Track Selector</SectionBadge>
            <p className="mt-4 text-base font-normal text-muted-foreground">
              Three learner tracks. One structured journey. Each pathway follows the Padho Seekho Badho framework, combining knowledge, simulation, and implementation to help participants progress within the digital asset ecosystem.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] space-y-16 px-6 md:px-10">
          {tracks.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.04}>
              <article className="glass-card overflow-hidden p-8 md:p-10">
                <div className="max-w-2xl">
                  <h3 className="font-display text-3xl font-normal text-foreground">{t.title}</h3>
                  <p className="mt-3 text-sm font-normal text-muted-foreground">{t.audience}</p>
                </div>
                <div className="mt-10 grid gap-10 md:grid-cols-3">
                  <PskColumn label="Padho (Study)" items={t.padho} />
                  <PskColumn label="Seekho (Learn)" items={t.seekho} />
                  <PskColumn label="Badho (Grow)" items={t.badho} />
                </div>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-5 py-2.5 text-xs font-normal uppercase tracking-[0.14em] text-accent hover:bg-accent/20"
                >
                  {t.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export const Route = createFileRoute("/learning-tracks")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/learning-tracks");
    return {
      meta: [
        { title: "Learning Tracks | CrypTution" },
        { name: "description", content: "Certified Virtual Asset Investor (CVAI), Certified Virtual Asset Practitioner (CVAP), and Certified Virtual Asset Trader (CVAT) tracks with Padho, Seekho, Badho methodology." },
        { name: "keywords", content: "crypto learning path India, Padho Seekho Badho, accredited crypto trader certification" },
        { property: "og:title", content: "Learning Tracks | CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: LearningTracksPage,
});
