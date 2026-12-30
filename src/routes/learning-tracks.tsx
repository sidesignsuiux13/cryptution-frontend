import { createFileRoute, Link } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import {
  accreditedTrack,
  cwpTrack,
  investorTrack,
  seo,
  trackCards,
} from "@/lib/content";
import { ArrowUpRight, CheckCircle2 } from "@/components/icons";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { Reveal } from "@/components/landing/primitives/Reveal";

type TrackDetail = {
  title: string;
  audience: string;
  padho: readonly string[];
  seekho: readonly string[];
  badho: readonly string[];
};

const tracks: TrackDetail[] = [
  {
    title: "Certified Virtual Asset Investor (CVAI)",
    audience: trackCards[0].audience,
    ...investorTrack,
  },
  {
    title: "Certified Virtual Asset Practitioner (CVAP)",
    audience: trackCards[1].audience,
    ...cwpTrack,
  },
  {
    title: "Certified Virtual Asset Trader (CVAT)",
    audience: trackCards[2].audience,
    ...accreditedTrack,
  },
];

function PskColumn({
  label,
  items,
}: {
  label: string;
  items: readonly string[];
}) {
  return (
    <div>
      <p className="text-xl font-medium text-accent">{label}</p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-base leading-relaxed text-muted-foreground"
          >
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
        title="Choose your"
        highlight="track"
        subtitle="Three learner tracks. One structured journey. Each pathway follows the Padho Seekho Badho framework, combining knowledge, simulation, and implementation to help participants progress within the digital asset ecosystem."
        actions={
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="btn-primary hover:btn-primary-hover inline-flex items-center gap-2 text-sm"
            >
              Find Your Track <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        }
      />

      <section className="section-tone-white relative overflow-hidden">
        <div className="page-gutters space-y-8">
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            A professional development ecosystem, not a course. Progression is
            earned through learning, discipline, consistency, and application.
          </p>
          {tracks.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.04}>
              <article className="glass-card overflow-hidden p-6 md:p-10">
                <div className="max-w-2xl">
                  <h2 className="font-display text-3xl font-normal text-foreground">
                    {t.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {t.audience}
                  </p>
                </div>
                <div className="mt-8 grid gap-7 border-t border-border pt-7 lg:grid-cols-3">
                  <PskColumn label="Padho (Study)" items={t.padho} />
                  <PskColumn label="Seekho (Learn)" items={t.seekho} />
                  <PskColumn label="Badho (Grow)" items={t.badho} />
                </div>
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
        {
          name: "description",
          content:
            "Certified Virtual Asset Investor (CVAI), Certified Virtual Asset Practitioner (CVAP), and Certified Virtual Asset Trader (CVAT) tracks with Padho, Seekho, Badho methodology.",
        },
        {
          name: "keywords",
          content:
            "crypto learning path India, Padho Seekho Badho, accredited crypto trader certification",
        },
        { property: "og:title", content: "Learning Tracks | CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: LearningTracksPage,
});
