import { useState } from "react";
import { Mail, Phone, ArrowUpRight } from "@/components/icons";
import { SectionBadge } from "./primitives/SectionBadge";

const audiences = [
  {
    name: "Learners",
    description:
      "Help choosing a LMS certification pathway, a CryptoPedia course or an upcoming event.",
    topics: [
      "LMS certification pathway",
      "CVAT waitlist",
      "CryptoPedia",
      "Events and webinars",
      "Mentorship",
      "Community membership",
    ],
  },
  {
    name: "Colleges and universities",
    description: "Programmes for your students through our Campus Programme.",
    topics: [
      "Campus Programme",
      "Workshops and masterclasses",
      "Student certification",
    ],
  },
  {
    name: "Firms and professionals",
    description:
      "Programmes for wealth managers, advisors, family offices, banks and corporates.",
    topics: [
      "Professional programmes",
      "Professional certification",
      "Team training",
      "Custom programmes",
    ],
  },
  {
    name: "Partnerships and media",
    description: "Collaborations, events and press enquiries.",
    topics: ["Collaboration", "Event partnership", "Press enquiry"],
  },
];

const field =
  "themed-input mt-2 w-full min-w-0 rounded-lg border border-border px-4 py-3 text-base font-normal text-foreground focus:border-accent";
export function Contact({ standalone = false }: { standalone?: boolean }) {
  const initial = standalone
    ? new URLSearchParams(window.location.search).get("topic")
    : null;
  const [audience, setAudience] = useState(
    audiences.find((a) => a.topics.includes(initial ?? ""))?.name ?? "",
  );
  const active = audiences.find((a) => a.name === audience);
  const [topic, setTopic] = useState(
    active?.topics.includes(initial ?? "") ? (initial ?? "") : "",
  );
  const email = [
    "Campus Programme",
    "Professional programmes",
    "CVAT waitlist",
    "CryptoPedia",
  ].includes(topic)
    ? "connect@cryptution.com"
    : "hello@cryptution.com";
  const Heading = standalone ? "h1" : "h2";
  function draft(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = "CrypTution | " + audience + " | " + data.get("Topic");
    const body = Array.from(data.entries())
      .filter(([, value]) => value)
      .map(([key, value]) => key + ": " + value)
      .join("\n");
    window.location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  }
  return (
    <section id="contact" className={standalone ? "section-tone-1" : "section-tone-white"}>
      <div className="page-gutters grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionBadge>Contact</SectionBadge>
          <Heading className="mt-6 text-5xl font-display tracking-tight md:text-6xl">
            Take the <span className="text-accent">first step.</span>
          </Heading>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            Whether you want to start learning, bring CrypTution to your campus
            or train your team, we will point you in the right direction.
          </p>
          <dl className="my-8 space-y-5">
            {audiences.map((a) => (
              <div key={a.name}>
                <dt className="font-semibold">{a.name}</dt>
                <dd className="mt-1 text-muted-foreground">{a.description}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-5 text-accent">
            <a className="flex items-center gap-2" href={"mailto:" + email}>
              <Mail width={17} height={17} />
              {email}
            </a>
            <a className="flex items-center gap-2" href="tel:+918828296716">
              <Phone width={17} height={17} />
              +91 88282 96716
            </a>
          </div>
        </div>
        <form
          onSubmit={draft}
          className="glass-card grid min-w-0 content-start gap-5 p-5 text-sm font-medium sm:grid-cols-2 md:p-8"
        >
          <label>
            Full name
            <input
              className={field}
              name="Name"
              autoComplete="name"
              required
              pattern=".*\S.*"
              maxLength={100}
            />
          </label>
          <label>
            Email address
            <input
              className={field}
              name="Email"
              type="email"
              autoComplete="email"
              required
              maxLength={255}
            />
          </label>
          <label>
            Phone number (optional)
            <input
              className={field}
              name="Phone"
              type="tel"
              autoComplete="tel"
              maxLength={20}
            />
          </label>
          <label>
            City (optional)
            <input
              className={field}
              name="City"
              autoComplete="address-level2"
              maxLength={100}
            />
          </label>
          <label className="sm:col-span-2">
            Who is this enquiry for?
            <select
              className={field}
              name="Audience"
              required
              value={audience}
              onChange={(e) => {
                setAudience(e.target.value);
                setTopic("");
              }}
            >
              <option value="">Select an audience</option>
              {audiences.map((a) => (
                <option key={a.name}>{a.name}</option>
              ))}
            </select>
          </label>
          {active && active !== audiences[0] && (
            <label className="sm:col-span-2">
              {active.name === "Colleges and universities"
                ? "College or university"
                : "Organisation"}{" "}
              (optional)
              <input
                name="Organisation"
                autoComplete="organization"
                className={field}
                maxLength={150}
              />
            </label>
          )}
          <label className="sm:col-span-2">
            What can we help with?
            <select
              key={audience}
              className={field}
              required
              disabled={!active}
              name="Topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="">
                {active ? "Choose a topic" : "Select an audience first"}
              </option>
              {active?.topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
              <option>Other</option>
            </select>
          </label>
          <label className="sm:col-span-2">
            Message
            <textarea
              className={field}
              rows={4}
              name="Message"
              required
              maxLength={1500}
              placeholder="Tell us what you’d like to know…"
            />
          </label>
          <p className="sm:col-span-2 text-xs text-muted-foreground">
            Review and send your enquiry in your email app. If it doesn’t open,
            email {email} directly.
          </p>
          <button
            type="submit"
            className="btn-primary flex items-center justify-center gap-2 sm:col-span-2"
          >
            Open email draft <ArrowUpRight width={16} height={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
