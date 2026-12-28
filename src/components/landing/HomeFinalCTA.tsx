import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";

export function HomeFinalCTA() {
  return (
    <section className="section-tone-1 relative overflow-hidden">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <Reveal>
          <SplitHeading
            className="font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}
          >
            Begin your <span style={{ color: "#4A9FFF" }}>structured journey</span>.
          </SplitHeading>
          <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
            Enrolment is not just course payment, it is seed capital for your trading journey. Take
            the first step toward disciplined, certified crypto market education.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://seekho.cryptution.com// "
              className="btn-primary hover:btn-primary-hover inline-flex items-center gap-2 text-sm"
            >
              Login <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/about"
              className="btn-ghost hover:btn-ghost-hover inline-flex items-center gap-2 text-sm"
            >
              Know More
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
