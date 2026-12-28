import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  CalendarDays,
  Award,
  ShieldCheck,
  GraduationCap,
  ClipboardList,
  Mail,
  Phone,
} from "lucide-react";
import { PageShell } from "@/components/landing/PageShell";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";
import { seoUrlMeta } from "@/lib/site";
import campus from "@/assets/Center of excellece 1.png";

const benefits = [
  {
    icon: CalendarDays,
    title: "A programme ready to run.",
    body: "Industry-led and built around your departments and academic calendar, with nothing to design from scratch.",
  },
  {
    icon: Award,
    title: "A certificate that means something.",
    body: "Students earn it by passing assessments, never just by turning up.",
  },
  {
    icon: ShieldCheck,
    title: "Real markets taught safely.",
    body: "Hands-on practice on a live exchange, with risk and safety taught first.",
  },
  {
    icon: GraduationCap,
    title: "Graduates’ recruiters want.",
    body: "Your students leave with a skill most of their batch will not have, and your placement story gets stronger.",
  },
  {
    icon: ClipboardList,
    title: "Proof for your records.",
    body: "A value-added, industry-linked course, with a cohort report after every programme.",
  },
];
const wrap = "mx-auto max-w-[1400px] px-6 md:px-10";
const heading = "font-display text-balance text-4xl tracking-tight md:text-5xl";
const button =
  "btn-primary mt-8 inline-flex items-center justify-center gap-3 text-sm";
const enquiry = "/contact?topic=Campus%20Programme";

function CampusProgramme() {
  return (
    <PageShell>
      <section className="relative isolate overflow-hidden bg-[#071d38] text-white">
        <img
          src={campus}
          alt=""
          fetchPriority="high"
          className="absolute inset-x-0 top-0 -z-20 h-72 w-full object-cover object-right md:h-full"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_5rem,#071d38_18rem)] md:bg-[linear-gradient(90deg,#071d38_2%,rgba(7,29,56,.94)_35%,rgba(7,29,56,.74)_55%,transparent_82%)]" />
        <div className={wrap}>
          <div className="pb-14 pt-52 md:w-[66%] md:py-24 lg:py-28">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-blue-200">
              Campus Programme
            </p>
            <h1 className="mt-6 text-balance font-display text-[clamp(2.45rem,5vw,4.8rem)] leading-[1.04] tracking-tight">
              Your students are already investing in crypto.{" "}
              <span className="text-[#66b6ff]">Who taught them?</span>
            </h1>
            <p className="mt-7 max-w-xl leading-relaxed text-blue-50 md:text-lg">
              Many young Indians open a crypto app long before anyone explains
              what they are buying. CrypTution brings industry-led Virtual
              Digital Asset (VDA) education to colleges and universities, so
              your students learn it properly, on your campus and under your
              name.
            </p>
            <a href={enquiry} className={button}>
              Partner with CrypTution <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
      <section className="section-tone-white">
        <div className={wrap}>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <article className="space-y-5 leading-relaxed text-muted-foreground">
              <h2 className={heading + " text-foreground"}>
                The lesson is already happening,{" "}
                <span className="text-accent">without you</span>
              </h2>
              <p>
                Your students are learning about crypto right now. Their
                teachers are reels, influencers and group chats. What they pick
                up is hype, hot tips and a fear of missing out, with no one
                warning them about the losses. Many learn what a scam looks like
                only after they have fallen for one.
              </p>
              <p>
                A college cannot stop that conversation. What it can do is make
                sure its students walk into it knowing what they are doing.
              </p>
            </article>
            <article className="space-y-5 leading-relaxed text-muted-foreground">
              <h2 className={heading + " text-foreground"}>
                Lead now, or <span className="text-accent">catch up later</span>
              </h2>
              <p>
                Virtual digital assets are moving into mainstream finance, and
                the jobs are moving with them. Banks, wealth firms, brokers,
                fintechs and exchanges want graduates who understand this space.
                Very few campuses are teaching it.
              </p>
              <p>
                That gap will not stay open for long. The colleges that act now
                will be the ones students pick and recruiters remember for this
                subject. Others will introduce a course years after their
                students needed it.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section-tone-1">
        <div className={wrap}>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <h2 className={heading + " self-center py-5"}>
              What your college <span className="text-accent">gains</span>
            </h2>
            {benefits.map(({ title, body, icon: Icon }) => (
              <article className="glass-card p-7" key={title}>
                <Icon
                  aria-hidden
                  className="mb-6 text-accent"
                  size={30}
                  strokeWidth={1.5}
                />
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-tone-white">
        <div className={wrap}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionBadge>Why CrypTution</SectionBadge>
              <p className="mt-6 text-2xl leading-snug tracking-tight md:text-3xl">
                CrypTution is India’s first structured learning and
                certification ecosystem for Virtual Digital Assets, an industry
                initiative by BitDelta India.
              </p>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                We do not hand out tips or tell students what to buy. We teach
                them to think before they invest, and we teach scams and
                failures as openly as the opportunities.
              </p>
            </div>
            <ol className="divide-y divide-border">
              {[
                "Learn First.",
                "Understand Next.",
                "Decide Independently.",
                "Participate Only When Ready.",
              ].map((step, i) => (
                <li
                  key={step}
                  className="flex items-center gap-5 py-5 text-xl tracking-tight md:text-2xl"
                >
                  <span
                    aria-hidden
                    className="text-sm font-medium tabular-nums text-accent"
                  >
                    0{i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="section-tone-1 text-center">
        <div className={wrap}>
          <h2 className={heading}>
            Bring CrypTution to <span className="text-accent">your campus</span>
          </h2>
          <div className="mx-auto mt-6 max-w-xl space-y-3 leading-relaxed text-muted-foreground">
            <p>
              Your students will engage with crypto either way. Let us make sure
              they do it informed.
            </p>
            <p>
              Tell us about your college, and we will show you what a programme
              built for your students looks like.
            </p>
          </div>
          <a className={button} href={enquiry}>
            Connect with us <ArrowUpRight size={18} />
          </a>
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
export const Route = createFileRoute("/campus-programme")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/campus-programme");
    return {
      meta: [
        { title: "Campus Programme | CrypTution" },
        {
          name: "description",
          content:
            "Industry-led Virtual Digital Asset education, practical training and certification for colleges and universities in India.",
        },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: CampusProgramme,
});
