import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { trackCards } from "@/lib/content";
import investorImg from "@/assets/invst image.png";
import cwpImg from "@/assets/seekho-strategist.jpg";
import traderImg from "@/assets/trader image.png";
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from "@/components/ui/animated-slideshow";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

const slideTextClass =
  "font-display text-3xl font-normal uppercase leading-none tracking-tighter md:text-4xl lg:text-5xl";

const slides = [
  { ...trackCards[0], imageUrl: investorImg },
  { ...trackCards[1], imageUrl: cwpImg },
  { ...trackCards[2], imageUrl: traderImg },
] as const;

export function LearningTracksOverview() {
  return (
    <section id="learning-tracks" className="section-tone-1 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <SectionBadge>Learning Tracks</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
          >
            Find your <span style={{ color: "#4A9FFF" }}>pathway</span>.
          </SplitHeading>
          <p className="mt-7 text-base font-normal leading-relaxed text-muted-foreground">
            Three learner tracks. One professional development ecosystem, progression earned through
            performance and discipline.
          </p>
        </Reveal>

        <Reveal className="mt-20">
          <HoverSlider className="text-foreground">
            <div className="flex flex-col flex-wrap items-center justify-between gap-10 lg:flex-row lg:gap-16">
              <div className="flex w-full flex-col space-y-2 md:space-y-4 lg:w-auto">
                {slides.map((slide, index) => (
                  <TextStaggerHover
                    key={slide.id}
                    index={index}
                    text={slide.title}
                    className={`cursor-pointer ${slideTextClass}`}
                  />
                ))}
              </div>

              <HoverSliderImageWrap className="aspect-[4/5] w-full max-w-md lg:max-w-lg">
                {slides.map((slide, index) => (
                  <HoverSliderImage
                    key={slide.id}
                    index={index}
                    imageUrl={slide.imageUrl}
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="size-full rounded-2xl object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                ))}
              </HoverSliderImageWrap>
            </div>
          </HoverSlider>
        </Reveal>

        <Reveal className="mt-12">
          <Link
            to="/learning-tracks"
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-6 py-3 text-xs font-normal uppercase tracking-[0.14em] text-accent hover:bg-accent/20"
          >
            Explore Learning Tracks <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
