import { useEffect } from "react";
import { initCleverTap } from "@/lib/analytics/clevertap";

export function CleverTapInit() {
  useEffect(() => {
    initCleverTap();
  }, []);

  return null;
}
