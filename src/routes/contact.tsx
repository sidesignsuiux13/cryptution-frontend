import { createFileRoute } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { seo } from "@/lib/content";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { Contact } from "@/components/landing/Contact";
import { Reveal } from "@/components/landing/primitives/Reveal";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";
import { SplitHeading } from "@/components/landing/primitives/SplitHeading";

const helpItems = [
  "Identify the right learning pathway",
  "Understand the Padho Seekho Badho framework",
  "Explore certification and progression opportunities",
  "Learn about mentorship and community programmes",
  "Get started with confidence",
] as const;

const teamPathways = [
  "Certified Virtual Asset Investor (CVAI) Pathway",
  "Certified Virtual Asset Practitioner (CVAP) Pathway",
  "Certified Virtual Asset Trader (CVAT) Pathway",
] as const;

function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Start Your"
        highlight="CrypTution Journey."
        subtitle="Whether you are an aspiring Certified Virtual Asset Investor (CVAI), future Certified Virtual Asset Practitioner (CVAP), or Certified Virtual Asset Trader (CVAT), our team can help you find the pathway that's right for you."
      />

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <SectionBadge>Why Reach Out?</SectionBadge>
            <SplitHeading
              className="mt-6 font-display font-normal leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Not sure where to <span style={{ color: "#4A9FFF" }}>begin</span>?
            </SplitHeading>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              The digital asset ecosystem offers multiple pathways, and choosing the right one is often the
              most important first step. Whether you need help selecting a learning track, understanding
              certifications, exploring career pathways, or learning more about CrypTution, our team is here
              to help.
            </p>
            <p className="mt-6 text-sm font-normal text-muted-foreground">We can help you:</p>
            <ul className="mt-3 space-y-2">
              {helpItems.map((item) => (
                <li key={item} className="text-sm font-normal text-muted-foreground">
                  · {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-1 relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <SectionBadge>Speak With Our Team</SectionBadge>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              Our team can guide you towards the pathway best aligned with your goals:
            </p>
            <ul className="mt-4 space-y-2">
              {teamPathways.map((pathway) => (
                <li key={pathway} className="text-sm font-normal text-foreground">
                  · {pathway}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-tone-white relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <Reveal className="max-w-3xl">
            <SectionBadge>Get In Touch</SectionBadge>
            <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
              Complete the form and a member of the CrypTution team will reach out to help you take the next
              step in your learning journey.
            </p>
          </Reveal>
        </div>
      </section>

      <Contact />
    </PageShell>
  );
}

export const Route = createFileRoute("/contact")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/contact");
    return {
      meta: [
        { title: "Contact CrypTution" },
        { name: "description", content: "Enquire about crypto trading education, certification, and learning tracks in India." },
        { name: "keywords", content: "CrypTution contact, crypto trading course enquiry India, BitDelta India contact" },
        { property: "og:title", content: "Contact CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: ContactPage,
});
