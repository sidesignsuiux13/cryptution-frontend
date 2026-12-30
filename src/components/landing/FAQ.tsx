import { motion, MotionConfig } from "framer-motion";
import { useId, useState } from "react";
import { ChevronDown } from "@/components/icons";
import categories from "@/lib/faqs.json";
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
    <div className="border-b border-border">
      <button
        type="button"
        id={id}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg py-5 text-left text-foreground transition-colors duration-200 hover:bg-accent/10 focus-visible:bg-accent/10 focus-visible:outline-2 focus-visible:outline-accent active:bg-accent/15"
      >
        <span className="font-display text-base font-medium leading-snug motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-2 motion-safe:group-focus-visible:translate-x-2">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "mr-2 size-7 shrink-0 rounded-full p-0.5 text-accent transition-[rotate,color,background-color] duration-200 group-hover:bg-accent group-hover:text-accent-foreground group-focus-visible:bg-accent group-focus-visible:text-accent-foreground",
            isOpen && "rotate-180",
          )}
          aria-hidden
        />
      </button>
      <div
        id={panelId}
        aria-labelledby={id}
        aria-hidden={!isOpen}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pr-6 leading-relaxed text-muted-foreground">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [category, setCategory] = useState(0);
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = term
    ? categories
        .flatMap((c) => c.items)
        .filter((f) =>
          (f.question + " " + f.answer).toLowerCase().includes(term),
        )
    : categories[category].items;
  const [page, setPage] = useState(0);
  const size = 7;
  function reset() {
    setOpenIndex(null);
    setPage(0);
  }
  function choose(i: number) {
    setCategory(i);
    setQuery("");
    reset();
  }
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <section id="faq" className="section-tone-1 relative">
        <div className="page-gutters">
          <div className="relative z-10 text-center">
            <SectionBadge>FAQ</SectionBadge>
            <h2
              className="mx-auto mt-7 max-w-2xl font-display font-normal leading-[1.02] tracking-tight text-foreground"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Questions <span className="text-accent">answered</span>.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[310px_1fr]">
            <div className="min-w-0">
              <input
                type="search"
                aria-label="Search all FAQs"
                placeholder="Search all FAQs"
                className="themed-input w-full rounded-xl border border-border px-4 py-3"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  reset();
                }}
              />
              <select
                aria-label="FAQ category"
                className="mt-3 w-full rounded-lg border border-border bg-card p-3 lg:hidden"
                value={term ? "" : category}
                onChange={(e) => choose(Number(e.target.value))}
              >
                {term && (
                  <option disabled value="">
                    All categories
                  </option>
                )}
                {categories.map((c, i) => (
                  <option key={c.title} value={i}>
                    {c.title}
                  </option>
                ))}
              </select>
              <div
                onPointerLeave={() => setHovered(null)}
                className="mt-3 hidden lg:grid gap-1"
              >
                {categories.map((c, i) => (
                  <button
                    type="button"
                    key={c.title}
                    aria-pressed={!term && category === i}
                    onClick={() => choose(i)}
                    className="relative isolate rounded-lg px-4 py-3 text-left text-sm transition-colors hover:text-accent aria-pressed:text-accent"
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setHovered(i);
                    }}
                    onFocus={() => setHovered(i)}
                    onBlur={() => setHovered(null)}
                  >
                    {c.title}
                    {(hovered ?? (term ? null : category)) === i && (
                      <motion.span
                        layoutId="faq-choice"
                        aria-hidden
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 38,
                          mass: 0.85,
                        }}
                        className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-accent/15"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div className="min-w-0">
              {term && (
                <div className="mb-3 flex items-center gap-3 text-sm">
                  <span role="status">
                    {results.length
                      ? results.length + " results"
                      : "No matches. Try another term."}
                  </span>
                  {results.length > size && (
                    <>
                      <button
                        disabled={!page}
                        className="ml-auto disabled:opacity-40"
                        onClick={() => {
                          setPage(page - 1);
                          setOpenIndex(null);
                        }}
                      >
                        Previous
                      </button>
                      <span>
                        {page + 1} / {Math.ceil(results.length / size)}
                      </span>
                      <button
                        disabled={(page + 1) * size >= results.length}
                        className="disabled:opacity-40"
                        onClick={() => {
                          setPage(page + 1);
                          setOpenIndex(null);
                        }}
                      >
                        Next
                      </button>
                    </>
                  )}
                </div>
              )}
              <div className="grid">
                {results
                  .slice(page * size, (page + 1) * size)
                  .map((faq, index) => (
                    <FaqItem
                      key={faq.question}
                      id={`${baseId}-faq-${index}`}
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openIndex === index}
                      onToggle={() =>
                        setOpenIndex(openIndex === index ? null : index)
                      }
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
