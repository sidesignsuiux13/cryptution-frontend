import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ChevronDown,
  ArrowUpRight,
  Mail,
  Phone,
  Search,
  Bitcoin,
  Blocks,
  ChartNoAxesCombined,
  ChartCandlestick,
  IndianRupee,
} from "@/components/icons";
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
import image from "@/assets/CryptoPedia 1.png";

const stages = [
  [
    "Learn.",
    "Short lessons with worked examples in rupees, real events from India and around the world, and expert demonstrations where they help. Take it in one sitting or several.",
  ],
  [
    "Test.",
    "A quiz at the end checks whether you can apply what you have learnt, not just whether you remember it.",
  ],
  ["Earn.", "Pass, and you receive a digital certificate for that topic."],
];
const principles = [
  "Every example in rupees, lakh and crore, with Indian tax rules where they apply",
  "Lessons drawn from real events",
  "Facts checked against sources and dated, so you know what you are reading",
  "No tips, no token picks and no platform promotion",
  "Each course stands on its own, so you never need to take one to understand another",
];
const groups = [
  {
    title: "Crypto fundamentals",
    icon: Bitcoin,
    courses: [
      "Crypto Simplified",
      "Bitcoin",
      "Ethereum Explained",
      "Crypto Wallets and Security",
      "Stablecoins",
      "Crypto Mining, Staking and Network Rewards",
    ],
  },
  {
    title: "Blockchain and the digital asset ecosystem",
    icon: Blocks,
    courses: [
      "Centralised Exchanges and DeFi Simplified",
      "NFTs for Beginners",
      "Blockchain and the Metaverse Made Easy",
      "Layer 2 and Blockchain Scalability Explained",
      "Real-World Asset Tokenisation Explained",
    ],
  },
  {
    title: "Markets and analysis",
    icon: ChartNoAxesCombined,
    courses: [
      "Analysing Crypto Markets",
      "Reading Crypto Charts",
      "On-Chain Analysis",
      "Tokenomics",
    ],
  },
  {
    title: "Trading and derivatives",
    icon: ChartCandlestick,
    courses: [
      "Understanding Risk in Crypto Markets",
      "Understanding Crypto Derivatives",
      "Crypto Trading Strategies",
      "Crypto ETFs and Institutional Participation",
    ],
  },
  { title: "Tax", icon: IndianRupee, courses: ["Crypto Taxation in India"] },
];
function CryptoPedia() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const term = query.trim().toLowerCase();
  const filtered = groups
    .filter((g) => !category || g.title === category)
    .map((g) => ({
      ...g,
      courses: g.courses.filter((c) =>
        (g.title + " " + c).toLowerCase().includes(term),
      ),
    }))
    .filter((g) => g.courses.length);
  function reset() {
    setCategory("");
    setQuery("");
  }
  return (
    <PageShell showSignup={false}>
      <CourseHero
        image={image}
        title="Learn what you need, skip what you don’t"
        tagline="Crypto. One Topic at a Time."
        description="Want to know how crypto is taxed in India, what a perpetual contract is, or how to keep your wallet safe? You do not need a full course for that. CryptoPedia gives you one topic, explained properly, with a certificate to show for it."
      >
        <a className={action} href="#courses" onClick={reset}>
          Explore the courses <ArrowDown width={17} height={17} />
        </a>
      </CourseHero>
      <section className="section-tone-1">
        <div className={wrap}>
          <div className="grid gap-5 leading-relaxed text-muted-foreground lg:grid-cols-2 lg:gap-16">
            <p>
              You may not want to learn everything about crypto at once.
              Perhaps you just want an answer to the question in front of you,
              or a deeper look at the one subject you care about.
            </p>
            <p>
              CryptoPedia is a growing library of short, focused courses, each
              covering a single subject. Pick a topic, finish it in about 90
              minutes, and come back for the next one when you are ready.
            </p>
          </div>
          <h2 className="mt-16 text-balance text-3xl tracking-tight">
            Learn a topic. Test your knowledge. Earn your certificate.
          </h2>
          <Steps items={stages} course />
        </div>
      </section>
      <section className="section-tone-white">
        <div className={wrap}>
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <h2 className={heading}>
              Written for <span className="text-accent">Indian learners</span>
            </h2>
            <Checklist items={principles} />
          </div>
        </div>
      </section>
      <section id="courses" className="section-tone-1">
        <div className={wrap}>
          <h2 className={heading}>Choose your topic</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-[minmax(0,1fr)_24rem]">
            <label className="relative min-w-0">
              <Search
                width={18} height={18}
                className="absolute left-4 top-4 text-muted-foreground"
              />
              <input
                type="search"
                aria-label="Search courses"
                placeholder="Search courses"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="themed-input w-full rounded-xl border border-border py-3 pl-12 pr-4"
              />
            </label>
            <div className="relative min-w-0">
              <select
                aria-label="Filter by topic"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-card py-3 pl-4 pr-12 forced-colors:appearance-auto"
              >
                <option value="">All topics</option>
                {groups.map((g) => (
                  <option key={g.title}>{g.title}</option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-white forced-colors:hidden"
              />
            </div>
          </div>
          <div role="status" className="mt-4 text-sm text-muted-foreground">
            {filtered.length
              ? "Select a course to enquire by email."
              : "No courses match your search."}{" "}
            {(category || query) && (
              <button className="ml-2 text-accent underline" onClick={reset}>
                Clear filters
              </button>
            )}
          </div>
          {filtered.map(({ title, icon: Icon, courses }) => (
            <div
              key={title}
              className="mt-9 grid gap-5 border-t border-border pt-8 lg:grid-cols-[1fr_2fr]"
            >
              <h3 className="flex items-start gap-4 text-xl font-medium">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon width={23} height={23} />
                </span>
                <span className="pt-2">{title}</span>
              </h3>
              <ul className="grid auto-rows-fr gap-3 sm:grid-cols-2">
                {courses.map((course) => (
                  <li key={course}>
                    <a
                      className="group flex h-full items-center justify-between gap-4 rounded-xl border border-border p-5 transition-colors hover:border-accent/60 hover:bg-accent/10"
                      href={
                        "mailto:connect@cryptution.com?subject=" +
                        encodeURIComponent("CryptoPedia enquiry: " + course)
                      }
                    >
                      {course}
                      <ArrowUpRight
                        width={17} height={17}
                        className="shrink-0 text-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className={"mt-10 " + copy}>New courses are added regularly.</p>
        </div>
      </section>
      <section className="section-tone-white text-center">
        <div className={wrap}>
          <h2 className={heading}>Ready to go further?</h2>
          <p className={"mx-auto my-6 max-w-2xl " + copy}>
            Every course ends by pointing you to the topics worth taking next.
            When you want the full picture,{" "}
            <Link
              className="text-accent underline underline-offset-4"
              to="/lms"
            >
              CrypTution’s certification programmes
            </Link>{" "}
            will take you all the way, whenever you are ready.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-5 text-sm">
            <a
              className="flex items-center gap-2"
              href="mailto:connect@cryptution.com"
            >
              <Mail className="text-accent" width={17} height={17} />
              connect@cryptution.com
            </a>
            <a className="flex items-center gap-2" href="tel:+918828296716">
              <Phone className="text-accent" width={17} height={17} />
              +91 88282 96716
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
export const Route = createFileRoute("/cryptopedia")({
  component: CryptoPedia,
  head: () => {
    const { canonical, ogUrl } = seoUrlMeta("/cryptopedia");
    return {
      meta: [
        { title: "CryptoPedia | CrypTution" },
        {
          name: "description",
          content:
            "Explore short, single-topic crypto courses for Indian learners, from Bitcoin and wallet security to crypto taxation.",
        },
        ogUrl,
      ],
      links: [canonical],
    };
  },
});
