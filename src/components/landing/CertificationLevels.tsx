import { useId, useState } from "react";
import {
  Wallet,
  ChevronDown,
  Practitioner,
  ChartCandlestick,
} from "@/components/icons";
import type { SiteIcon } from "@/components/icons";
import { certificationPathways, tradingLadder } from "@/lib/content";
import { trackCertificationPathViewed } from "@/lib/analytics/events";
import { useOnceInView } from "@/hooks/use-once-in-view";
import { cn } from "@/lib/utils";

import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";

const pathwayIcons: Record<
  (typeof certificationPathways.pathways)[number]["id"],
  SiteIcon
> = {
  investor: Wallet,
  cwp: Practitioner,
  accredited: ChartCandlestick,
};

type Pathway = (typeof certificationPathways.pathways)[number];

function PathwayCard({
  pathway,
  isOpen,
  onToggle,
  baseId,
}: {
  pathway: Pathway;
  isOpen: boolean;
  onToggle: () => void;
  baseId: string;
}) {
  const Icon = pathwayIcons[pathway.id];
  const panelId = baseId + pathway.id;
  const { comingSoon, title, audience, headline, intro, modules } = pathway;
  const topics = pathway.pillars.length
    ? pathway.pillars
    : [
        { title: "Padho · Study", desc: pathway.padho },
        { title: "Seekho · Learn", desc: pathway.seekho },
        { title: "Badho · Grow", desc: pathway.badho },
      ];
  return (
    <article
      className={cn(
        "row-span-2 mb-4 grid grid-rows-subgrid overflow-hidden rounded-2xl border transition-colors",
        isOpen ? "border-accent/50" : "border-border hover:border-accent/50",
      )}
    >
      <button
        type="button"
        id={panelId + "-trigger"}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center gap-3 bg-card px-4 py-6 text-left focus-visible:outline-offset-[-4px] sm:gap-5 sm:px-8"
      >
        <span className="hidden size-14 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent sm:grid">
          <Icon aria-hidden width={27} height={27} />
        </span>
        <span className="flex-1">
          <span className="block text-xl font-semibold leading-tight tracking-tight md:text-2xl">
            {title}
            {comingSoon && (
              <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-amber-300/10 px-2 py-1 align-middle text-xs font-medium leading-tight tracking-normal text-amber-200 sm:px-2.5 sm:text-sm">
                Coming soon
              </span>
            )}
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-muted-foreground md:text-base">
            {audience}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2 text-sm font-medium text-accent">
          <span className="hidden lg:inline">
            {isOpen
              ? "Hide details"
              : comingSoon
                ? "View levels"
                : "View curriculum"}
          </span>
          <ChevronDown
            aria-hidden
            className={cn(
              "transition-transform duration-300",
              isOpen && "rotate-180",
            )}
          />
        </span>
      </button>
      <div
        id={panelId}
        aria-labelledby={panelId + "-trigger"}
        role="region"
        inert={!isOpen}
        className={cn(
          "curriculum-body grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {comingSoon ? (
            <div className="space-y-5 p-6 sm:p-8">
              <h3 className="text-xl font-semibold">The Trader’s Ladder</h3>
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {tradingLadder.levels.map((level) => (
                  <li
                    className="border-l-2 border-accent/60 pl-4"
                    key={level.title}
                  >
                    <h4 className="font-medium">{level.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {level.tagline}
                    </p>
                  </li>
                ))}
              </ol>
              <a
                className="btn-primary inline-flex text-sm"
                href="/contact?topic=CVAT%20waitlist"
              >
                Join the waitlist
              </a>
            </div>
          ) : (
            <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
              <div>
                <h3 className="text-xl font-semibold leading-snug">
                  {headline || "Professional crypto advisory"}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {intro}
                </p>
                <dl className="mt-7 space-y-6">
                  {topics.map(({ title, desc }) => (
                    <div
                      key={title}
                      className="border-l-2 border-accent/50 pl-4"
                    >
                      <dt className="text-lg font-medium text-accent">
                        {title}
                        {comingSoon && (
                          <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-amber-300/10 px-2 py-1 align-middle text-xs font-medium leading-tight tracking-normal text-amber-200 sm:px-2.5 sm:text-sm">
                            Coming soon
                          </span>
                        )}
                      </dt>
                      <dd className="mt-1.5 leading-relaxed text-muted-foreground">
                        {desc}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
                <h3 className="mb-3 flex items-center justify-between text-xl font-semibold">
                  Course modules{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    {modules.length} modules
                  </span>
                </h3>
                <ol className="divide-y divide-border">
                  {modules.map((item, i) => (
                    <li key={item} className="flex gap-4 py-3 leading-relaxed">
                      <span
                        aria-hidden
                        className="font-medium tabular-nums text-accent"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item.replace(/^Module [0-9]+ — /, "")}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function CertificationLevels() {
  const baseId = useId();
  const [openPathways, setOpenPathways] = useState<Record<string, boolean>>({});
  const sectionRef = useOnceInView(() =>
    trackCertificationPathViewed("Certification Ladder"),
  );

  const togglePathway = (id: string, title: string) => {
    setOpenPathways((prev) => {
      const willOpen = !prev[id];
      if (willOpen) {
        trackCertificationPathViewed(title);
      }
      return { ...prev, [id]: willOpen };
    });
  };

  return (
    <section
      ref={sectionRef}
      id="certification-levels"
      className="section-tone-1 relative overflow-hidden"
    >
      <div className="relative page-gutters">
        <Reveal className="mx-auto max-w-6xl text-center">
          <SplitHeading
            className="font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Three pathways. One{" "}
            <span className="text-accent">structured journey</span>.
          </SplitHeading>
          <div className="mt-7 space-y-5">
            {certificationPathways.intro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-base font-normal leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="grid grid-cols-1 auto-rows-[1fr_auto]">
            {certificationPathways.pathways.map((pathway) => (
              <PathwayCard
                key={pathway.id}
                pathway={pathway}
                isOpen={Boolean(openPathways[pathway.id])}
                onToggle={() => togglePathway(pathway.id, pathway.title)}
                baseId={baseId}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
