import { Link } from "@tanstack/react-router";
import { ArrowRight, Info } from "@/components/icons";
import journey from "@/assets/ai-features/journey.webp";
import pace from "@/assets/ai-features/pace.webp";
import gaps from "@/assets/ai-features/gaps.webp";
import practice from "@/assets/ai-features/practice.webp";
import habits from "@/assets/ai-features/habits.webp";
import growth from "@/assets/ai-features/growth.webp";
import aiAssistantImg from "@/assets/ai-assistant.jpeg";
import { aiFeatures } from "@/lib/content";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

const visuals = [journey, pace, gaps, practice, habits, growth];
export function IntelligenceRobot() {
  return (
    <section
      id="ai-learning"
      className="section-tone-1 relative overflow-hidden"
    >
      <div className="relative page-gutters">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="flex flex-col">
            <Reveal>
              <SectionBadge>AI Learning</SectionBadge>
              <SplitHeading
                className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
              >
                A personal coach for{" "}
                <span className="text-accent">your learning</span>, not a
                chatbot.
              </SplitHeading>
              <div className="mt-6 space-y-5">
                {aiFeatures.homeIntro.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-base font-normal leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <img
            src={aiAssistantImg}
            alt="AI assistant greeting with an “Ask away…” prompt"
            width={736}
            height={736}
            className="mx-auto h-auto w-full max-w-[620px] rounded-[2rem] shadow-xl lg:mr-0"
          />
        </div>
        <h3 className="mt-20 text-center text-3xl tracking-tight md:mt-28 md:text-4xl">
          What it does for you
        </h3>
        <ul className="mt-10 grid auto-rows-fr gap-5 lg:grid-cols-2">
          {aiFeatures.home.map(([title, text], index) => (
            <li
              key={title}
              className="grid overflow-hidden rounded-2xl bg-white text-[var(--brand-bg-deep)] shadow-lg sm:grid-cols-[28%_1fr]"
            >
              <div className="coach-art" aria-hidden>
                <img
                  src={visuals[index]}
                  alt=""
                  loading="lazy"
                  width={384}
                  height={384}
                  className="relative z-10 w-28 max-w-full object-contain"
                />
              </div>
              <div className="self-center p-6">
                <h4 className="text-lg font-medium">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--brand-bg-mid)]">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <aside
          role="note"
          aria-labelledby="ai-boundary"
          className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-5 text-center"
        >
          <h3
            id="ai-boundary"
            className="flex items-center justify-center gap-2 text-lg font-semibold"
          >
            <Info className="size-5 shrink-0 text-amber-200" />
            What it will never do
          </h3>
          <p className="mt-2 text-balance leading-relaxed text-foreground">
            {aiFeatures.boundary}
          </p>
        </aside>
        <h3 className="mt-14 text-center text-3xl tracking-tight">
          Learn smarter from day one
        </h3>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
          <a
            className="btn-primary"
            href="https://seekho.cryptution.com/register"
          >
            Register Now
          </a>
          <Link
            to="/ai-learning"
            className="cta-link inline-flex items-center gap-2 text-sm text-accent hover:text-foreground"
          >
            Explore AI Learning <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
