import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import { initCleverTap } from "./lib/analytics/clevertap";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import "./styles.css";

initCleverTap();

const router = getRouter();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReactLenis root options={{
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      allowNestedScroll: true,
      smoothKeyboard: true,
      stopInertiaOnNavigate: true,
      prevent: () => document.body.style.overflow === "hidden",
    }}>
      <RouterProvider router={router} />
    </ReactLenis>
  </StrictMode>,
);
