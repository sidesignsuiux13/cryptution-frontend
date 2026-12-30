import { defineConfig, loadEnv } from "vite";
import svgr from "vite-plugin-svgr";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (
    env.VITE_SITE_URL || "https://cryptution-dev.vinsys.live"
  ).replace(/\/$/, "");
  const ogImageUrl = env.VITE_OG_IMAGE_URL || `${siteUrl}/og-share.jpg`;

  return {
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
      }),
      svgr({
        include: "**/@material-design-icons/svg/round/*.svg?react",
        svgrOptions: {
          svgProps: {
            fill: "currentColor",
            "aria-hidden": "true",
            focusable: "false",
          },
        },
      }),
      react(),
      tailwindcss(),
      tsconfigPaths(),
      {
        name: "inject-og-absolute-urls",
        transformIndexHtml(html) {
          return html.replaceAll("__OG_IMAGE_URL__", ogImageUrl);
        },
      },
    ],
    server: {
      port: 8080,
      host: true,
    },
    preview: {
      port: 8080,
    },
  };
});
