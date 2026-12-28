import { createFileRoute } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { seo } from "@/lib/content";
import { Target, Compass, Heart, Map, Shield, Users } from "lucide-react";
import { PageShell, PageHero } from "@/components/landing/PageShell";
import { Reveal } from "@/components/landing/primitives/Reveal";
import { SectionBadge } from "@/components/landing/primitives/SectionBadge";

const valueIcons = [Heart, Compass, Target, Map, Users, Shield];

const values = [
  {
    title: "Learner First",
    description:
      "Every decision we make starts with one question: does this help the learner understand, practise and decide better?",
  },
  {
    title: "Integrity",
    description:
      "We are open about what we teach, how we assess and what a certificate does and does not mean. We would rather lose a learner than mislead one.",
  },
  {
    title: "Independence",
    description:
      "Our teaching stays neutral. It is never shaped by a platform, a token or a partner's interest.",
  },
  {
    title: "Rigour",
    description:
      "Every programme, in every format and with every partner, is held to the same standard, and our content is kept current as markets change.",
  },
  {
    title: "Responsibility",
    description:
      "Education comes before participation. We give no tips, promise no returns and teach risk as seriously as opportunity.",
  },
  {
    title: "Inclusion",
    description:
      "Crypto education should not belong only to big cities or finance insiders. We use plain language and take learning to people wherever they are.",
  },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About CrypTution"
        title="Where crypto curiosity"
        highlight="becomes real capability."
        subtitle="India’s first structured learning and certification ecosystem for Virtual Digital Assets."
        actions={
          <p className="mt-3 text-accent">
            An industry initiative of BitDelta India.
          </p>
        }
      />
      <section className="section-tone-white">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
            CrypTution helps individuals and institutions understand virtual
            digital asset markets, build practical skills and take part
            responsibly. We do it online, in classrooms, on campuses and inside
            firms, shaping each programme to its learners and holding everyone
            to the same standard.
          </p>
          <h2 className="mt-8 max-w-4xl text-3xl">
            Start by understanding what you invest in. Then, if you want to,
            turn that knowledge into a career.
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <p className="glass-card p-6 leading-relaxed text-muted-foreground">
              <strong className="text-foreground">
                Invest with understanding.
              </strong>{" "}
              Learn how virtual digital assets work, how to keep them safe and
              how to judge the risk before your money goes in.
            </p>
            <p className="glass-card p-6 leading-relaxed text-muted-foreground">
              <strong className="text-foreground">
                Advise with confidence.
              </strong>{" "}
              Give clients clear, informed answers on virtual digital assets and
              bring them into your practice the right way.
            </p>
            <p className="glass-card p-6 leading-relaxed text-muted-foreground">
              <strong className="text-foreground">
                Trade with discipline.
              </strong>{" "}
              Build your skills level by level, with the risk control and track
              record serious trading demands.
            </p>
          </div>
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
            For colleges, firms and institutions, we bring the same standard to
            classrooms, campuses and teams.
          </p>
        </div>
      </section>
      <section className="section-tone-1">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <SectionBadge>Company Overview</SectionBadge>
          <h2 className="mt-5 max-w-4xl text-3xl tracking-tight md:text-5xl">
            Built to bring structure to crypto learning in India.
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
                Crypto has reached India’s phones much faster than it has
                reached its classrooms. Millions of people are buying, trading
                and advising on digital assets, mostly on the strength of reels,
                group chats and tips from people with something to sell. Very
                few have been taught how these markets work, or how to tell
                education from marketing.
              </p>
              <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
                The problem is not a lack of information. It is a lack of
                structure.
              </p>
            </div>
            <div>
              <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
                CrypTution fills that gap. We give learners a clear path from
                first principles to practice, a simulator to test their
                decisions before real money is involved, and a certification
                they earn only when they meet the standard.
              </p>
              <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
                We believe good decisions in digital assets come from knowledge,
                discipline and practice, never from hype or luck.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tone-white">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <SectionBadge>Why the Name CrypTution?</SectionBadge>
          <h2 className="mt-5 max-w-4xl text-3xl tracking-tight md:text-5xl">
            CrypTution stands for Crypto Institution.
          </h2>
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
            The second word matters more to us than the first.
          </p>
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
            Crypto is the subject. Institution is the promise. Anyone can post a
            video or sell a course, and a course ends when the last lesson does.
            An institution keeps its curriculum current, assesses learners
            against a fixed standard and stays accountable for the quality of
            what it teaches.
          </p>
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
            That is what CrypTution is being built to be: a place India can
            trust for structured crypto education, where people learn, practice,
            get certified and keep growing as the market changes. A CrypTution
            certificate should mean something to the person who earns it and to
            everyone who sees it.
          </p>
        </div>
      </section>
      <section className="section-tone-1">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <h2 className="text-4xl">Who We Serve</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="glass-card p-7">
              <h3 className="text-2xl">Individuals</h3>
              <ul className="mt-5 list-disc space-y-4 pl-5 leading-relaxed text-muted-foreground marker:text-accent">
                <li>
                  Investors, from first timers to those who already hold virtual
                  digital assets
                </li>
                <li>
                  Traders who want structure, discipline and practice before
                  they scale up
                </li>
                <li>
                  Advisors and finance professionals whose clients are asking
                  about crypto
                </li>
                <li>Students and graduates planning a career in the sector</li>
                <li>
                  Working professionals and business families exploring the
                  asset class
                </li>
              </ul>
            </div>
            <div className="glass-card p-7">
              <h3 className="text-2xl">Institutions</h3>
              <ul className="mt-5 list-disc space-y-4 pl-5 leading-relaxed text-muted-foreground marker:text-accent">
                <li>Universities, colleges and business schools</li>
                <li>
                  Banks, wealth managers, family offices and advisor networks
                </li>
                <li>Corporates and fintechs</li>
                <li>
                  Industry bodies and educators working towards a common
                  standard for VDA education
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tone-white">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <SectionBadge>How You Can Learn With Us</SectionBadge>
          <h2 className="mt-5 max-w-4xl text-3xl tracking-tight md:text-5xl">
            One standard, many ways in.
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="glass-card p-7">
              <h3 className="text-2xl">For individuals</h3>
              <ul className="mt-5 list-disc space-y-4 pl-5 leading-relaxed text-muted-foreground marker:text-accent">
                <li>
                  <strong className="text-foreground">
                    Certification programmes.
                  </strong>{" "}
                  Self-paced learning (LMS) on our platform, from Padho (Learn)
                  to Seekho (Practise) and Badho (Grow), with tracks for
                  investors, advisors and traders.
                </li>
                <li>
                  <strong className="text-foreground">CryptoPedia.</strong>{" "}
                  Short, certified courses on a single topic, from wallet
                  security to crypto tax in India.
                </li>
                <li>
                  <strong className="text-foreground">
                    Classroom programmes and workshops.
                  </strong>{" "}
                  Instructor-led weekday and weekend batches, and focused
                  workshops on subjects such as custody, taxation and position
                  sizing.
                </li>
                <li>
                  <strong className="text-foreground">
                    Simulation and hands-on sessions.
                  </strong>{" "}
                  Guided sessions in our simulator, each built around a market
                  scenario, and practical exercises such as building a simple
                  long-term portfolio or placing a spot or futures trade with a
                  stop-loss.
                </li>
                <li>
                  <strong className="text-foreground">
                    Masterclasses and webinars.
                  </strong>{" "}
                  Live sessions with practitioners on market developments,
                  regulation and specialist topics.
                </li>
              </ul>
            </div>
            <div className="glass-card p-7">
              <h3 className="text-2xl">For institutions</h3>
              <ul className="mt-5 list-disc space-y-4 pl-5 leading-relaxed text-muted-foreground marker:text-accent">
                <li>
                  <strong className="text-foreground">
                    Colleges and universities.
                  </strong>{" "}
                  Industry-led VDA courses, masterclasses and certification for
                  students, through our Campus Programme.
                </li>
                <li>
                  <strong className="text-foreground">
                    Wealth managers, advisors and family offices.
                  </strong>{" "}
                  Capability programmes that help teams understand virtual
                  digital assets and handle the questions clients are already
                  asking.
                </li>
                <li>
                  <strong className="text-foreground">
                    Corporates and fintechs.
                  </strong>{" "}
                  Learning programmes for employees and leadership teams, shaped
                  around their business.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tone-1">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <SectionBadge>Our Mission</SectionBadge>
              <h2 className="mt-5 max-w-4xl text-3xl tracking-tight md:text-5xl">
                Raise the standard of crypto learning in India.
              </h2>
              <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
                To build knowledge, practical capability and professional
                standards that help individuals and institutions understand
                Virtual Digital Assets and engage with the digital asset economy
                responsibly.
              </p>
            </div>
            <div>
              <SectionBadge>Our Vision</SectionBadge>
              <h2 className="mt-5 max-w-4xl text-3xl tracking-tight md:text-5xl">
                The benchmark for VDA learning in India.
              </h2>
              <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
                To become India’s most trusted institution for Virtual Digital
                Asset knowledge, capability development and professional
                learning.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tone-white">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <SectionBadge>Core Values</SectionBadge>
          <h2 className="mt-5 max-w-4xl text-3xl tracking-tight md:text-5xl">
            What we hold ourselves to.
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map(({ title, description }, index) => {
              const Icon = valueIcons[index];
              return (
                <Reveal key={title}>
                  <div className="glass-card h-full p-7">
                    <Icon className="mb-4 text-accent" />
                    <h3 className="text-xl">{title}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-tone-1">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <SectionBadge>From the BitDelta India Ecosystem</SectionBadge>
          <h2 className="mt-5 max-w-4xl text-3xl tracking-tight md:text-5xl">
            Where learning meets real markets.
          </h2>
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
            CrypTution is an industry initiative by BitDelta India, an FIU-IND
            registered crypto exchange. That gives our learners something few
            courses can offer: a straight line from the classroom to the
            simulator, and from the simulator to live markets, when they are
            ready and if they choose to go. It also means they learn from people
            who see the market from the inside every day.
          </p>
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground">
            Our teaching stays independent. We never push a platform, token or
            product, and going live is always the learner’s own decision,
            subject to the exchange’s onboarding, KYC and risk checks.
          </p>
          <h2 className="mt-12 text-3xl">Ready to Begin Your Journey?</h2>
          <div className="mt-6 flex flex-wrap gap-4">
            <a className="btn-ghost" href="https://seekho.cryptution.com/login">
              Login
            </a>
            <a
              className="btn-primary"
              href="https://seekho.cryptution.com/register"
            >
              Register Now
            </a>
          </div>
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
        {
          name: "description",
          content:
            "Mission, vision, and values of India's structured crypto trading education ecosystem under BitDelta India.",
        },
        {
          name: "keywords",
          content:
            "about CrypTution, crypto education India, BitDelta India crypto program",
        },
        { property: "og:title", content: "About CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: AboutPage,
});
