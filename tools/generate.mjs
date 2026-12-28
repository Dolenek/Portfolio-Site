import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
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
