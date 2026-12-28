import { TestimonialSlider, type Review } from "@/components/ui/testimonial-slider-1";
import rohanImg from "@/assets/testimonial-rohan.jpg";
import priyaImg from "@/assets/testimonial-priya.jpg";
import arjunImg from "@/assets/testimonial-arjun.jpg";
import nehaImg from "@/assets/testimonial-neha.jpg";
import vikramImg from "@/assets/testimonial-vikram.jpg";
import { Reveal } from "./primitives/Reveal";
import { SectionBadge } from "./primitives/SectionBadge";
import { SplitHeading } from "./primitives/SplitHeading";

const reviews: Review[] = [
  {
    id: 1,
    name: "Rohan M.",
    affiliation: "Certified Virtual Asset Investor (CVAI) track",
    quote:
      "Padho gave me the basics I never had, and Seekho let me make my mistakes with fake money instead of real money.",
    imageSrc: rohanImg,
    thumbnailSrc: rohanImg,
  },
  {
    id: 2,
    name: "Priya S.",
    affiliation: "Certified Virtual Asset Practitioner (CVAP) track",
    quote:
      "The simulated client scenarios were closer to real advisory work than anything I'd practised before.",
    imageSrc: priyaImg,
    thumbnailSrc: priyaImg,
  },
  {
    id: 3,
    name: "Arjun K.",
    affiliation: "Certified Virtual Asset Trader (CVAT) track",
    quote:
      "Journaling every trade in Seekho changed how I think about risk, well before I touched real capital.",
    imageSrc: arjunImg,
    thumbnailSrc: arjunImg,
  },
  {
    id: 4,
    name: "Neha T.",
    affiliation: "Certified Virtual Asset Investor (CVAI) track",
    quote:
      "I'd tried to learn crypto from YouTube for a year. Ten guided trades taught me more than any video.",
    imageSrc: nehaImg,
    thumbnailSrc: nehaImg,
  },
  {
    id: 5,
    name: "Vikram D.",
    affiliation: "Certified Virtual Asset Trader (CVAT) track",
    quote:
      "The leaderboard and the expert reviews kept me honest about my own discipline, not just my profit and loss.",
    imageSrc: vikramImg,
    thumbnailSrc: vikramImg,
  },
];

export function Testimonials() {
  return (
    <section className="section-tone-2 relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="max-w-4xl">
          <SectionBadge>Testimonials</SectionBadge>
          <SplitHeading
            className="mt-7 font-display font-normal leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 4.25rem)" }}
          >
            Real progress. <span style={{ color: "#4A9FFF" }}>Real learners.</span>
          </SplitHeading>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <p className="mb-4 text-sm italic text-muted-foreground">
            Placeholder testimonials written in the CrypTution voice, pending real learner quotes ahead of launch.
          </p>
          <TestimonialSlider reviews={reviews} />
        </Reveal>
      </div>
    </section>
  );
}
