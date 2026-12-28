import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  MessagesSquare,
  Landmark,
  ShieldCheck,
  Users,
  Mail,
  Phone,
} from "lucide-react";
import { PageShell } from "@/components/landing/PageShell";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";
import { seoUrlMeta } from "@/lib/site";
import illustration from "@/assets/invst image.png";

const reasons = [
  {
    icon: MessagesSquare,
    title: "Client trust.",
    text: "The advisor who can explain digital assets clearly, risks included, becomes the one clients turn to first.",
  },
  {
    icon: Landmark,
    title: "Staying relevant.",
    text: "Large asset managers and banks around the world now offer digital asset products. Your clients see that, and they expect you to keep up.",
  },
  {
    icon: ShieldCheck,
    title: "Protecting clients.",
    text: "Knowing how custody, scams and Indian tax rules work lets your team steer clients away from costly mistakes.",
  },
  {
    icon: Users,
    title: "The next generation.",
    text: "Younger clients and family heirs already treat digital assets as part of the conversation. Firms that can engage with them will keep those relationships.",
  },
];
const offerings = [
  [
    "Team capability programmes.",
    "In-person or live online, shaped around your firm, for advisors, relationship managers, research teams and leadership.",
  ],
  [
    "Certification for advisors.",
    "Assessed against a fixed pass standard, so your team’s knowledge is measured, not assumed.",
  ],
  [
    "Briefings for family offices.",
    "Private sessions for principals and their teams on how digital assets work, how custody and tax are handled, and how professional investors weigh them up.",
  ],
  [
    "Masterclasses and updates.",
    "Live sessions on regulation, tax changes and market developments, so your team stays current.",
  ],
];
const steps = [
  [
    "Understand.",
    "We meet your leadership to learn about your clients, your team and what you need.",
  ],
  [
    "Design.",
    "We propose a programme and format that fits your firm and calendar.",
  ],
  ["Deliver.", "Practitioners run the sessions, in person or live online."],
  [
    "Assess and report.",
    "Your team is assessed, and you receive a report on attendance, scores and certifications.",
  ],
];
const wrap = "mx-auto max-w-[1400px] px-6 md:px-10";
const heading = "font-display text-balance text-4xl tracking-tight md:text-5xl";
const copy = "leading-relaxed text-muted-foreground";
function TalkToUs() {
  return (
    <a
      href="/contact?topic=Professional%20programmes"
      className="btn-primary mt-8 inline-flex items-center gap-3"
    >
      Talk to us <ArrowUpRight size={18} />
    </a>
  );
}

function ProfessionalsPage() {
  return (
    <PageShell>
      <section className="relative isolate overflow-hidden bg-[#02091a] text-white">
        <div className={wrap}>
          <div className="grid items-center pt-14 md:grid-cols-[3fr_2fr] md:py-20 lg:py-24">
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-blue-200">
                For Professionals
              </p>
              <h1 className="mt-6 text-balance font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.05] tracking-tight">
                Your clients are asking about crypto.{" "}
                <span className="text-[#66b6ff]">Do you have the answers?</span>
              </h1>
              <p className="mt-7 max-w-xl leading-relaxed text-blue-50 md:text-lg">
                CrypTution helps wealth managers, advisors and family offices
                build a real understanding of Virtual Digital Assets, so their
                teams can answer client questions with knowledge, not guesswork.
              </p>
              <TalkToUs />
            </div>
            <div className="relative h-60 md:h-full">
              <img
                src={illustration}
                alt=""
                fetchPriority="high"
                className="absolute left-1/2 top-1/2 w-[340px] max-w-none -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(ellipse,black_40%,transparent_70%)] md:w-[140%]"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="section-tone-white">
        <div className={wrap}>
          <div className="grid gap-7 lg:grid-cols-2 lg:gap-16">
            <h2 className={heading}>
              The conversation has{" "}
              <span className="text-accent">already started</span>
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Your clients are reading about Bitcoin ETFs, hearing about
                crypto from their children and friends, and some already hold
                digital assets somewhere else. When they raise it, too many
                advisors change the subject or repeat something they read
                online.
              </p>
              <p>
                Either way, the client notices. They take the question to
                someone else, and the trust you have built takes a knock.
              </p>
            </div>
          </div>
          <h2 className="mt-16 text-3xl tracking-tight">
            Why it matters for your firm
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {reasons.map(({ title, text, icon: Icon }) => (
              <article className="glass-card p-6" key={title}>
                <Icon
                  aria-hidden
                  className="mb-6 text-accent"
                  size={30}
                  strokeWidth={1.5}
                />
                <h3 className="text-xl font-medium">{title}</h3>
                <p className={"mt-3 " + copy}>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-tone-1">
        <div className={wrap}>
          <div className="grid gap-9 lg:grid-cols-[1fr_2fr]">
            <h2 className={heading}>
              What we <span className="text-accent">offer</span>
            </h2>
            <dl className="divide-y divide-border border-y border-border">
              {offerings.map(([title, text]) => (
                <div
                  key={title}
                  className="grid gap-3 py-7 md:grid-cols-[2fr_3fr] md:gap-8"
                >
                  <dt className="text-xl font-medium">{title}</dt>
                  <dd className={copy}>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="section-tone-white">
        <div className={wrap}>
          <h2 className={heading}>How we work with you</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <div
                  aria-hidden
                  className="mb-5 flex items-center gap-4 text-accent"
                >
                  <span className="grid size-11 place-items-center rounded-full border border-accent/40 bg-accent/10 font-medium">
                    0{i + 1}
                  </span>
                  <span className="h-px flex-1 bg-accent/30" />
                </div>
                <h3 className="text-xl font-medium">{title}</h3>
                <p className={"mt-3 " + copy}>{text}</p>
              </li>
            ))}
          </ol>
          <aside className="mt-14 rounded-2xl bg-accent/10 p-7 md:p-10">
            <SectionBadge>Education, never advice</SectionBadge>
            <p className="mt-5 max-w-5xl text-lg leading-relaxed">
              We teach your team how digital assets work and how to think about
              them. We never recommend tokens, platforms or products. Every
              example uses rupees and Indian tax rules, and every session is led
              by people who work in the markets.
            </p>
          </aside>
        </div>
      </section>
      <section className="section-tone-1 text-center">
        <div className={wrap}>
          <h2 className={heading}>
            Get your team ready for{" "}
            <span className="text-accent">the conversation</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted-foreground">
            Tell us about your firm, and we will show you what a programme for
            your team could look like.
          </p>
          <TalkToUs />
          <div className="mt-7 flex flex-wrap justify-center gap-5 text-sm">
            <a
              className="flex items-center gap-2"
              href="mailto:connect@cryptution.com"
            >
              <Mail className="text-accent" size={17} />
              connect@cryptution.com
            </a>
            <a className="flex items-center gap-2" href="tel:+918828296716">
              <Phone className="text-accent" size={17} />
              +91 88282 96716
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
export const Route = createFileRoute("/for-professionals")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/for-professionals");
    return {
      meta: [
        { title: "For Professionals | CrypTution" },
        {
          name: "description",
          content:
            "Virtual Digital Asset education, certification and team training for wealth managers, advisors and family offices.",
        },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: ProfessionalsPage,
});
