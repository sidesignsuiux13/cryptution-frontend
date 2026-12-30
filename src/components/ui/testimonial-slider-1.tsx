import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type Review = {
  id: string | number;
  name: string;
  affiliation: string;
  quote: string;
  imageSrc: string;
  thumbnailSrc: string;
};

interface TestimonialSliderProps {
  reviews: Review[];
  className?: string;
}

export function TestimonialSlider({ reviews, className }: TestimonialSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const activeReview = reviews[currentIndex];

  const handleNext = () => {
    setDirection("right");
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setDirection("left");
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleThumbnailClick = (index: number) => {
    setDirection(index > currentIndex ? "right" : "left");
    setCurrentIndex(index);
  };

  const thumbnailReviews = reviews.filter((_, i) => i !== currentIndex).slice(0, 3);

  const imageVariants = {
    enter: (dir: "left" | "right") => ({
      y: dir === "right" ? "100%" : "-100%",
      opacity: 0,
    }),
    center: { y: 0, opacity: 1 },
    exit: (dir: "left" | "right") => ({
      y: dir === "right" ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  const textVariants = {
    enter: (dir: "left" | "right") => ({
      x: dir === "right" ? 50 : -50,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: "left" | "right") => ({
      x: dir === "right" ? -50 : 50,
      opacity: 0,
    }),
  };

  return (
    <div
      className={cn(
        "relative min-h-[520px] w-full overflow-hidden rounded-2xl border border-border bg-card/40 p-6 text-foreground md:min-h-[480px] md:p-10",
        className,
      )}
    >
      <div className="grid h-full grid-cols-1 gap-8 md:grid-cols-12">
        <div className="order-2 flex flex-col justify-between md:order-1 md:col-span-3">
          <div className="flex flex-row justify-between space-x-4 md:flex-col md:justify-start md:space-x-0 md:space-y-4">
            <span className="font-mono text-sm text-muted-foreground">
              {String(currentIndex + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
            </span>
            <h2 className="hidden text-sm font-medium uppercase tracking-widest [writing-mode:vertical-rl] md:block md:rotate-180">
              Reviews
            </h2>
          </div>

          <div className="mt-8 flex space-x-2 md:mt-0">
            {thumbnailReviews.map((review) => {
              const originalIndex = reviews.findIndex((r) => r.id === review.id);
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => handleThumbnailClick(originalIndex)}
                  className="h-20 w-16 overflow-hidden rounded-md opacity-70 transition-opacity duration-300 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:h-24 md:w-20"
                  aria-label={`View review from ${review.name}`}
                >
                  <img
                    src={review.thumbnailSrc}
                    alt={review.name}
                    className="size-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative order-1 h-80 min-h-[320px] md:order-2 md:col-span-4 md:min-h-[420px]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
              key={currentIndex}
              src={activeReview.imageSrc}
              alt={activeReview.name}
              custom={direction}
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 size-full rounded-lg object-cover object-top"
            />
          </AnimatePresence>
        </div>

        <div className="order-3 flex flex-col justify-between md:col-span-5 md:pl-8">
          <div className="relative min-h-[180px] overflow-hidden pt-2 md:min-h-[200px] md:pt-16">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              >
                <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">
                  {activeReview.affiliation}
                </p>
                <h3 className="mt-1 font-display text-xl font-normal text-foreground">{activeReview.name}</h3>
                <blockquote className="mt-6 font-display text-xl font-normal leading-snug text-foreground/90 md:text-2xl">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center space-x-2 md:mt-0">
            <Button
              variant="outline"
              size="icon"
              className="size-12 rounded-full border-muted-foreground/50"
              onClick={handlePrev}
              aria-label="Previous review"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="size-12 rounded-full"
              onClick={handleNext}
              aria-label="Next review"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
