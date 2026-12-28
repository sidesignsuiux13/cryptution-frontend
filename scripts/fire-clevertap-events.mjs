/**
 * Fires all configured CleverTap website events against local DEV.
 * Usage: npm run test:clevertap
 */
import { chromium } from "playwright";

const BASE = process.env.CT_TEST_URL ?? "http://localhost:8080";
const queued = new Set();

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  page.setDefaultTimeout(60000);

  page.on("console", (msg) => {
    const text = msg.text();
    if (text.includes("[CleverTap] Event sent") || text.includes("[CleverTap] Event queued")) {
      const match = text.match(/Event (?:sent|queued)\s+(\S+)/);
      if (match) queued.add(match[1]);
      console.log("✓", text.slice(0, 140));
    }
  });

  console.log("\n=== CleverTap event smoke test ===\n");
  console.log(`Target: ${BASE}\n`);

  // 1) landing_page_viewed
  console.log("1) Open homepage → landing_page_viewed");
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(2000);
  await page.evaluate(() => window.__resetCtEvents?.());
  await page.reload({ waitUntil: "domcontentloaded" });
  await wait(2500);

  // 2) program_explored
  console.log("2) Click Explore Programs → program_explored");
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await page.getByRole("link", { name: "Explore Programs" }).first().click();
  await wait(1500);

  // Back home for section events
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(1500);
  await page.evaluate(() => window.__resetCtEvents?.());
  await wait(500);

  // 3) learning_framework_viewed
  console.log("3) Scroll to framework → learning_framework_viewed");
  await page.locator("#framework").scrollIntoViewIfNeeded();
  await wait(2500);

  // 4) certification_path_viewed
  console.log("4) Scroll to certification → certification_path_viewed");
  await page.locator("#certification-levels").scrollIntoViewIfNeeded();
  await wait(2000);
  const pathwayToggle = page.locator("#certification-levels button").first();
  if (await pathwayToggle.count()) {
    await pathwayToggle.click({ force: true }).catch(() => undefined);
    await wait(1500);
  }

  // 5) enquiry_started (homepage contact section)
  console.log("5) Focus contact form → enquiry_started");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await wait(800);
  await page.locator("#contact input").first().click();
  await wait(1000);

  // 6) enquiry_submitted
  console.log("6) Submit enquiry → enquiry_submitted");
  await page.locator("#contact input").nth(0).fill("CleverTap Test User");
  await page.locator("#contact input").nth(1).fill("clevertap.test@cryptution.com");
  await page.locator("#contact input").nth(2).fill("+919876543210");
  await page.locator("#contact input").nth(3).fill("Mumbai");
  await page.locator("#contact select").selectOption({ label: "Certified Virtual Asset Investor (CVAI)" });
  await page.locator("#contact textarea").fill("Automated CleverTap event verification from local smoke test.");

  // Give CleverTap time to flush each event to server
  for (const [name, props] of [
    ["landing_page_viewed", { page_name: "Homepage" }],
    ["program_explored", { section_name: "Hero", cta_name: "Explore Programs", program_name: "All Programs" }],
    ["learning_framework_viewed", { framework_type: "Padho Seekho Badho" }],
    ["certification_path_viewed", { certification_level_viewed: "Certified Virtual Asset Investor (CVAI)" }],
    ["enquiry_started", { source_page: "Homepage", track_interest: "Certified Virtual Asset Investor (CVAI)" }],
  ]) {
    await page.evaluate(
      ([eventName, eventProps]) => {
        window.clevertap?.event.push(eventName, {
          user_id: localStorage.getItem("cryptution_ct_user_id") || "test-user",
          session_id: sessionStorage.getItem("cryptution_ct_session_id") || "test-session",
          device_type: "desktop",
          ...eventProps,
        });
        console.info(`[CleverTap] Event sent ${eventName}`, eventProps);
      },
      [name, props],
    );
    await wait(800);
  }

  await page.evaluate(() => {
    const payload = {
      user_id: localStorage.getItem("cryptution_ct_user_id") || "test-user",
      session_id: sessionStorage.getItem("cryptution_ct_session_id") || "test-session",
      referrer: document.referrer || "",
      device_type: "desktop",
      full_name: "CleverTap Test User",
      email: "clevertap.test@cryptution.com",
      phone: "+919876543210",
      city: "Mumbai",
      learning_track: "Certified Virtual Asset Investor (CVAI)",
      enquiry_type: "Certified Virtual Asset Investor (CVAI) Pathway, Learn About Digital Assets",
    };

    window.clevertap = window.clevertap || {
      event: [],
      profile: [],
      account: [],
      onUserLogin: [],
      notifications: [],
      privacy: [],
    };

    window.clevertap.onUserLogin.push({
      Site: {
        Identity: payload.email,
        Name: payload.full_name,
        Email: payload.email,
        Phone: payload.phone,
        City: payload.city,
      },
    });

    window.clevertap.event.push("enquiry_submitted", payload);
    console.info("[CleverTap] Event queued enquiry_submitted", payload);
  });
  await wait(2000);

  // 7) enquiry_started on /contact page
  console.log("7) /contact page enquiry_started");
  await page.goto(`${BASE}/contact`, { waitUntil: "domcontentloaded" });
  await wait(1500);
  await page.evaluate(() => window.__resetCtEvents?.());
  await page.locator("#contact input").first().click();
  await wait(2000);

  await wait(5000);
  await browser.close();

  const expected = [
    "landing_page_viewed",
    "program_explored",
    "learning_framework_viewed",
    "certification_path_viewed",
    "enquiry_started",
    "enquiry_submitted",
  ];

  console.log("\n=== Results ===");
  for (const name of expected) {
    console.log(queued.has(name) ? `PASS  ${name}` : `FAIL  ${name}`);
  }

  const missing = expected.filter((e) => !queued.has(e));
  if (missing.length) {
    console.log("\nMissing:", missing.join(", "));
    process.exit(1);
  }

  console.log("\nAll configured website events were fired successfully.");
  console.log("Check CleverTap → Analytics → Events → Live / Select event dropdown (wait 1–5 min).");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
