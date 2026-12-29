import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { gunzipSync, gzipSync } from "node:zlib";

const read = path => readFileSync("dist/" + path, "utf8");
const size = text => gzipSync(text).length;
const languages = ["en", "cs"];
const texts = languages.map(code => JSON.parse(readFileSync("src/i18n/locales/" + code + "/common.json")));
const base = "https://www.jakubdolenek.xyz";
const pages = ["home", "about", "projects"];
const sitemap = read("sitemap.xml");

function shape(obj) {
  if (Array.isArray(obj)) return obj.map(shape);
  if (typeof obj !== "object") return typeof obj;
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, shape(v)]));
}

test("Czech and English use the same content structure and organizations", () => {
  assert.deepEqual(shape(texts[0]), shape(texts[1]));
  const organizations = texts.map(t => t.about.timeline.map(item => [item.id, item.link?.href]));
  assert.deepEqual(...organizations);
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, 6);
});

for (const [i, locale] of languages.entries()) {
  const copy = texts[i];
  for (const page of pages) {
    const file = (i ? "cs/" : "") + (page === "home" ? "index" : page) + ".html";
    const html = read(file);
    const url = base + (page === "home" ? "/" : "/" + page) + (i ? "?lang=cs" : "");
    test(file + " contains full content and localized metadata", () => {
      assert.ok(html.includes('<html lang="' + locale + '"'));
      assert.ok(html.includes("<title data-seo=\"\">" + copy.seo[page].title + "</title>"));
      assert.ok(html.includes(copy.seo[page].description));
      assert.ok(html.includes('rel="canonical" href="' + url + '"'));
      assert.ok(html.includes('property="og:url" content="' + url + '"'));
      assert.ok(html.includes('name="twitter:title" content="' + copy.seo[page].title + '"'));
      assert.equal(html.match(/rel="alternate"/g)?.length, 3);
      assert.ok(sitemap.includes("<loc>" + url + "</loc>"));
      const json = JSON.parse(html.match(/id="seo-jsonld">(.+?)<\/script>/)[1]);
      const info = json.find(item => item["@type"] === "WebPage");
      assert.equal(info.url, url);
      assert.equal(info.inLanguage, locale);
      assert.equal(html.match(/<h1 /g)?.length, 1);
      assert.doesNotMatch(html, /\{\{|\bundefined\b|<highlight>|<projectsLink>|https:\/\/fonts\.(gstatic|googleapis)\./);
      assert.equal(html.match(/<article class="projects-river__card/g)?.length ?? 0,
        { home: 6, projects: 10, about: 0 }[page]);
      if (page === "about") {
        for (const item of copy.about.timeline) {
          assert.ok(html.includes(item.title));
          if (item.link) assert.ok(html.includes(item.link.href));
        }
      } else {
        assert.equal(html.match(/fetchPriority="high"/gi)?.length ?? 0, page === "projects" ? 1 : 0);
        assert.ok(html.includes('sizes="auto, '));
        if (page === "projects") {
          for (const {title} of Object.values(copy.projects.items)) assert.ok(html.includes(title), title);
        }
      }
      for (const [asset] of html.matchAll(/\/(?:assets|skills)\/[\w./-]+\.(?:avif|jpeg|webp|svg|js|css|woff2|png|jpg)\b/g)) {
        assert.ok(existsSync("dist" + asset), asset);
      }
    });
  }
}

test("precompressed responses are smaller, current and lossless", () => {
  const files = readdirSync("dist", { recursive: true });
  const compressed = files.filter(file => file.endsWith(".gz"));
  const expected = files.filter(file => {
    if (!/\.(html|css|js|json|svg|txt|xml)$/.test(file)) return false;
    const raw = readFileSync(join("dist", file));
    return raw.length >= 1024 && gzipSync(raw, { level: 9 }).length < raw.length;
  });
  assert.deepEqual(compressed.sort(), expected.map(file => file + ".gz").sort());
  const seconds = name => Math.floor(statSync(name).mtimeMs / 1000);
  for (const file of expected) {
    const path = join("dist", file);
    const raw = readFileSync(path);
    const encoded = readFileSync(path + ".gz");
    assert.ok(encoded.length < raw.length, file);
    assert.deepEqual(gunzipSync(encoded), raw, file);
    assert.equal(seconds(path + ".gz"), seconds(path), file);
  }
});

test("first-party JS and CSS stay within gzip budgets", () => {
  const assets = readdirSync("dist/assets");
  const total = ext => assets.filter(file => file.endsWith(ext)).reduce((acc, file) => {
    const path = "dist/assets/" + file;
    return acc + statSync(existsSync(path + ".gz") ? path + ".gz" : path).size;
  }, 0);
  const inline = [...read("index.html").matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .reduce((acc, match) => acc + size(match[1]), 0);
  const js = total(".js") + inline;
  const css = total(".css");
  console.log({ js, css });
  assert.ok(js > inline && js <= 5 * 1024);
  assert.ok(css > 0 && css <= 10 * 1024);
  assert.equal(assets.filter(file => file.endsWith(".woff2")).length, 2);
});
