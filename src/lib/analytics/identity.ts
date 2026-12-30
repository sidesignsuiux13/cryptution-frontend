const USER_ID_KEY = "cryptution_ct_user_id";
const SESSION_ID_KEY = "cryptution_ct_session_id";
const UTM_KEY = "cryptution_ct_utm";

export type UtmParams = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export function getAnalyticsUserId(): string {
  if (typeof window === "undefined") return "server";

  const existing = localStorage.getItem(USER_ID_KEY);
  if (existing) return existing;

  const nextId = createId();
  localStorage.setItem(USER_ID_KEY, nextId);
  return nextId;
}

export function getAnalyticsSessionId(): string {
  if (typeof window === "undefined") return "server";

  const existing = sessionStorage.getItem(SESSION_ID_KEY);
  if (existing) return existing;

  const nextId = createId();
  sessionStorage.setItem(SESSION_ID_KEY, nextId);
  return nextId;
}

export function captureUtmParams() {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const utm: UtmParams = {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
  };

  if (utm.utm_source || utm.utm_medium || utm.utm_campaign) {
    sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  }
}

export function getUtmParams(): UtmParams {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_medium: "", utm_campaign: "" };
  }

  const stored = sessionStorage.getItem(UTM_KEY);
  if (!stored) {
    return { utm_source: "", utm_medium: "", utm_campaign: "" };
  }

  try {
    return JSON.parse(stored) as UtmParams;
  } catch {
    return { utm_source: "", utm_medium: "", utm_campaign: "" };
  }
}

export function getReferrer(): string {
  if (typeof document === "undefined") return "";
  return document.referrer || "";
}

export function getDeviceType(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";

  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

export function getCurrentPageName(): string {
  if (typeof window === "undefined") return "";

  const path = window.location.pathname;
  if (path === "/") return "Homepage";
  if (path === "/contact") return "Contact Form";
  if (path === "/learning-tracks") return "Learning Tracks";
  if (path === "/about") return "About";
  if (path === "/community") return "Community";
  if (path === "/ai-learning") return "AI Learning";
  if (path === "/market-intelligence") return "Market Intelligence";
  return path.replace(/^\//, "").replace(/-/g, " ") || "Unknown";
}
