import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { aboutPreview, brand } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

export function AboutPreview() {
  return (
    <section id="about-preview" className="section-tone-2 relative overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:px-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <Reveal>
          <SectionBadge>About {brand.name}</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            An institution grade crypto <span style={{ color: "#4A9FFF" }}>education ecosystem</span>.
          </SplitHeading>
          <p className="mt-4 text-sm font-normal text-muted-foreground">
            An Initiative of {brand.parent}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-5">
            {aboutPreview.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="text-base font-normal leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            <p className="text-base font-normal leading-relaxed text-muted-foreground">{aboutPreview.aafm}</p>
          </div>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-normal text-accent hover:text-foreground"
          >
            Learn More About CrypTution <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
