import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Mail, Send, ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import {
  contactInterests,
  contactObjectives,
  contactPlaceholder,
  learningTracks,
} from "@/lib/content";
import { getAnalyticsIdentity, trackEnquiryStarted, trackEnquirySubmitted } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

const inputClassName =
  "themed-input w-full rounded-lg px-4 py-3 text-sm font-normal text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:themed-input-focus focus:border-accent/60";

type MultiSelectProps = {
  options: readonly string[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder: string;
};

function MultiSelect({ options, value, onChange, placeholder }: Readonly<MultiSelectProps>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    onChange(value.includes(option) ? value.filter((item) => item !== option) : [...value, option]);
  };

  const displayValue =
    value.length === 0 ? placeholder : value.length === 1 ? value[0] : `${value.length} selected`;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(inputClassName, "flex items-center justify-between gap-3 text-left")}
      >
        <span className={cn("truncate", value.length === 0 && "text-muted-foreground/60")}>{displayValue}</span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 opacity-60 transition-transform", open && "rotate-180")} />
      </button>
      {open ? (
        <div
          role="listbox"
          aria-multiselectable
          className="absolute z-20 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border border-white/10 bg-card p-2 shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
        >
          {options.map((option) => {
            const checked = value.includes(option);
            return (
              <label
                key={option}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 text-sm font-normal leading-snug transition-colors",
                  checked ? "bg-accent/10 text-foreground" : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                    checked ? "border-accent bg-accent" : "border-white/30 bg-transparent",
                  )}
                >
                  {checked ? (
                    <svg viewBox="0 0 10 8" className="h-2.5 w-2.5 fill-white" aria-hidden>
                      <path
                        d="M1 4l2.5 2.5L9 1"
                        stroke="white"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : null}
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => toggleOption(option)}
                />
                {option}
              </label>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

const schema = z.object({
  name: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(20),
  city: z.string().trim().min(1, "City is required").max(100),
  track: z.string().min(1, "Select a learning track"),
  interests: z.array(z.string()).min(1, "Select what you are interested in"),
  objectives: z.array(z.string()).min(1, "Select your primary objective"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
});

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  city: "",
  track: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedObjectives, setSelectedObjectives] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const { pageName } = getAnalyticsIdentity();

  const handleEnquiryStarted = () => {
    trackEnquiryStarted({
      sourcePage: pageName,
      trackInterest: form.track,
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({
      ...form,
      interests: selectedInterests,
      objectives: selectedObjectives,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your inputs");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      trackEnquirySubmitted({
        fullName: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        city: parsed.data.city,
        learningTrack: parsed.data.track,
        enquiryType: [...parsed.data.interests, ...parsed.data.objectives].join(", "),
      });
      setSubmitting(false);
      toast.success("Thank you, we will respond to your enquiry shortly.");
      setForm(emptyForm);
      setSelectedInterests([]);
      setSelectedObjectives([]);
    }, 700);
  };

  return (
    <section id="contact" className="section-tone-white relative overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:px-10 lg:grid-cols-[45fr_55fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionBadge>Contact</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Take the <span style={{ color: "#4A9FFF" }}>first step</span>.
          </SplitHeading>
          <p className="mt-7 max-w-md text-base font-normal leading-relaxed text-muted-foreground">
            Our team will guide you to the right learning track, Certified Virtual Asset Investor (CVAI), Certified Virtual Asset Practitioner (CVAP),
            or Certified Virtual Asset Trader (CVAT).
          </p>
          <a
            href={`mailto:${contactPlaceholder.email}`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-normal text-accent hover:text-foreground"
          >
            <Mail className="h-4 w-4" /> {contactPlaceholder.email}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <p className="mt-4 text-xs font-normal text-muted-foreground">{contactPlaceholder.note}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.form
            onSubmit={onSubmit}
            onFocusCapture={handleEnquiryStarted}
            className="glass-card p-7 md:p-10"
            whileHover={{ y: -2 }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-normal uppercase tracking-[0.16em] text-muted-foreground">
                  Full Name
                </label>
                <input
                  className={inputClassName}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  maxLength={100}
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-normal uppercase tracking-[0.16em] text-muted-foreground">
                  Email Address
                </label>
                <input
                  type="email"
                  className={inputClassName}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@domain.com"
                  maxLength={255}
                />
              </div>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-normal uppercase tracking-[0.16em] text-muted-foreground">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className={inputClassName}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91"
                  maxLength={20}
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-normal uppercase tracking-[0.16em] text-muted-foreground">
                  City
                </label>
                <input
                  className={inputClassName}
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Your city"
                  maxLength={100}
                />
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-xs font-normal uppercase tracking-[0.16em] text-muted-foreground">
                Learning Track of Interest
              </label>
              <div className="relative">
                <select
                  className={cn(
                    inputClassName,
                    "appearance-none pr-10",
                    !form.track && "text-muted-foreground/60",
                  )}
                  value={form.track}
                  onChange={(e) => setForm({ ...form, track: e.target.value })}
                >
                  <option value="">Select a track</option>
                  {learningTracks.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 shrink-0 opacity-60"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-normal uppercase tracking-[0.16em] text-muted-foreground">
                  What are you interested in?
                </label>
                <MultiSelect
                  options={contactInterests}
                  value={selectedInterests}
                  onChange={setSelectedInterests}
                  placeholder="Select interests"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-normal uppercase tracking-[0.16em] text-muted-foreground">
                  What is your primary objective?
                </label>
                <MultiSelect
                  options={contactObjectives}
                  value={selectedObjectives}
                  onChange={setSelectedObjectives}
                  placeholder="Select objectives"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-xs font-normal uppercase tracking-[0.16em] text-muted-foreground">
                Message / Enquiry
              </label>
              <textarea
                rows={5}
                className={inputClassName + " resize-none"}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your goals…"
                maxLength={2000}
              />
            </div>
            <p className="mt-4 text-xs font-normal text-muted-foreground">
              Your data will only be used to respond to your enquiry and will not be shared with
              third parties.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-xs font-normal uppercase tracking-[0.16em] text-white shadow-[0_8px_30px_rgba(30,99,255,0.35)] transition-transform hover:translate-y-[-1px] disabled:opacity-60"
            >
              {submitting ? "Submitting…" : "Submit Enquiry"} <Send className="h-3.5 w-3.5" />
            </button>
          </motion.form>
        </Reveal>
      </div>
    </section>
  );
}
