import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, stat, utimes, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { locales, pageFile, pagePaths, render, sitemap } from "../dist-ssr/render.js";

const template = await readFile("dist/index.html", "utf8");
const pages = new Map();
for (const path of pagePaths) {
  for (const locale of locales) {
    pages.set(pageFile(path, locale), await render(template, path, locale));
  }
}

// A tab opened before a deployment must not mix two versions of the UI.
const version = createHash("sha256").update([...pages.values()].join("")).digest("hex").slice(0, 12);
await mkdir("dist/cs", { recursive: true });
for (const [file, html] of pages) {
  await writeFile("dist/" + file, html.replace('data-version="development"', `data-version="${version}"`));
}
await writeFile("dist/sitemap.xml", sitemap());
console.log(`Rendered ${pages.size} localized documents (${version}).`);

// Compress the final bytes once. Keep the originals for identity requests.
for (const file of await readdir("dist", { recursive: true })) {
  if (!/\.(html|css|js|json|svg|txt|xml)$/.test(file)) continue;
  const path = join("dist", file);
  const { size, mtime } = await stat(path);
  if (size < 1024) continue;
  const encoded = gzipSync(await readFile(path), { level: 9 });
  if (encoded.length >= size) continue;
  await writeFile(path + ".gz", encoded, { flag: "wx" });
  await utimes(path + ".gz", mtime, mtime);
}
