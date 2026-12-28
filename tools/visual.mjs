import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import sharp from "sharp";
import { screen, serve } from "./lab.mjs";

const { values } = parseArgs({ options: {
  baseline: { type: "string" }, output: { type: "string", default: "output/visual" }
} });
assert.ok(values.baseline, "Pass --baseline with the path to the compiled reference SPA");
mkdirSync(values.output, { recursive: true });

// Compare settled layout. Freeze the sky at a common animation time and
// render below-fold content so its boxes have their actual dimensions.
const stable = [
  "html { scroll-behavior: auto !important }",
  ".hero-backdrop * { animation-play-state: paused !important }",
  ".hero-reveal, .reveal-on-view { opacity: 1 !important; transform: none !important;",
  "transition: none !important; animation: none !important }",
  "#contact, #skills, .deferred-section, .projects-river__card { content-visibility: visible !important }"
].join("\n");

async function settle() {
  await document.fonts.ready;
  for (const animation of document.getAnimations()) {
    if (animation.effect?.getTiming().iterations === Infinity) {
      animation.pause();
      animation.currentTime = 0;
    }
  }
  await Promise.all([...document.images].map(image => {
    image.loading = "eager";
    return image.decode();
  }));
}

function layout() {
  const clean = text => text.replace(/\s+/g, " ").trim();
  const selectors = [
    "main h1", "main h2", "main h3", "main p", "main .projects-river__media",
    "main .skills-grid__card", "main .hero-social-link", "footer p", "header button[aria-controls]", "header summary"
  ];
  return {
    lang: document.documentElement.lang,
    title: document.title,
    text: clean(document.querySelector("main").innerText),
    links: [...document.querySelectorAll('main a[href^="https:"]')].map(a => a.href),
    positions: [...document.querySelectorAll(selectors.join(","))].filter(el => el.clientHeight > 2)
      .map(el => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return [x, y, width, height].map(Math.round);
      }),
    height: document.documentElement.scrollHeight,
    overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth)
  };
}

async function capture(browser, url, viewport, label, route) {
  const page = await browser.newPage(viewport);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const images = [];
  try {
    await page.goto(url + route + "?lang=" + viewport.locale.slice(0, 2));
    await page.waitForSelector("main > *");
    await page.addStyleTag({ content: stable });
    await page.evaluate(settle);
    const data = await page.evaluate(layout);
    const views = { top: null };
    if (route === "/" && viewport.locale === "cs-CZ") {
      views.project = ".projects-river__card";
      views.contact = "#contact";
    }
    for (const [view, selector] of Object.entries(views)) {
      if (selector) await page.locator(selector).first().evaluate(element =>
        element.scrollIntoView({ block: "center", behavior: "instant" }));
      // Let the sticky header finish its scroll-direction transition.
      await page.waitForTimeout(selector ? 450 : 150);
      const path = join(values.output, label + "-" + view + ".png");
      images.push(await page.screenshot({ path, scale: "css" }));
    }
    assert.deepEqual(errors, []);
    return { data, images };
  } finally { await page.close(); }
}

async function meanDifference(a, b) {
  const [before, after] = await Promise.all([a, b].map(image => sharp(image).removeAlpha().raw().toBuffer()));
  assert.equal(after.length, before.length);
  let sum = 0;
  for (let i = 0; i < before.length; i++) sum += Math.abs(before[i] - after[i]);
  return Number((sum / before.length).toFixed(2));
}

const browser = await chromium.launch({ channel: "chromium" });
const current = await serve("dist");
const legacy = await serve(values.baseline, true);
const report = {};
try {
  for (const width of [390, 820, 1440]) {
    for (const locale of ["cs-CZ", "en-US"]) {
      for (const theme of ["dark", "light"]) {
        for (const route of ["/", "/projects", "/about"]) {
          const key = [width, locale.slice(0, 2), theme, route.slice(1) || "home"].join("-");
          const size = screen(width, locale, theme);
          const a = await capture(browser, legacy.url, size, key + "-original", route);
          const b = await capture(browser, current.url, size, key + "-current", route);
          assert.deepEqual(b.data, a.data, key);
          assert.equal(b.data.overflow, 0);
          report[key] = await Promise.all(a.images.map((image, i) => meanDifference(image, b.images[i])));
        }
      }
    }
    console.log("Verified text, links and layout at", width, "px");
  }
  writeFileSync(join(values.output, "differences.json"), JSON.stringify(report, null, 2) + "\n");
  console.log("Screenshots and mean absolute RGB differences (0–255) in", values.output);
} finally {
  await browser.close();
  legacy.close();
  current.close();
}
