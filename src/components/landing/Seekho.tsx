import { Reveal } from "./primitives/Reveal";
import { SplitHeading } from "./primitives/SplitHeading";
import { SectionBadge } from "./primitives/SectionBadge";
import { SectionNumber } from "./primitives/SectionNumber";
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from "@/components/ui/animated-slideshow";
import beginnerImg from "@/assets/seekho-beginner.jpg";
import investorImg from "@/assets/invst image.png";
import traderImg from "@/assets/trader image.png";
import strategistImg from "@/assets/seekho-strategist.jpg";
import masterImg from "@/assets/seekho-master.jpg";

const slideTextClass =
  "font-display text-4xl font-normal uppercase leading-none tracking-tighter md:text-5xl lg:text-6xl";

const slides = [
  { id: "beginner", tier: "Tier-1", title: "Beginner", imageUrl: beginnerImg },
  { id: "investor", tier: "Tier-2", title: "Certified Virtual Asset Investor (CVAI)", imageUrl: investorImg },
  { id: "trader", tier: "Tier-3", title: "Certified Virtual Asset Trader (CVAT)", imageUrl: traderImg },
  { id: "strategist", tier: "Tier-4", title: "Strategist", imageUrl: strategistImg },
  { id: "master", tier: "Tier-5", title: "Master", imageUrl: masterImg },
];

export function Seekho() {
  return (
    <section id="seekho" className="section-pad section-bg-mid relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "var(--gradient-section-b)" }} />
      <div className="pointer-events-none absolute -top-10 left-4 -z-10 md:left-12">
        <SectionNumber>02</SectionNumber>
      </div>
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <SectionBadge number="02">Seekho</SectionBadge>
          <SplitHeading className="mt-7 font-display font-normal leading-[1.02] tracking-tight" style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}>
            A track built for <span style={{ color: "#4A9FFF" }}>mastery</span>.
          </SplitHeading>
          <p className="mt-7 text-base font-normal leading-relaxed text-muted-foreground">
            Five structured tiers. One clear path from your first lesson to operating like a professional.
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
                    prefix={<span className={`${slideTextClass} text-[#b0b0b0]`}>{slide.tier}</span>}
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
      </div>
    </section>
  );
}
