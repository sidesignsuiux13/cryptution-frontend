import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { homeFaqs } from "@/lib/content";
import { cn } from "@/lib/utils";
import { SectionBadge } from "./primitives/SectionBadge";

function FaqItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `${id}-panel`;

  return (
    <div className="glass-card h-full border-border transition-colors hover:border-primary/30">
      <button
        type="button"
        id={id}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-start justify-between gap-4 p-6 text-left md:p-7"
      >
        <span className="font-display text-lg font-normal leading-snug text-foreground md:text-xl">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "mt-1 h-5 w-5 shrink-0 text-accent transition-transform duration-300",
            isOpen && "rotate-180",
          )}
          aria-hidden
        />
      </button>
      <div
        id={panelId}
        aria-labelledby={id}
        hidden={!isOpen}
      >
        <p className="border-t border-border px-6 pb-6 pt-4 text-base font-normal leading-relaxed text-muted-foreground md:px-7 md:pb-7">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-tone-1 relative">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="relative z-10 text-center">
          <SectionBadge>FAQ</SectionBadge>
          <h2
            className="mx-auto mt-7 max-w-2xl font-display font-normal leading-[1.02] tracking-tight text-foreground"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Questions <span style={{ color: "#4A9FFF" }}>answered</span>.
          </h2>
        </div>

        <div className="relative z-10 mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {homeFaqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              id={`${baseId}-faq-${index}`}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
