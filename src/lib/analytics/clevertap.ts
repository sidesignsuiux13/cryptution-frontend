import {
  captureUtmParams,
  getAnalyticsSessionId,
  getAnalyticsUserId,
  getDeviceType,
  getReferrer,
  getUtmParams,
} from "./identity";

const SCRIPT_ID = "clevertap-web-sdk";
const CLEVERTAP_SCRIPT_URL = "https://d2r1yp2w7bby2u.cloudfront.net/js/clevertap.min.js";
const READY_FLAG = "__cryptutionCtReady";

let initStarted = false;
let readyResolvers: Array<() => void> = [];

function markReady() {
  if (typeof window === "undefined") return;
  (window as Window & { [READY_FLAG]?: boolean })[READY_FLAG] = true;
  readyResolvers.forEach((resolve) => resolve());
  readyResolvers = [];
}

export function whenCleverTapReady(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if ((window as Window & { [READY_FLAG]?: boolean })[READY_FLAG]) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    readyResolvers.push(resolve);
  });
}

export function isCleverTapEnabled(): boolean {
  if (import.meta.env.VITE_CLEVERTAP_ENABLED === "false") return false;
  return Boolean(getCleverTapAccountId());
}

export function getCleverTapAccountId(): string {
  return import.meta.env.VITE_CLEVERTAP_ACCOUNT_ID ?? "RK8-869-687Z";
}

export function getCleverTapRegion(): string {
  return import.meta.env.VITE_CLEVERTAP_REGION ?? "in1";
}

export function getCleverTapToken(): string {
  return import.meta.env.VITE_CLEVERTAP_TOKEN ?? "c6b-b32";
}

function ensureCleverTapQueue() {
  if (typeof window === "undefined") return;

  if (!window.clevertap) {
    window.clevertap = {
      event: [],
      profile: [],
      account: [],
      onUserLogin: [],
      notifications: [],
      privacy: [],
      region: getCleverTapRegion(),
      spa: true,
    };
  } else {
    window.clevertap.region = window.clevertap.region ?? getCleverTapRegion();
    window.clevertap.spa = true;
    window.clevertap.event = window.clevertap.event ?? [];
    window.clevertap.profile = window.clevertap.profile ?? [];
    window.clevertap.account = window.clevertap.account ?? [];
    window.clevertap.onUserLogin = window.clevertap.onUserLogin ?? [];
    window.clevertap.notifications = window.clevertap.notifications ?? [];
    window.clevertap.privacy = window.clevertap.privacy ?? [];
  }
}

function hasAccountConfigured(): boolean {
  return Boolean(window.clevertap?.account?.length);
}

function sanitizeProperties(properties: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(properties).filter(([, value]) => value !== "" && value !== null && value !== undefined),
  );
}

export function initCleverTap() {
  if (!isCleverTapEnabled() || typeof window === "undefined" || initStarted) {
    if ((window as Window & { [READY_FLAG]?: boolean })[READY_FLAG]) {
      markReady();
    }
    return;
  }

  initStarted = true;
  ensureCleverTapQueue();
  captureUtmParams();

  if (!hasAccountConfigured()) {
    window.clevertap!.account.push(
      { id: getCleverTapAccountId() },
      getCleverTapRegion(),
      "",
      getCleverTapToken(),
    );
    window.clevertap!.privacy.push({ optOut: false });
    window.clevertap!.privacy.push({ useIP: true });
  }

  if (import.meta.env.DEV) {
    console.info("[CleverTap] Account configured", {
      accountId: getCleverTapAccountId(),
      region: getCleverTapRegion(),
      token: getCleverTapToken(),
    });
  }

  const existingScript =
    document.getElementById(SCRIPT_ID) ||
    document.querySelector(`script[src*="clevertap.min.js"]`);

  if (existingScript) {
    if ((window.clevertap as { getCleverTapID?: () => string | null })?.getCleverTapID?.()) {
      markReady();
      if (import.meta.env.DEV) console.info("[CleverTap] SDK already ready");
    } else {
      existingScript.addEventListener("load", () => {
        markReady();
        if (import.meta.env.DEV) console.info("[CleverTap] SDK loaded");
      });
      window.setTimeout(() => {
        markReady();
        if (import.meta.env.DEV) console.info("[CleverTap] SDK ready (fallback)");
      }, 2000);
    }
    return;
  }

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.type = "text/javascript";
  script.async = true;
  script.src = CLEVERTAP_SCRIPT_URL;
  script.onload = () => {
    markReady();
    if (import.meta.env.DEV) console.info("[CleverTap] SDK loaded");
  };
  script.onerror = () => {
    console.error("[CleverTap] Failed to load SDK from", CLEVERTAP_SCRIPT_URL);
  };
  document.head.appendChild(script);
}

export function getBaseEventProperties() {
  const utm = getUtmParams();

  return sanitizeProperties({
    user_id: getAnalyticsUserId(),
    session_id: getAnalyticsSessionId(),
    referrer: getReferrer(),
    device_type: getDeviceType(),
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
  });
}

export async function pushCleverTapEvent(eventName: string, properties: Record<string, unknown> = {}) {
  if (!isCleverTapEnabled() || typeof window === "undefined") return;

  await whenCleverTapReady();
  ensureCleverTapQueue();

  const payload = sanitizeProperties({
    ...getBaseEventProperties(),
    ...properties,
  });

  window.clevertap!.event.push(eventName, payload);

  if (import.meta.env.DEV) {
    console.info("[CleverTap] Event sent", eventName, payload);
  }
}

export async function identifyCleverTapUser(profile: Record<string, string>) {
  if (!isCleverTapEnabled() || typeof window === "undefined") return;

  await whenCleverTapReady();
  ensureCleverTapQueue();

  window.clevertap!.onUserLogin.push({
    Site: sanitizeProperties({
      Identity: profile.email || getAnalyticsUserId(),
      ...profile,
    }) as Record<string, string>,
  });
}

export function trackOncePerSession(key: string, track: () => void) {
  if (typeof window === "undefined") return;

  const storageKey = `cryptution_ct_once_${key}`;
  if (sessionStorage.getItem(storageKey)) {
    if (import.meta.env.DEV) {
      console.info(`[CleverTap] Skipped (already sent this session): ${key}`);
    }
    return;
  }

  sessionStorage.setItem(storageKey, "1");
  track();
}

export function resetSessionEventLocks() {
  if (typeof window === "undefined") return;
  const keysToRemove: string[] = [];
  for (let i = 0; i < sessionStorage.length; i += 1) {
    const key = sessionStorage.key(i);
    if (key?.startsWith("cryptution_ct_once_")) keysToRemove.push(key);
  }
  keysToRemove.forEach((key) => sessionStorage.removeItem(key));
  if (import.meta.env.DEV) {
    console.info("[CleverTap] Cleared session event locks", keysToRemove);
  }
}

/** DEV helper — fire all configured website events from real browser console. */
export async function fireAllWebsiteEventsForTesting() {
  resetSessionEventLocks();

  const events = [
    ["landing_page_viewed", { page_name: "Homepage" }],
    ["program_explored", { section_name: "Hero", cta_name: "Explore Programs", program_name: "All Programs" }],
    ["learning_framework_viewed", { framework_type: "Padho Seekho Badho" }],
    ["certification_path_viewed", { certification_level_viewed: "Certified Virtual Asset Investor (CVAI)" }],
    ["enquiry_started", { source_page: "Homepage", track_interest: "Certified Virtual Asset Investor (CVAI)" }],
  ] as const;

  for (const [name, props] of events) {
    await pushCleverTapEvent(name, { ...props });
    await new Promise((r) => window.setTimeout(r, 400));
  }

  await identifyCleverTapUser({
    Name: "CleverTap Test User",
    Email: "clevertap.test@cryptution.com",
    Phone: "+919876543210",
    City: "Mumbai",
  });

  await pushCleverTapEvent("enquiry_submitted", {
    full_name: "CleverTap Test User",
    email: "clevertap.test@cryptution.com",
    phone: "+919876543210",
    city: "Mumbai",
    learning_track: "Certified Virtual Asset Investor (CVAI)",
    enquiry_type: "Certified Virtual Asset Investor (CVAI) Pathway, Learn About Digital Assets",
  });

  if (import.meta.env.DEV) {
    console.info("[CleverTap] Fired all 6 website events for dashboard testing");
  }
}

if (typeof window !== "undefined") {
  initCleverTap();
  if (import.meta.env.DEV) {
    window.__resetCtEvents = resetSessionEventLocks;
    window.__fireAllCtEvents = fireAllWebsiteEventsForTesting;
  }
}
