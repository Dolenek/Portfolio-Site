import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";
import { chromium, firefox, webkit } from "playwright";
import { preview } from "vite";

const server = process.env.BASE_URL ? null : await preview({ preview: { host: "127.0.0.1", port: 0 } });
const baseURL = process.env.BASE_URL ?? server.resolvedUrls.local[0];
const errors = [];

function emailInView() {
  const box = document.querySelector("[data-address]").getBoundingClientRect();
  return box.height > 0 && box.top >= 0 && box.bottom <= innerHeight;
}

async function at(page, route, locale) {
  await page.waitForFunction(([path, lang]) =>
    location.pathname === path && document.documentElement.lang === lang &&
    document.querySelector("#root")?.dataset.path === path, [route, locale]);
  const { title, canonical, headline, json, count, language, prompt } = await page.evaluate(() => ({
    title: document.title,
    canonical: document.querySelector('link[rel="canonical"]').href,
    headline: document.querySelector("main h1")?.textContent,
    json: JSON.parse(document.querySelector("#seo-jsonld").textContent),
    count: document.querySelectorAll('title[data-seo], link[rel="canonical"], #seo-jsonld').length,
    language: document.querySelector("[data-language]").textContent,
    prompt: document.querySelector(".site-header a").textContent
  }));
  assert.ok(headline);
  assert.equal(count, 3);
  assert.equal(canonical, "https://www.jakubdolenek.xyz" + route + (locale === "cs" ? "?lang=cs" : ""));
  assert.equal(title, json.find(item => item["@type"] === "WebPage").name);
  assert.ok(language.startsWith(locale === "cs" ? "CZ" : "EN"));
  assert.equal(prompt, "kuba@Portfolio:" + ({ "/": "~", "/projects": "/Projects", "/about": "/About" })[route]);
}

async function exercise(browser, width) {
  const page = await browser.newPage({
    baseURL, locale: "cs-CZ", colorScheme: "dark",
    viewport: { width, height: width < 768 ? 844 : 900 }
  });
  page.setDefaultTimeout(15000);
  page.on("pageerror", err => errors.push(err.message));
  page.on("response", response => {
    if (response.status() >= 400) errors.push(response.status() + " " + response.url());
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {value: {writeText: async value => { window.copied = value; }}});
  });
  // Cloudflare rewrites the contact in HTML. Its decoder only runs on a full page load.
  let protectedContact = false;
  await page.route(url => url.pathname === "/" && url.searchParams.get("lang") === "en", async route => {
    if (route.request().resourceType() !== "fetch") return route.continue();
    const response = await route.fetch();
    const body = (await response.text())
      .replace('href="mailto:jakub.dolenek@seznam.cz"', 'href="/cdn-cgi/l/email-protection#test"')
      .replace(/(data-address=""[^>]*>)[^<]+/, "$1<span>[email protected]</span>");
    protectedContact = body.includes("/cdn-cgi/l/email-protection#test") && body.includes("[email protected]");
    await route.fulfill({ response, body });
  });
  async function nav(id) {
    if (width < 768) await page.locator("summary").click();
    await page.locator('header nav:visible [data-nav="' + id + '"]').click();
    assert.equal(await page.locator("details[open]").count(), 0);
  }
  await page.goto("/");
  await at(page, "/", "cs");
  assert.equal(await page.locator("html.dark").count(), 1);
  assert.equal(await page.locator(".projects-river__card").count(), 6);
  assert.equal(await page.locator("footer p").innerText(), "© " + new Date().getFullYear() + " Jakub Dolének.");
  assert.equal(await page.locator(".skills-grid__card").count(), 8);
  assert.equal(await page.locator(".hero-clouds:visible").count(), 0);
  await page.locator("[data-theme]").click();
  assert.equal(await page.locator("html.dark").count(), 0);
  await page.reload();
  assert.equal(await page.locator("html.dark").count(), 0);
  await page.evaluate(() => { window.isInitialDocument = true; });
  if (width < 768) {
    await page.locator("summary").focus();
    await page.keyboard.press("Enter");
    await page.locator("#mobile-nav").waitFor();
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("details[open]").count(), 0);
  }
  await nav("projects");
  await at(page, "/projects", "cs");
  assert.equal(await page.locator(".projects-river__card").count(), 10);
  assert.equal(await page.locator('.projects-river img[loading="eager"]').count(), 1);
  await nav("about");
  await at(page, "/about", "cs");
  assert.equal(await page.locator("[data-timeline] h3").count(), 3);
  await page.locator("main p a[data-page]").click();
  await at(page, "/projects", "cs");
  await page.goBack();
  await at(page, "/about", "cs");
  await page.goForward();
  await at(page, "/projects", "cs");
  await page.locator("[data-language]").click();
  await at(page, "/projects", "en");
  await nav("contact");
  await at(page, "/", "en");
  assert.ok(protectedContact, "Expected the rewritten contact in the fetched home page");
  assert.equal(await page.locator("[data-copy]").getAttribute("href"), "mailto:jakub.dolenek@seznam.cz");
  assert.equal(await page.locator("[data-address]").textContent(), "jakub.dolenek@seznam.cz");
  await page.waitForFunction(emailInView);
  assert.equal(await page.evaluate(() => location.hash), "#contact");
  await page.waitForFunction(() => document.querySelector(".hero-backdrop").hasAttribute("data-paused"));
  await page.locator("[data-copy]").click();
  await page.waitForFunction(() => window.copied && document.querySelector('[aria-live="polite"]').textContent);
  assert.equal(await page.evaluate(() => window.copied), "jakub.dolenek@seznam.cz");
  await page.locator("#contact a[data-page]").click();
  await at(page, "/about", "en");
  await page.waitForFunction(() => scrollY === 0 && !document.querySelector("[data-timeline][data-reveal]"));
  assert.ok(await page.evaluate(() => window.isInitialDocument), "Internal navigation must not reload the document");
  await page.goBack();
  await at(page, "/", "en");
  await page.waitForFunction(() => scrollY > 1000);
  await page.reload();
  await at(page, "/", "en");
  await page.goto("/about?lang=cz&ref=test");
  await at(page, "/about", "cs");
  await page.locator("[data-language]").click();
  await at(page, "/about", "en");
  assert.equal(new URL(page.url()).searchParams.get("ref"), "test");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?lang=cs#contact");
  await page.waitForFunction(emailInView);
  assert.equal(await page.evaluate(() => document.querySelector(".hero-backdrop").getAnimations({subtree:true})
    .filter(a => a.playState === "running").length), 0);
  await page.close();
}

async function constraints(browser) {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await page.goto("/?lang=cs");
  assert.match(await page.locator("h1").innerText(), /Ahoj/);
  await page.locator("summary").click();
  await page.locator('#mobile-nav [data-nav="about"]').click();
  await page.locator("[data-timeline]").waitFor();
  assert.equal(await page.locator("h1").innerText(), "O mně");
  assert.equal(await page.locator("[data-timeline]").evaluate(el => getComputedStyle(el).opacity), "1");
  await page.locator("[data-language]").click();
  await page.waitForURL(/lang=en/);
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/?lang=cs#contact");
  // WebKit can scroll after load. Poll from Node because page timers can be disabled.
  const deadline = Date.now() + 5000;
  while (!await page.evaluate(emailInView)) {
    assert.ok(Date.now() < deadline, "Direct #contact must reveal the email without JavaScript");
    await wait(50);
  }
  await page.close();

  const limited = await browser.newPage({ baseURL, locale: "en-US" });
  limited.on("pageerror", err => errors.push(err.message));
  await limited.addInitScript(() => {
    Object.defineProperty(window, "localStorage", { get() { throw new Error("disabled"); } });
    Object.defineProperty(document, "cookie", { get() { return ""; }, set() {} });
  });
  await limited.goto("/?lang=cs");
  await limited.locator("[data-theme]").click();
  await limited.locator("[data-language]").click();
  await at(limited, "/", "en");
  assert.equal(new URL(limited.url()).searchParams.get("lang"), "en");
  await limited.close();
}

async function narrowScreen(browser) {
  const page = await browser.newPage({ baseURL, locale: "cs-CZ", viewport: { width: 320, height: 680 } });
  for (const route of ["/projects", "/about", "/"]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth &&
      document.querySelector("summary").getBoundingClientRect().right <= innerWidth
    ), "Mobile header overflow on " + route);
  }
  await page.locator("summary").click();
  await page.locator('#mobile-nav [data-nav="contact"]').click();
  await page.waitForFunction(emailInView, undefined, { timeout: 5000 });
  assert.ok(await page.evaluate(() => {
    const email = document.querySelector("[data-address]");
    const right = document.querySelector("[data-copy]").getBoundingClientRect().right;
    return email.getBoundingClientRect().left + email.scrollWidth <= right && right <= innerWidth;
  }), "The full email address must fit on a narrow phone");
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/about?lang=cs");
  await page.goto("/?lang=cs#contact");
  await page.waitForFunction(emailInView, undefined, { timeout: 5000 });
  await page.locator('[data-nav="contact"][aria-current]:visible').waitFor();
  await page.locator("[data-language]").click();
  await at(page, "/", "en");
  assert.equal(new URL(page.url()).hash, "#contact");
  await page.waitForFunction(emailInView, undefined, { timeout: 5000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('[data-nav="home"][aria-current]:visible').waitFor();
  await page.locator("[data-language]").click();
  await at(page, "/", "cs");
  assert.equal(await page.evaluate(() => scrollY), 0);
  await page.close();
}

async function navigationFailures(browser) {
  const page = await browser.newPage({ baseURL, locale: "en-US" });
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(10000);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "connection", { value: { saveData: true } });
    localStorage.setItem("portfolio-site-language", "cs");
    window.requestIdleCallback = fn => setTimeout(fn, 0);
  });

  // Old installations stored only localStorage. Migrate once without a page reload.
  const loads = [];
  page.on("request", request => {
    if (request.resourceType() === "fetch") loads.push(new URL(request.url()).pathname);
  });
  await page.goto("/");
  await at(page, "/", "cs");
  assert.match(await page.evaluate(() => document.cookie), /portfolio_lang=cs/);
  await page.reload();
  await at(page, "/", "cs");
  await page.evaluate(() => new Promise(resolve => requestIdleCallback(resolve)));
  assert.deepEqual(loads, ["/"], "Save-Data must suppress speculative requests");

  // A slow response must not win a race against a more recent click.
  const { promise: resume, resolve } = Promise.withResolvers();
  await page.route("**/about?*", async route => {
    await resume;
    await route.continue();
  });
  const first = page.waitForRequest(req => new URL(req.url()).pathname === "/about");
  await page.locator('header nav:visible [data-nav="about"]').click();
  await first;
  await page.locator('header nav:visible [data-nav="projects"]').click();
  await at(page, "/projects", "cs");
  const done = page.waitForResponse(resp => new URL(resp.url()).pathname === "/about");
  resolve();
  await (await done).finished();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert.equal(new URL(page.url()).pathname, "/projects");
  await page.unroute("**/about?*");

  // A response from a different release triggers a normal document navigation.
  await page.goto("/projects?lang=cs");
  await page.evaluate(() => { window.fromOldRelease = true; });
  await page.route("**/about?*", async route => {
    if (route.request().resourceType() !== "fetch") return route.continue();
    const response = await route.fetch();
    const body = (await response.text()).replace(/data-version="[^"]+"/, 'data-version="another-release"');
    await route.fulfill({ response, body });
  });
  await page.locator('header nav:visible [data-nav="about"]').click();
  await at(page, "/about", "cs");
  assert.equal(await page.evaluate(() => window.fromOldRelease), undefined);
  await page.close();
}

try {
  assert.ok(!process.env.BROWSER || ["chromium", "firefox", "webkit"].includes(process.env.BROWSER));
  for (const engine of [chromium, firefox, webkit]) {
    if (process.env.BROWSER && engine.name() !== process.env.BROWSER) continue;
    const browser = await engine.launch();
    try {
      for (const width of [1440, 390]) {
        await exercise(browser, width);
        console.log(engine.name(), width, "OK");
      }
      await narrowScreen(browser);
      await constraints(browser);
      await navigationFailures(browser);
      console.log(engine.name(), "storage, no-JS, races and deploy fallback OK");
    } finally { await browser.close(); }
  }
  assert.deepEqual(errors, []);
} finally {
  await server?.close();
}
