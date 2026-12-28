import { createFileRoute } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { communityCards, seo } from "@/lib/content";
import {
  Calendar,
  Users,
  Network,
  GraduationCap,
  MapPin,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";
import eventPhoto from "@/assets/community-events.jpg";
import mentorPhoto from "@/assets/community-mentorship.jpg";
const icons = [Calendar, Users, Network, GraduationCap, MapPin];
const events = [
  [
    "Webinars",
    "Monthly",
    "Market reviews, certification workshops and learning sessions that keep you close to the markets and to your learning.",
  ],
  [
    "Expert sessions",
    "Quarterly",
    "Sessions with traders, technologists and industry leaders on how the digital asset industry is changing and what it takes to work in it.",
  ],
  [
    "AMAs",
    "Ongoing",
    "Ask-me-anything sessions with mentors, certified practitioners and people who work in the industry.",
  ],
  [
    "CrypTution Summit",
    "Coming soon",
    "An annual gathering of the CrypTution community, with a national ceremony for newly certified learners.",
  ],
];
const support = [
  "Your learning and progress, from your first course to certification",
  "Putting what you learn into practice, with discipline",
  "Risk management and decision-making",
  "Your career and professional development",
  "Building good habits and staying accountable",
];
const next = [
  [
    "More mentors",
    "More certified mentors, specialist coaches and Train-the-Trainer graduates, across every pathway.",
  ],
  [
    "Community recognition",
    "Recognition for milestones in your learning, your certification and what you give back to the community.",
  ],
  [
    "Knowledge sharing",
    "Ways for members to share insights, write learning content and run peer sessions.",
  ],
  [
    "Closer ties with BitDelta India",
    "More learning sessions, mentoring and events with the team at our exchange partner, BitDelta India.",
  ],
];
const wrap = "mx-auto max-w-[1400px] px-6 md:px-10";
const heading =
  "mt-5 text-4xl md:text-5xl font-display tracking-tight text-balance";
const copy = "mt-4 text-muted-foreground leading-relaxed";
function Enquire({ topic, children }: { topic: string; children: string }) {
  return (
    <a
      className="btn-primary inline-flex items-center justify-center gap-2 mt-7 max-w-full whitespace-normal text-center"
      href={"/contact?topic=" + encodeURIComponent(topic)}
    >
      {children}
      <ArrowUpRight size={18} className="shrink-0" />
    </a>
  );
}
function CommunityPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Community"
        title="A community for life,"
        highlight="not just a course."
        subtitle="CrypTution brings investors, advisors, traders, mentors and learners together around one idea: keep learning, share what you know and hold each other to a high standard."
      />
      <section className="section-tone-white">
        <div className={wrap}>
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <SectionBadge>Why Community Matters</SectionBadge>
              <h2 className={heading}>
                Nobody should face the markets{" "}
                <span className="text-accent">alone.</span>
              </h2>
              <p className={copy}>
                Markets test more than knowledge. They test discipline, patience
                and nerve. Through mentorship, events, community groups and
                Train-the-Trainer, CrypTution gives every learner people to
                learn with, to check their thinking against and to celebrate
                progress with. That is how good habits last.
              </p>
            </div>
            <img
              className="aspect-[16/9] w-full rounded-3xl object-cover"
              src={eventPhoto}
              alt=""
            />
          </div>
          <h2 className="mt-16 text-3xl">What the Community Offers</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-6">
            {communityCards.map((c, i) => {
              const Icon = icons[i];
              return (
                <article
                  key={c.title}
                  className={
                    "glass-card p-7 " +
                    (i < 3 ? "md:col-span-2" : "md:col-span-3")
                  }
                >
                  <Icon className="mb-5 text-accent" />
                  <h3 className="text-xl font-medium">{c.title}</h3>
                  <p className={copy}>{c.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section id="events" className="section-tone-1">
        <div className={wrap}>
          <SectionBadge>Events &amp; Webinars</SectionBadge>
          <h2 className={heading}>Learn together.</h2>
          <div className="mt-9 divide-y divide-border border-y border-border">
            {events.map(([title, date, desc]) => (
              <div
                className="grid items-center gap-3 py-6 lg:grid-cols-[1fr_0.7fr_2fr]"
                key={title}
              >
                <h3 className="text-xl font-medium">{title}</h3>
                <span className="w-fit rounded-full bg-accent/10 px-3 py-1 text-sm text-accent">
                  {date}
                </span>
                <p className="text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <Enquire topic="Events and webinars">
            Register your interest in upcoming events
          </Enquire>
        </div>
      </section>
      <section className="section-tone-white">
        <div className={wrap}>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <img
              className="aspect-video w-full rounded-3xl object-cover lg:aspect-square"
              loading="lazy"
              src={mentorPhoto}
              alt=""
            />
            <div>
              <SectionBadge>Mentorship</SectionBadge>
              <h2 className={heading}>
                Guidance from people who have walked the path.
              </h2>
              <p className={copy}>
                Our mentors are certified, experienced in the markets and
                committed to helping you wherever you learn with us, whether
                that is a certification pathway, a CryptoPedia course, a campus
                programme or a programme at work. You are matched with a mentor
                based on your goals, experience and learning style, so the
                support you get fits where you are.
              </p>
              <p className="mt-6 font-semibold">Mentors can help you with:</p>
              <ul className="mt-4 space-y-3">
                {support.map((s) => (
                  <li key={s} className="flex gap-3">
                    <Check size={18} className="mt-1 shrink-0 text-accent" />
                    {s}
                  </li>
                ))}
              </ul>
              <Enquire topic="Mentorship">Apply for mentorship</Enquire>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tone-1">
        <div className={wrap}>
          <SectionBadge>What’s Coming Next</SectionBadge>
          <h2 className={heading}>Growing the community.</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {next.map(([title, text]) => (
              <div className="border-l-2 border-accent pl-5" key={title}>
                <h3 className="text-xl">{title}</h3>
                <p className={copy}>{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 rounded-3xl bg-accent/10 px-5 py-12 text-center">
            <h2 className="text-4xl">Be Part of It</h2>
            <p className={copy}>
              Join a community that learns the right way, together.
            </p>
            <Enquire topic="Community membership">Join the community</Enquire>
          </div>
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
        {
          name: "description",
          content:
            "Professional crypto trading community, mentorship, events, networking, and Train-the-Trainer in India.",
        },
        {
          name: "keywords",
          content: "crypto trading community India, crypto mentorship program",
        },
        { property: "og:title", content: "Community | CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: CommunityPage,
});
