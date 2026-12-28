const DEFAULT_SITE_URL = "https://cryptution-dev.vinsys.live";

/** Public site origin for canonical URLs and Open Graph tags. */
export function getSiteUrl(): string {
  const url = import.meta.env.VITE_SITE_URL ?? DEFAULT_SITE_URL;
  return url.replace(/\/$/, "");
}

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}

export function seoUrlMeta(path: string) {
  const url = absoluteUrl(path);
  return {
    ogUrl: { property: "og:url" as const, content: url },
    canonical: { rel: "canonical" as const, href: url },
  };
}

/** Hero background video. Set VITE_HERO_VIDEO_URL (e.g. /videos/cryptution-hero.mp4) after adding the file to public/videos/. */
export function getHeroVideoUrl(): string | undefined {
  const configured = import.meta.env.VITE_HERO_VIDEO_URL;
  return configured || undefined;
}

/** Open Graph / social share preview image. Must be an absolute https URL for Teams/Slack/WhatsApp. */
export function getOgImageUrl(): string {
  if (import.meta.env.VITE_OG_IMAGE_URL) {
    return import.meta.env.VITE_OG_IMAGE_URL;
  }
  return absoluteUrl("/og-share.jpg");
}
