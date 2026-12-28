import { useEffect, useRef } from "react";
import { whenCleverTapReady } from "@/lib/analytics/clevertap";

export function useOnceInView(onView: () => void, threshold = 0.35) {
  const ref = useRef<HTMLElement | null>(null);
  const hasTracked = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || hasTracked.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasTracked.current) return;
        hasTracked.current = true;
        void whenCleverTapReady().then(() => onView());
        observer.disconnect();
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [onView, threshold]);

  return ref;
}
