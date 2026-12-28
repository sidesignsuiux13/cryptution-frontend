import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

export function AILearning() {
  return (
    <section className="section-tone-white relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-4xl lg:text-left">
          <SectionBadge>Our Approach</SectionBadge>
          <SplitHeading
            className="mx-auto mt-7 max-w-3xl font-display font-normal leading-[1.02] tracking-tight lg:mx-0"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Intelligence that builds discipline,{" "}
            <span style={{ color: "#4A9FFF" }}>not shortcuts</span>.
          </SplitHeading>
          <p className="mx-auto mt-6 max-w-2xl text-base font-normal text-muted-foreground lg:mx-0">
            Learning about markets is as much about behaviour as it is about
            knowledge. AI Learning works out where you are starting from, adapts
            as you go and guides you through practice. It supports our teachers.
            It never replaces them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
