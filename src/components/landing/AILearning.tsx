import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

export function AILearning() {
  return (
    <section className="section-tone-white relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-4xl lg:text-left">
          <SectionBadge>AI Learning Philosophy</SectionBadge>
          <SplitHeading
            className="mx-auto mt-7 max-w-3xl font-display font-normal leading-[1.02] tracking-tight lg:mx-0"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Intelligence serves discipline, <span style={{ color: "#4A9FFF" }}>not convenience</span>.
          </SplitHeading>
          <p className="mx-auto mt-6 max-w-2xl text-base font-normal text-muted-foreground lg:mx-0">
            Trading education requires behavioural insight. AI diagnoses, adapts, and guides at
            enrolment and through simulation, supporting teachers, not replacing them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
