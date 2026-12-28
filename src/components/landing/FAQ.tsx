import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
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
    <div className="glass-card h-full border-border transition-colors hover:border-primary/30">
      <button
        type="button"
        id={id}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-display text-base font-medium leading-snug text-foreground">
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
      <div id={panelId} aria-labelledby={id} hidden={!isOpen}>
        <p className="border-t border-border px-6 pb-6 pt-4 text-base font-normal leading-relaxed text-muted-foreground md:px-7 md:pb-7">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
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
                  {c.title} ({c.items.length})
                </option>
              ))}
            </select>
            <div className="mt-3 hidden lg:grid gap-1">
              {categories.map((c, i) => (
                <button
                  type="button"
                  key={c.title}
                  aria-pressed={!term && category === i}
                  onClick={() => choose(i)}
                  className="flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-left text-sm hover:bg-accent/10 aria-pressed:bg-accent/15 aria-pressed:text-accent"
                >
                  {c.title}
                  <span>{c.items.length}</span>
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
            <div className="grid gap-2">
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
  );
}
