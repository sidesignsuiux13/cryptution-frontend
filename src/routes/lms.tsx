import { TraderIcon } from "@/components/landing/StageMark";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { PageShell } from "@/components/landing/PageShell";
import {
  CourseHero,
  Checklist,
  Steps,
  heading,
  wrap,
  copy,
  action,
} from "@/components/landing/CourseSections";
import { seoUrlMeta } from "@/lib/site";
import image from "@/assets/LMS 1.png";

const register = "https://seekho.cryptution.com/register";
const stages = [
  [
    "Padho: Learn",
    "Build a solid understanding first. Structured modules take you through each subject in a planned order, with expert-led videos, reading material, worked examples in rupees and real Indian and global case studies. Every module ends with a test, so you know you have got it before you move on.",
  ],
  [
    "Seekho: Practice",
    "Put what you have learnt to work in our simulator, with virtual capital and no real money at stake. Work through market scenarios in spot and futures, place trades with a stop-loss every time, keep a trading journal and see where your decisions lead. This is where knowledge turns into judgement.",
  ],
  [
    "Badho: Grow",
    "Keep growing after certification. Join a closed community of certified learners, learn from mentors and practitioners, stay current with market intelligence and move on to advanced pathways. When you are ready, and only if you choose to, you can take part in live markets through our exchange partner, BitDelta India.",
  ],
];
const pathways = [
  {
    code: "CVAI",
    name: "Investor",
    text: "For anyone who wants to invest in digital assets with understanding. Learn how blockchains, coins and tokens work, how exchanges, wallets and custody keep your assets safe, how crypto is taxed in India, and how to judge risk before you put money in.",
  },
  {
    code: "CVAP",
    name: "Practitioner",
    text: "For advisors, relationship managers and finance professionals whose clients are asking about crypto. Covers India’s regulatory and tax context, market cycles, portfolio construction, derivatives and leverage, client behaviour and risk, and how to build a credible advisory practice around virtual digital assets. Already a CVAI? Move straight on to CVAP.",
  },
  {
    code: "CVAT",
    name: "Trader",
    text: "For learners who want to trade with discipline. A four-level ladder, from Beginner to Advanced, Expert and Institutional, covering market structure, order types, technical analysis, derivatives, execution, trading psychology and risk management, with simulator practice at every level.",
    soon: true,
  },
];
const ladder = [
  [
    "Beginner Trader",
    "Curiosity is high. Experience is limited.",
    "Learn how crypto markets work, how orders are placed and why risk comes first. Guided simulations turn mistakes into lessons, not losses.",
  ],
  [
    "Advanced Trader",
    "Structure starts to replace instinct.",
    "Every trade begins with a plan. Charts are read with purpose, and risk management becomes part of the routine. Discipline is taking shape.",
  ],
  [
    "Expert Trader",
    "Consistency becomes visible.",
    "Decisions follow a repeatable process, not the last win or loss. Strategies adapt to changing conditions, and emotions stay in check through volatile markets.",
  ],
  [
    "Institutional Trader",
    "The highest level of trading maturity.",
    "Think beyond the single trade, to capital allocation, risk-adjusted returns, market cycles and long-term sustainability, held to the standards a professional desk expects.",
  ],
];
const assessment = [
  "A test at the end of every module, and a final examination for the full programme",
  "Pass percentage set in advance, with up to three attempts",
  "Distinction for learners who score 80% or above",
  "Questions that ask you to apply what you have learnt to new situations, not repeat it",
];
const rewards = [
  "A CrypTution certificate in your name, with your learner ID and date, once you pass",
  "The course handbook to keep",
  "Access to the Seekho simulator",
  "A place in the CrypTution community of certified learners",
];
function LMS() {
  return (
    <PageShell showSignup={false}>
      <CourseHero
        image={image}
        title="The CrypTution LMS: Padho. Seekho. Badho."
        tagline="Learn it. Practice it. Grow with it."
        description="India’s first structured certification pathway for Virtual Digital Assets, with tracks for investors, advisors and traders. Study at your own pace, practice in simulated markets and earn a certificate only once you have shown you can."
      >
        <a className={action} href="#pathways">
          Choose your track <ArrowDown width={17} height={17} />
        </a>
      </CourseHero>
      <section className="section-tone-1">
        <div className={wrap}>
          <h2 className={heading}>How it works</h2>
          <p className={"mt-5 max-w-3xl " + copy}>
            Every CrypTution certification follows the same three stages. Each
            one builds on the last, so nobody is asked to act on something they
            have not yet understood.
          </p>
          <Steps items={stages} />
        </div>
      </section>
      <section id="pathways" className="section-tone-white">
        <div className={wrap}>
          <h2 className={heading}>
            Three pathways.{" "}
            <span className="text-accent">One structured journey.</span>
          </h2>
          <p className={"mt-6 max-w-3xl " + copy}>
            Every learner follows the same Padho, Seekho, Badho journey. What
            changes is where it takes you. Each pathway has its own curriculum,
            practical work, assessments and certificate, built around what
            investors, practitioners and traders actually need to know.
          </p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {pathways.map((p) => (
              <article
                key={p.code}
                className="glass-card flex flex-col items-start gap-5 p-7"
              >
                <span className="inline-flex items-center gap-2 text-sm">
                  <span
                    className={
                      "size-2 rounded-full " +
                      (p.soon ? "bg-amber-400" : "bg-emerald-400")
                    }
                  />
                  {p.soon ? "Launching soon" : "Live"}
                </span>
                <h3 className="text-2xl font-medium tracking-tight">
                  Certified Virtual Asset {p.name} ({p.code})
                </h3>
                <p className={copy}>{p.text}</p>
                {p.soon && (
                  <a
                    className="btn-ghost mt-auto inline-flex items-center gap-3 text-sm"
                    href="/contact?topic=CVAT%20waitlist"
                  >
                    Join the waitlist <ArrowUpRight width={17} height={17} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-tone-1">
        <div className={wrap}>
          <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
            <div>
              <h2 className={heading}>The Trader’s Ladder</h2>
              <p className="my-5 text-2xl text-accent">
                From curiosity to institutional discipline.
              </p>
              <p className={copy}>
                CVAT is built as a four-level ladder. Each level has its own
                curriculum, simulator work, assessments and certificate, and you
                move up only when you have shown you are ready.
              </p>
            </div>
            <ol>
              {ladder.map(([title, intro, text], i) => (
                <li
                  key={title}
                  className="relative flex gap-5 pb-8 last:pb-0 after:absolute after:bottom-0 after:left-5 after:top-10 after:w-px after:bg-accent/30 last:after:hidden"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <TraderIcon index={i} />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mb-1 mt-3">{intro}</p>
                    <p className={copy}>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-12 rounded-2xl bg-accent/10 p-7 text-lg">
            Moving up the ladder is earned, never claimed. We look at how you
            trade, not how much you make: disciplined execution, consistent
            behaviour, a complete trading journal and what you give back to the
            community.
          </p>
        </div>
      </section>
      <section className="section-tone-white">
        <div className={wrap}>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl">How you are assessed</h2>
              <Checklist items={assessment} />
            </div>
            <div>
              <h2 className="text-3xl">What you receive</h2>
              <Checklist items={rewards} />
            </div>
          </div>
          <div className="mt-16 border-t border-border pt-14 text-center">
            <h2 className={heading}>Start your journey</h2>
            <p className="my-6">
              Understand first. Practice next. Grow from there.
            </p>
            <a href={register} className={action}>
              Register Now <ArrowUpRight width={17} height={17} />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
export const Route = createFileRoute("/lms")({
  component: LMS,
  head: () => {
    const { canonical, ogUrl } = seoUrlMeta("/lms");
    return {
      meta: [
        { title: "CrypTution LMS | Padho. Seekho. Badho." },
        {
          name: "description",
          content:
            "Compare investor, practitioner and trader pathways, simulator practice and certification assessments.",
        },
        ogUrl,
      ],
      links: [canonical],
    };
  },
});
