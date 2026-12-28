import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { screen, serve } from "./lab.mjs";

const { values } = parseArgs({ options: {
  baseline: { type: "string" }, runs: { type: "string", default: "7" },
  json: { type: "string" }, profile: { type: "string", default: "both" },
  path: { type: "string", default: "/" }
} });
const runs = Number(values.runs);
assert.ok(Number.isInteger(runs) && runs > 0);
assert.ok(["mobile", "desktop", "both"].includes(values.profile));
assert.ok(["/", "/about", "/projects"].includes(values.path));
assert.equal(process.platform, "linux", "PSS requires Linux /proc/<pid>/smaps_rollup");
const round = value => Number(value.toFixed(2));
const percentile = (numbers, p) => numbers.toSorted((a, b) => a - b)[Math.ceil(numbers.length * p) - 1];

async function memory(browser, tab) {
  const { processInfo } = await browser.send("SystemInfo.getProcessInfo");
  const pss = { total: 0 };
  for (const { id, type } of processInfo) {
    try {
      const file = readFileSync("/proc/" + id + "/smaps_rollup", "utf8");
      const size = Number(file.match(/^Pss:\s+(\d+) kB/m)[1]) / 1024;
      pss[type] = (pss[type] ?? 0) + size;
      pss.total += size;
    } catch (error) {
      if (error.code !== "ENOENT") throw error; // short-lived utility process
    }
  }
  assert.ok(pss.browser && pss.renderer && pss.GPU, "Missing Chromium process");
  const { metrics } = await tab.send("Performance.getMetrics");
  const stats = Object.fromEntries(metrics.map(({ name, value }) => [name, value]));
  return {
    pssMiB: round(pss.total), gpuMiB: round(pss.GPU), rendererMiB: round(pss.renderer),
    heapMiB: round(stats.JSHeapUsedSize / 1048576), nodes: stats.Nodes, documents: stats.Documents,
    scriptMs: Math.round(stats.ScriptDuration * 1000), taskMs: Math.round(stats.TaskDuration * 1000)
  };
}

function observe() {
  window.vitals = { cls: 0, lcp: 0, longMs: 0 };
  for (const type of ["largest-contentful-paint", "longtask", "layout-shift"]) {
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (type === "largest-contentful-paint") window.vitals.lcp = Math.round(entry.startTime);
        if (type === "longtask") window.vitals.longMs += Math.round(entry.duration);
        if (type === "layout-shift" && !entry.hadRecentInput) window.vitals.cls += entry.value;
      }
    }).observe({ type, buffered: true });
  }
}

// Activate the same header control in each implementation. Use the first frame
// after a visible new heading as an approximation of its presentation time.
function navigate(path) {
  const index = { "/": 0, "/projects": 1, "/about": 2 }[path];
  const selector = {
    "/": ".hero-title",
    "/projects": "main > .projects-section-band .projects-river__title",
    "/about": "main h1:not(.hero-title)"
  }[path];
  const button = document.querySelectorAll("header nav:first-of-type :is(a,button)")[index];
  return new Promise((resolve, reject) => {
    const start = performance.now();
    function check() {
      if (performance.now() - start > 5000) return reject(new Error("Missing heading on " + path));
      const heading = document.querySelector(selector);
      if (location.pathname !== path || !heading) return requestAnimationFrame(check);
      for (let node = heading; node; node = node.parentElement) {
        if (Number(getComputedStyle(node).opacity) < 0.02) return requestAnimationFrame(check);
      }
      requestAnimationFrame(() => resolve(Math.round(performance.now() - start)));
    }
    button.click();
    requestAnimationFrame(check);
  });
}

async function sample(url, mobile) {
  const browser = await chromium.launch({ channel: "chromium", ignoreDefaultArgs: ["--disable-back-forward-cache"] });
  try {
    const session = await browser.newBrowserCDPSession();
    const page = await browser.newPage(screen(mobile ? 390 : 1440));
    const tab = await page.context().newCDPSession(page);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => {
      if (!response.url().startsWith(url) || response.status() >= 400) errors.push(response.url());
    });
    let bytes = 0;
    tab.on("Network.loadingFinished", event => { bytes += event.encodedDataLength; });
    await tab.send("Performance.enable");
    await tab.send("Network.enable");
    await tab.send("Emulation.setCPUThrottlingRate", { rate: mobile ? 4 : 1 });
    await tab.send("Network.emulateNetworkConditions", {
      offline: false, latency: mobile ? 100 : 25,
      downloadThroughput: (mobile ? 4 : 30) * 125000, uploadThroughput: (mobile ? 1 : 10) * 125000
    });
    await page.addInitScript(observe);
    const blank = await memory(session, tab);
    const record = async () => {
      const data = await memory(session, tab);
      return { ...data, deltaMiB: round(data.pssMiB - blank.pssMiB), trafficKiB: round(bytes / 1024) };
    };
    await page.goto(url + values.path);
    await page.waitForSelector("main > *");
    await page.evaluate(() => document.fonts.ready);
    await wait(mobile ? 1500 : 1200);
    const vitals = await page.evaluate(() => ({
      ...window.vitals, fcp: Math.round(performance.getEntriesByName("first-contentful-paint")[0].startTime),
      lang: document.documentElement.lang, fonts: [...document.fonts].filter(font => font.status === "loaded").length
    }));
    assert.equal(vitals.lang, "cs");
    assert.ok(vitals.lcp && vitals.fonts >= 2);
    const cold = { ...vitals, ...(await record()) };
    const result = { version: browser.version(), blank, cold, clicks: [] };
    if (values.path === "/") {
      for (let i = 0; i < 4; i++) {
        for (const path of ["/about", "/projects", "/"]) {
          const ms = await page.evaluate(navigate, path);
          result.clicks.push({ path, ms });
          await wait(Math.max(100, 800 - ms));
        }
      }
      await wait(400);
      result.after12 = await record();
      await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
      await wait(800);
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await wait(800);
      result.scrolled = await record();
      // Keep GC separate from user-facing measurements. This last sample
      // helps distinguish unreachable old pages from retained documents.
      await tab.send("HeapProfiler.collectGarbage");
      await wait(400);
      result.collected = await record();
    }
    assert.deepEqual(errors, []);
    return result;
  } finally { await browser.close(); }
}

function report(rows) {
  const output = {};
  for (const stage of ["cold", "after12", "scrolled", "collected"]) {
    if (!rows[0][stage]) continue;
    const items = Object.entries(rows[0][stage]).filter(([, value]) => typeof value === "number");
    output[stage] = Object.fromEntries(items.map(([key]) =>
      [key, percentile(rows.map(row => row[stage][key]), 0.5)]));
  }
  const warm = rows.flatMap(row => row.clicks.slice(3).map(click => click.ms));
  if (warm.length) output.warm = { medianMs: percentile(warm, 0.5), p75Ms: percentile(warm, 0.75) };
  output.maxCls = Math.max(...rows.map(row => row.cold.cls));
  return output;
}

const servers = { current: await serve("dist") };
if (values.baseline) servers.legacy = await serve(values.baseline, true);
const results = {};
try {
  for (const profile of ["desktop", "mobile"]) {
    if (values.profile !== "both" && values.profile !== profile) continue;
    const order = Object.keys(servers);
    for (let i = 0; i < runs; i++) {
      for (const name of order) {
        const key = profile + " " + name;
        const row = await sample(servers[name].url, profile === "mobile");
        (results[key] ??= []).push(row);
        if (values.json) writeFileSync(values.json, JSON.stringify(results, null, 2) + "\n");
        console.log(key, i + 1, "LCP", row.cold.lcp, "ms, PSS delta", row.cold.deltaMiB,
          row.after12?.deltaMiB ?? "", "MiB, warm p75", report([row]).warm?.p75Ms ?? "-");
      }
      order.reverse();
    }
    for (const name of order) console.log(profile, name, "median", JSON.stringify(report(results[profile + " " + name])));
  }
} finally {
  for (const server of Object.values(servers)) server.close();
}
