import { useCallback, useEffect, useRef, useState } from "react";
import {
  HERO_CROSSFADE_MS,
  HERO_SLIDE_DURATION_MS,
  heroSlides,
} from "./heroSlides";
import "./HeroCarousel.css";

const PILL_END_SIZE = 8;
const PILL_START_HEIGHT = 10;

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function clampPillWidth(viewportWidth: number) {
  return Math.min(40, Math.max(30, viewportWidth * 0.05));
}

function ChevronLeftIcon() {
  return (
    <svg
      className="hero-carousel__arrow-icon"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      className="hero-carousel__arrow-icon"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg
      className="hero-carousel__playback-icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      className="hero-carousel__playback-icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86Z" />
    </svg>
  );
}

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [copyFading, setCopyFading] = useState(false);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [progress, setProgress] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [pillMax, setPillMax] = useState(40);

  const playingRef = useRef(playing);
  const indexRef = useRef(index);
  const elapsedRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const resumeAfterVisibleRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);

  const slideCount = heroSlides.length;
  const active = heroSlides[displayIndex] ?? heroSlides[0];

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    const updatePillMax = () => setPillMax(clampPillWidth(window.innerWidth));
    updatePillMax();
    window.addEventListener("resize", updatePillMax, { passive: true });
    return () => window.removeEventListener("resize", updatePillMax);
  }, []);

  const stopClock = useCallback(() => {
    if (frameRef.current != null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    startRef.current = null;
  }, []);

  const goTo = useCallback(
    (next: number) => {
      const normalized = ((next % slideCount) + slideCount) % slideCount;
      if (normalized === indexRef.current) {
        elapsedRef.current = 0;
        setProgress(0);
        setCycleKey((k) => k + 1);
        return;
      }

      setIndex(normalized);
      elapsedRef.current = 0;
      setProgress(0);
      setCycleKey((k) => k + 1);

      if (prefersReducedMotion()) {
        setDisplayIndex(normalized);
        setCopyFading(false);
        return;
      }

      setCopyFading(true);
      if (fadeTimerRef.current != null) window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = window.setTimeout(() => {
        setDisplayIndex(normalized);
        setCopyFading(false);
        fadeTimerRef.current = null;
      }, HERO_CROSSFADE_MS / 2);
    },
    [slideCount],
  );

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current != null) window.clearTimeout(fadeTimerRef.current);
    };
  }, []);

  const goNext = useCallback(() => {
    goTo(indexRef.current + 1);
  }, [goTo]);

  const goPrev = useCallback(() => {
    goTo(indexRef.current - 1);
  }, [goTo]);

  // Shared timing source for pill shrink + slide advance.
  useEffect(() => {
    stopClock();

    if (!playing) return;

    const tick = (now: number) => {
      if (startRef.current == null) {
        startRef.current = now - elapsedRef.current;
      }

      const elapsed = now - startRef.current;
      elapsedRef.current = elapsed;
      const nextProgress = Math.min(1, elapsed / HERO_SLIDE_DURATION_MS);
      setProgress(nextProgress);

      if (nextProgress >= 1) {
        elapsedRef.current = 0;
        startRef.current = null;
        goNext();
        return;
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      stopClock();
    };
  }, [playing, cycleKey, goNext, stopClock]);

  // Pause while the tab is hidden; resume if it was playing.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        resumeAfterVisibleRef.current = playingRef.current;
        if (playingRef.current) {
          setPlaying(false);
        }
        return;
      }

      if (resumeAfterVisibleRef.current) {
        resumeAfterVisibleRef.current = false;
        setPlaying(true);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest?.(".hero-carousel")) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  const pillWidth = pillMax - progress * (pillMax - PILL_END_SIZE);
  const pillHeight = PILL_START_HEIGHT - progress * (PILL_START_HEIGHT - PILL_END_SIZE);

  return (
    <section
      className="hero-carousel"
      data-playing={playing ? "true" : "false"}
      data-slide={active.id}
      aria-label="Explore CrypTution"
      aria-roledescription="carousel"
      style={{ ["--hero-carousel-dot-count" as string]: slideCount }}
      tabIndex={0}
    >
      <div className="hero-carousel__images" aria-hidden="true">
        {heroSlides.map((slide, i) => (
          <img
            key={slide.id}
            src={slide.image}
            alt=""
            className={i === index ? "is-active" : undefined}
            style={{ objectPosition: slide.objectPosition }}
            fetchPriority={i === 0 ? "high" : "auto"}
            decoding="async"
          />
        ))}
      </div>

      <div className="hero-carousel__shade" aria-hidden="true" />

      <div
        className={`hero-carousel__copy${copyFading ? " is-fading" : ""}`}
        aria-live="off"
        aria-atomic="true"
      >
        <p className="hero-carousel__label">{active.label}</p>
        <h1 className="hero-carousel__title">
          {active.titleLines ? (
            active.titleLines.map((line) => (
              <span key={line} className="hero-carousel__title-line">
                {line}
              </span>
            ))
          ) : (
            active.title
          )}
        </h1>
        <p className="hero-carousel__subtitle">{active.subtitle}</p>
        <a className="hero-carousel__cta" href={active.href}>
          {active.cta}
          <span className="hero-carousel__cta-icon" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>

      <div className="hero-carousel__controls">
        <div className="hero-carousel__dots">
          <button
            type="button"
            className="hero-carousel__playback"
            aria-label={playing ? "Pause carousel" : "Play carousel"}
            onClick={() => setPlaying((prev) => !prev)}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>

          <div
            className="hero-carousel__indicators"
            role="group"
            aria-label="Choose a slide"
          >
            {heroSlides.map((slide, i) => {
              const isActive = i === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={slide.label}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => goTo(i)}
                >
                  {isActive ? (
                    <span
                      className="hero-carousel__timer"
                      aria-hidden="true"
                      style={{
                        width: `${pillWidth}px`,
                        height: `${pillHeight}px`,
                      }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hero-carousel__arrows">
          <button type="button" aria-label="Previous slide" onClick={goPrev}>
            <ChevronLeftIcon />
          </button>
          <button type="button" aria-label="Next slide" onClick={goNext}>
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
