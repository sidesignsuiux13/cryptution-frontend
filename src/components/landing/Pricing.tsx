import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { pricing } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

const feeRows = [
  { label: "Standard programme fee", value: pricing.standardFee, tone: "default" as const },
  { label: "Launch cohort fee", value: pricing.launchCohortFee, tone: "emphasis" as const },
  { label: "Implementation credit", value: pricing.implementationCredit, tone: "accent" as const },
] as const;

function feeValueClass(tone: (typeof feeRows)[number]["tone"]) {
  if (tone === "accent") return "font-display text-2xl font-normal sm:text-3xl text-[#4A9FFF]";
  if (tone === "emphasis") return "font-display text-2xl font-normal text-foreground sm:text-3xl";
  return "font-display text-2xl font-normal sm:text-3xl";
}

const feedbackSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Enter a valid email"),
  feedback: z.string().trim().min(10, "Feedback must be at least 10 characters"),
});

function FeedbackModal({ open, onClose }: Readonly<{ open: boolean; onClose: () => void }>) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = feedbackSchema.safeParse({ name, email, feedback });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your inputs");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thank you for your feedback.");
      setName("");
      setEmail("");
      setFeedback("");
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center px-4">
      <button type="button" aria-label="Close feedback form" className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-normal uppercase tracking-[0.16em] text-accent">Share Feedback</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-muted-foreground">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="themed-input w-full rounded-lg px-4 py-3 text-sm outline-none focus:border-accent/60"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-muted-foreground">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="themed-input w-full rounded-lg px-4 py-3 text-sm outline-none focus:border-accent/60"
              placeholder="you@domain.com"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-muted-foreground">Feedback</label>
            <textarea
              rows={4}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="themed-input w-full resize-none rounded-lg px-4 py-3 text-sm outline-none focus:border-accent/60"
              placeholder="Share your thoughts…"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary hover:btn-primary-hover inline-flex items-center gap-2 text-sm disabled:opacity-60"
          >
            {submitting ? "Submitting…" : "Submit Feedback"} <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export function Pricing() {
  const [active, setActive] = useState(0);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const card = pricing.cards[active];

  const prev = () => setActive((i) => (i === 0 ? pricing.cards.length - 1 : i - 1));
  const next = () => setActive((i) => (i === pricing.cards.length - 1 ? 0 : i + 1));

  return (
    <section id="pricing" className="section-tone-white relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionBadge>{pricing.badge}</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 4.25rem)" }}
          >
            Structured pricing, with real{" "}
            <span style={{ color: "#4A9FFF" }}>implementation credit</span>.
          </SplitHeading>
          <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
            {pricing.intro}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-8 max-w-3xl">
          <div className="mb-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={prev}
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground hover:border-accent/40 hover:text-foreground"
              aria-label="Previous pathway"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {pricing.cards.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Show ${c.title}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-colors",
                    i === active ? "bg-accent" : "bg-border",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground hover:border-accent/40 hover:text-foreground"
              aria-label="Next pathway"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="glass-card relative overflow-hidden p-8 md:p-10 hover:border-primary/40 hover:shadow-[0_8px_40px_rgba(30,99,255,0.18)]">
            <p className="text-xs font-normal uppercase tracking-[0.16em] text-accent">Pathway</p>
            <h3 className="mt-2 font-display text-2xl font-normal text-foreground sm:text-3xl">{card.title}</h3>

            {card.comingSoon ? (
              <div className="mt-10 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-8 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-300">Coming Soon</p>
                <p className="mt-3 text-sm font-normal text-muted-foreground">
                  Pricing and enrolment details for this pathway will be published shortly.
                </p>
              </div>
            ) : (
              <>
                <div className="mt-8 divide-y divide-border">
                  {feeRows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-6 py-5 first:pt-0 last:pb-0">
                      <p className="text-sm font-normal text-muted-foreground">{row.label}</p>
                      <p className={feeValueClass(row.tone)}>{row.value}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-8 text-sm font-normal leading-relaxed text-muted-foreground">
                  {pricing.creditNote}
                </p>

                <div className="mt-8 space-y-3 rounded-xl border border-border bg-muted/30 px-5 py-5">
                  <p className="text-sm font-normal leading-relaxed text-foreground">{pricing.netLaunch}</p>
                  <p className="text-sm font-normal leading-relaxed text-muted-foreground">
                    {pricing.netStandard}
                  </p>
                </div>
              </>
            )}

            <div className="absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setFeedbackOpen(true)}
            className="btn-ghost hover:btn-ghost-hover inline-flex items-center gap-2 text-sm"
          >
            Share Feedback <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="https://seekho.cryptution.com// "
            className="btn-primary hover:btn-primary-hover inline-flex items-center gap-2 text-sm"
          >
            Login <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>

      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </section>
  );
}
