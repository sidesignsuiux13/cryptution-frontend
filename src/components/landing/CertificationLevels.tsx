import { useId, useState } from "react";
import { BookOpen, CheckCircle2, ChevronDown, LineChart, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { certificationPathways } from "@/lib/content";
import { trackCertificationPathViewed } from "@/lib/analytics/events";
import { useOnceInView } from "@/hooks/use-once-in-view";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";
import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";

type PathwayTheme = {
  accent: string;
  pillBg: string;
  badgeBg: string;
  badgeBorder: string;
  bannerGradient: string;
  bannerGradientLight: string;
};

const pathwayThemes: Record<(typeof certificationPathways.pathways)[number]["id"], PathwayTheme> = {
  investor: {
    accent: "#378ADD",
    pillBg: "rgba(55, 138, 221, 0.12)",
    badgeBg: "rgba(55, 138, 221, 0.2)",
    badgeBorder: "rgba(55, 138, 221, 0.35)",
    bannerGradient:
      "linear-gradient(135deg, #08213F 0%, #143867 55%, rgba(55, 138, 221, 0.28) 100%)",
    bannerGradientLight:
      "linear-gradient(135deg, #F4F9FE 0%, #E8F2FC 50%, rgba(55, 138, 221, 0.14) 100%)",
  },
  cwp: {
    accent: "#534AB7",
    pillBg: "rgba(83, 74, 183, 0.12)",
    badgeBg: "rgba(83, 74, 183, 0.2)",
    badgeBorder: "rgba(83, 74, 183, 0.35)",
    bannerGradient:
      "linear-gradient(135deg, #08213F 0%, #143867 55%, rgba(83, 74, 183, 0.28) 100%)",
    bannerGradientLight:
      "linear-gradient(135deg, #F9F8FE 0%, #EEECFA 50%, rgba(83, 74, 183, 0.14) 100%)",
  },
  accredited: {
    accent: "#BA7517",
    pillBg: "rgba(186, 117, 23, 0.12)",
    badgeBg: "rgba(186, 117, 23, 0.2)",
    badgeBorder: "rgba(186, 117, 23, 0.35)",
    bannerGradient:
      "linear-gradient(135deg, #08213F 0%, #143867 55%, rgba(186, 117, 23, 0.22) 100%)",
    bannerGradientLight:
      "linear-gradient(135deg, #FFFBF5 0%, #FEF4E4 50%, rgba(186, 117, 23, 0.14) 100%)",
  },
};

const pathwayIcons: Record<(typeof certificationPathways.pathways)[number]["id"], LucideIcon> = {
  investor: BookOpen,
  cwp: LineChart,
  accredited: Trophy,
};

const pskLabels = ["Padho (Study)", "Seekho (Learn)", "Badho (Grow)"] as const;

function PathwayConnector() {
  return (
    <div aria-hidden className="flex justify-center py-1">
      <div className="h-5 w-0.5 bg-border" />
    </div>
  );
}

function PathwayPskColumn({ label, text }: Readonly<{ label: string; text: string }>) {
  return (
    <div>
      <p className="text-xs font-normal uppercase tracking-[0.16em] text-accent">{label}</p>
      <p className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}

function PathwayCard({
  pathway,
  isOpen,
  onToggle,
  baseId,
}: Readonly<{
  pathway: (typeof certificationPathways.pathways)[number];
  isOpen: boolean;
  onToggle: () => void;
  baseId: string;
}>) {
  const { theme } = useTheme();
  const pathwayTheme = pathwayThemes[pathway.id];
  const Icon = pathwayIcons[pathway.id];
  const isLight = theme === "light";
  const bannerGradient = isLight ? pathwayTheme.bannerGradientLight : pathwayTheme.bannerGradient;
  const pskValues = [pathway.padho, pathway.seekho, pathway.badho] as const;
  const bannerId = `${baseId}-${pathway.id}-banner`;
  const bodyId = `${baseId}-${pathway.id}-body`;
  const isComingSoon = pathway.comingSoon;
  const hasPsk = Boolean(pathway.padho || pathway.seekho || pathway.badho);
  const hasPillars = pathway.pillars.length > 0;
  const hasModules = pathway.modules.length > 0;

  return (
    <article className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-card)]">
      <button
        type="button"
        id={bannerId}
        onClick={isComingSoon ? undefined : onToggle}
        disabled={isComingSoon}
        aria-expanded={isComingSoon ? undefined : isOpen}
        aria-controls={isComingSoon ? undefined : bodyId}
        className={cn(
          "relative block min-h-36 w-full overflow-hidden py-5 text-left",
          isComingSoon && "cursor-default",
        )}
      >
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 transition-transform duration-300",
            isOpen && !isComingSoon && "scale-[1.03]",
          )}
          style={{ background: bannerGradient }}
        />
        {isLight ? null : (
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10"
          />
        )}
        <div className="relative flex items-center gap-3 px-5 sm:gap-4 sm:px-6">
          <div
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border sm:h-12 sm:w-12"
            style={{
              backgroundColor: pathwayTheme.badgeBg,
              borderColor: pathwayTheme.badgeBorder,
              color: pathwayTheme.accent,
            }}
          >
            <Icon className="h-5 w-5" aria-hidden />
          </div>
          <div className="min-w-0 flex-1">
            <p
              className={cn(
                "font-display text-lg font-normal sm:text-2xl",
                isLight ? "text-foreground" : "text-white",
              )}
            >
              {pathway.title}
            </p>
            <p
              className={cn(
                "mt-0.5 text-xs sm:text-sm",
                isLight ? "text-muted-foreground" : "text-white/75",
              )}
            >
              {pathway.audience}
            </p>
          </div>
          {isComingSoon ? (
            <span
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]",
                isLight
                  ? "border-amber-500/40 bg-amber-500/10 text-amber-700"
                  : "border-amber-300/40 bg-amber-400/15 text-amber-200",
              )}
            >
              Coming Soon
            </span>
          ) : (
            <ChevronDown
              className={cn(
                "h-5 w-5 shrink-0 transition-transform duration-300",
                isLight ? "text-muted-foreground" : "text-white/90",
                isOpen && "rotate-180",
              )}
              aria-hidden
            />
          )}
        </div>
      </button>

      {!isComingSoon ? (
        <div id={bodyId} aria-labelledby={bannerId} hidden={!isOpen}>
          <div className="border-t border-border/80 bg-card px-5 py-6 sm:px-6">
            {pathway.headline ? (
              <p className="font-display text-xl font-normal text-foreground sm:text-2xl">{pathway.headline}</p>
            ) : null}
            {pathway.intro ? (
              <p className={cn("text-sm font-normal leading-relaxed text-muted-foreground", pathway.headline && "mt-3")}>
                {pathway.intro}
              </p>
            ) : null}

            {hasPillars ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {pathway.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-border/80 bg-background/40 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: pathwayTheme.accent }}>
                      {pillar.title}
                    </p>
                    <p className="mt-2 text-sm font-normal leading-relaxed text-muted-foreground">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            ) : null}

            {hasPsk ? (
              <>
                <div className="mt-5 flex flex-wrap gap-2">
                  {pskLabels.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full px-3 py-1 text-[11px] font-medium"
                      style={{ backgroundColor: pathwayTheme.pillBg, color: pathwayTheme.accent }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <div className="mt-8 grid gap-8 md:grid-cols-3">
                  {pskLabels.map((label, i) => (
                    <PathwayPskColumn key={label} label={label} text={pskValues[i]} />
                  ))}
                </div>
              </>
            ) : null}

            {hasModules ? (
              <div className="mt-8">
                <p className="text-xs font-normal uppercase tracking-[0.16em] text-accent">Modules</p>
                <ul
                  className={cn(
                    "mt-4 grid gap-3",
                    pathway.modules.length > 8 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2",
                  )}
                >
                  {pathway.modules.map((module) => (
                    <li
                      key={module}
                      className="flex items-start gap-2 rounded-lg border border-border/70 bg-background/30 px-3 py-2.5 text-sm font-normal text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-accent" />
                      <span>{module}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {pathway.outcomes.length > 0 ? (
              <div className="mt-8 overflow-hidden rounded-xl border border-border/80 bg-background/40 p-5">
                <p className="text-xs font-normal uppercase tracking-[0.16em] text-accent">Key Outcomes</p>
                <ul className="mt-3 space-y-2">
                  {pathway.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-sm font-normal text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-accent" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function CertificationLevels() {
  const baseId = useId();
  const [openPathways, setOpenPathways] = useState<Record<string, boolean>>({});
  const sectionRef = useOnceInView(() => trackCertificationPathViewed("Certification Ladder"));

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
      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-6xl text-center">
          <span className="section-label text-sm tracking-[0.18em] sm:text-base">
            <span>{certificationPathways.badge}</span>
          </span>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Three pathways. One <span style={{ color: "#4A9FFF" }}>structured journey</span>.
          </SplitHeading>
          <div className="mt-7 space-y-5">
            {certificationPathways.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="text-base font-normal leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-16 max-w-4xl">
          <div>
            {certificationPathways.pathways.map((pathway, index) => (
              <div key={pathway.id}>
                <PathwayCard
                  pathway={pathway}
                  isOpen={Boolean(openPathways[pathway.id])}
                  onToggle={() => togglePathway(pathway.id, pathway.title)}
                  baseId={baseId}
                />
                {index < certificationPathways.pathways.length - 1 ? <PathwayConnector /> : null}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
