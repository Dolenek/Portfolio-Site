import assert from "node:assert/strict";
import test from "node:test";

const base = process.env.BASE_URL ?? "http://127.0.0.1:8081";
const get = (path, headers) => fetch(new URL(path, base), { headers, redirect: "manual" });

test("route, locale priority and revalidation", async () => {
  for (const [path, lang, cookie, browser] of [
    ["/", "en", "", "fr,cs;q=0.8"],
    ["/", "cs", "", "cs-CZ, en;q=0.8"],
    ["/about", "en", "en", "cs"],
    ["/projects/", "cs", "cs", "en"],
    ["/about/?lang=en", "en", "cs", "cs"],
    ["/projects?lang=cz", "cs", "en", "en"],
    ["/about?lang=cs", "cs", "", "en"],
    ["/?lang=invalid", "cs", "cs", "en"],
    ["/projects", "en", "", "en-US"]
  ]) {
    const response = await get(path, { Cookie: "portfolio_lang=" + cookie, "Accept-Language": browser });
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("content-language"), lang, path);
    assert.equal(response.headers.get("cache-control"), "private, no-cache");
    assert.match(response.headers.get("vary"), /Cookie/i);
    assert.match(response.headers.get("vary"), /Accept-Language/i);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + lang + '"'), path);
    const route = path.split("?")[0].replace(/\/$/, "") || "/";
    assert.ok(html.includes('id="root" data-path="' + route + '"'), path);
  }
});

test("asset lifetimes, compression, missing resources and unknown pages", async () => {
  const page = await get("/?lang=cs", { "Accept-Encoding": "gzip" });
  assert.equal(page.headers.get("content-encoding"), "gzip");
  const content = await page.text();
  for (const ext of ["js", "css", "woff2"]) {
    const file = content.match(new RegExp("/assets/[\\w.-]+\\." + ext))[0];
    const asset = await get(file, { "Accept-Encoding": "gzip" });
    assert.match(asset.headers.get("cache-control"), /31536000, immutable/);
    if (ext !== "woff2") assert.equal(asset.headers.get("content-encoding"), "gzip");
    await asset.arrayBuffer();
  }
  const media = content.match(/\/assets\/generated\/projects\/[\w-]+\.avif\?v=[a-f0-9]+/)[0];
  assert.match((await get(media)).headers.get("cache-control"), /immutable/);
  assert.doesNotMatch((await get(media.split("?")[0])).headers.get("cache-control"), /immutable/);
  assert.equal((await get("/assets/missing.js")).status, 404);
  assert.equal((await get("/skills/missing.svg")).status, 404);
  assert.equal((await get("/.git/HEAD")).status, 403);
  assert.equal((await get("/sitemap.xml")).headers.get("cache-control"), "no-cache");
  assert.ok((await (await get("/healthz")).json()).ok);
  const unknown = await get("/does-not-exist");
  assert.equal(unknown.status, 302);
  assert.equal(unknown.headers.get("location"), "/");
});
