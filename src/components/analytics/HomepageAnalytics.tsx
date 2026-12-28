import { useEffect } from "react";
import { whenCleverTapReady, resetSessionEventLocks } from "@/lib/analytics/clevertap";
import { trackLandingPageViewed } from "@/lib/analytics/events";

export function HomepageAnalytics() {
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      // In DEV, clear once-locks so refresh always re-fires landing_page_viewed
      if (import.meta.env.DEV) {
        resetSessionEventLocks();
      }

      await whenCleverTapReady();
      if (cancelled) return;

      trackLandingPageViewed();
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
