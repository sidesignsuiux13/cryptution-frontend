import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import type Lenis from "lenis";
import { useLenis } from "lenis/react";

export function scrollWithinPage(lenis: Lenis | undefined, target: HTMLElement | 0) {
  requestAnimationFrame(() => {
    if (target && !target.isConnected) return;
    if (!lenis) {
      if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0 });
      return;
    }
    // Measure after closing the mobile menu or clearing course filters.
    lenis.resize();
    lenis.scrollTo(target);
  });
}

export function useSectionLinks() {
  const router = useRouter();
  const lenis = useLenis();

  // Lazy routes can mount after the initial viewport measurement.
  useEffect(() => {
    if (!lenis) return;
    lenis.resize();
    return router.subscribe("onRendered", () => lenis.resize());
  }, [lenis, router]);

  useEffect(() => {
    function followAnchor(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target || link.hasAttribute("download") || !link.hash ||
          link.origin !== location.origin || link.pathname !== location.pathname ||
          link.search !== location.search) return;
      const hash = link.hash.slice(1);
      const target = document.getElementById(hash);
      if (!target) return;
      event.preventDefault();
      if (location.hash !== link.hash) {
        void router.navigate({ hash, search: true, resetScroll: false, hashScrollIntoView: false });
      }
      scrollWithinPage(lenis, target);
    }
    document.addEventListener("click", followAnchor);
    return () => document.removeEventListener("click", followAnchor);
  }, [lenis, router]);
}
