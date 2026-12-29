import assert from "node:assert/strict";
import test from "node:test";

const base = process.env.BASE_URL ?? "http://127.0.0.1:8081";
const get = (path, headers) => fetch(new URL(path, base), { headers, redirect: "manual" });

test("route and locale priority", async () => {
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

async function checkCompression(path) {
  const encoding = { "Accept-Encoding": "br, gzip" };
  const gzip = await get(path, encoding);
  const plain = await get(path, { "Accept-Encoding": "gzip;q=0" });
  assert.equal(gzip.status, 200, path);
  assert.equal(plain.status, 200, path);
  assert.equal(gzip.headers.get("content-encoding"), "gzip", path);
  assert.equal(plain.headers.get("content-encoding"), null, path);
  for (const header of ["content-type", "content-language", "cache-control", "last-modified"]) {
    assert.equal(gzip.headers.get(header), plain.headers.get(header), path + " " + header);
  }
  // Dynamic gzip is chunked. A stored representation has its own size and ETag.
  const length = Number(gzip.headers.get("content-length"));
  const text = await plain.text();
  assert.ok(length > 0 && length < Buffer.byteLength(text), path);
  assert.equal(await gzip.text(), text, path);
  const tag = gzip.headers.get("etag");
  assert.ok(tag && tag !== plain.headers.get("etag"), path);
  const cached = await get(path, { ...encoding, "If-None-Match": tag });
  assert.equal(cached.status, 304, path);
  assert.equal(cached.headers.get("etag"), tag, path);
  for (const response of [gzip, plain, cached]) {
    assert.match(response.headers.get("vary"), /Accept-Encoding/i, path);
  }
}

test("precompressed responses preserve content and revalidate separately", async () => {
  for (const path of ["/", "/about", "/projects"]) {
    for (const lang of ["en", "cs"]) await checkCompression(path + "?lang=" + lang);
  }
  await checkCompression("/sitemap.xml");
  await checkCompression("/skills/react.svg");
  assert.equal((await get("/skills/react.svg.gz")).status, 404);
  assert.equal((await get("/cs/index.html.gz")).status, 404);
});

test("asset lifetimes, missing resources and unknown pages", async () => {
  const content = await (await get("/?lang=cs")).text();
  for (const ext of ["js", "css", "woff2"]) {
    const file = content.match(new RegExp("/assets/[\\w.-]+\\." + ext))[0];
    const asset = await get(file, { "Accept-Encoding": "gzip" });
    assert.match(asset.headers.get("cache-control"), /31536000, immutable/);
    if (ext === "woff2") {
      assert.equal(asset.headers.get("content-encoding"), null);
    } else {
      await checkCompression(file);
      assert.equal((await get(file + ".gz")).status, 404);
    }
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
