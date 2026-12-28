import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { pskFramework, pskSectionIntro } from "@/lib/content";
import { trackLearningFrameworkViewed } from "@/lib/analytics/events";
import { useOnceInView } from "@/hooks/use-once-in-view";
import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";

export function PadhoSeekhoBadho() {
  const sectionRef = useOnceInView(() => trackLearningFrameworkViewed());

  return (
    <section ref={sectionRef} id="framework" className="section-tone-2 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-4xl text-center">
          <SplitHeading
            className="font-display font-normal leading-[1.0] tracking-tight min-[480px]:whitespace-nowrap"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            <span className="text-foreground">Padho.</span>{" "}
            <span className="text-muted-foreground">Seekho.</span>{" "}
            <span style={{ color: "#4A9FFF" }}>Badho.</span>
          </SplitHeading>
          <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
            {pskSectionIntro}
          </p>
        </Reveal>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {pskFramework.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.22}>
              <div className="glass-card relative h-full overflow-hidden p-9 hover:translate-y-[-4px] hover:scale-[1.01] hover:border-primary/40 hover:shadow-[0_8px_40px_rgba(30,99,255,0.18)]">
                <div className="pillar-number font-display text-8xl font-normal leading-none">{p.n}</div>
                <h3 className="mt-6 font-display text-4xl font-normal text-foreground">{p.name}</h3>
                <p className="mt-3 text-xs font-normal uppercase tracking-[0.18em] text-accent">{p.tag}</p>
                <p className="mt-4 text-sm font-normal leading-relaxed text-muted-foreground">
                  <span className="text-foreground">{p.name}</span> {p.summary}
                </p>
                <div className="absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/learning-tracks"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-foreground"
          >
            Explore the Learning Framework <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
