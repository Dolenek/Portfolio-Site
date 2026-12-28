import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const types = {
  html: "text/html; charset=utf-8", js: "application/javascript", css: "text/css",
  svg: "image/svg+xml", woff2: "font/woff2", avif: "image/avif", webp: "image/webp",
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg"
};

// Use the same two JetBrains Mono files for both builds. Keep the extra CSS
// request in the original app, without subjecting either run to the public CDN.
function fontSheet() {
  const fonts = readdirSync("dist/assets").filter(name => name.endsWith(".woff2"));
  return readFileSync("src/index.css", "utf8").match(/@font-face\s*{[^}]+}/g).join("\n")
    .replace(/\.\/fonts\/([\w-]+)\.woff2/g, (_, name) =>
      "/assets/" + fonts.find(file => file.replace(/-[\w-]{8}\.woff2$/, "") === name));
}

export async function serve(root, legacy = false) {
  const files = new Map();
  function add(url, raw, ext) {
    const compressed = ["html", "css", "js", "svg"].includes(ext);
    const bytes = compressed ? gzipSync(raw) : raw;
    files.set(url, {
      bytes,
      headers: {
        "Content-Type": types[ext],
        "Content-Length": bytes.length,
        "Cache-Control": ext === "html" ? "private, no-cache" : "public, max-age=31536000, immutable",
        ...(compressed && { "Content-Encoding": "gzip" })
      }
    });
  }
  for (const dir of ["assets", "skills"]) {
    for (const item of readdirSync(join(root, dir), { recursive: true, withFileTypes: true })) {
      const ext = item.name.split(".").at(-1);
      if (!item.isFile() || !Object.hasOwn(types, ext)) continue;
      const path = join(item.parentPath, item.name);
      const key = "/" + relative(root, path).replaceAll("\\", "/");
      add(key, readFileSync(path), ext);
    }
  }
  if (legacy) {
    const old = readFileSync(join(root, "index.html"), "utf8")
      .replace(/<link rel="preconnect"[^>]+>/g, "")
      .replace(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/, "/font.css");
    add("/index.html", old, "html");
    add("/font.css", fontSheet(), "css");
    for (const font of readdirSync("dist/assets").filter(name => name.endsWith(".woff2"))) {
      add("/assets/" + font, readFileSync("dist/assets/" + font), "woff2");
    }
  } else {
    for (const prefix of ["", "cs/"]) {
      for (const name of ["index.html", "projects.html", "about.html"]) {
        add("/" + prefix + name, readFileSync(join(root, prefix + name)), "html");
      }
    }
  }
  const server = createServer((req, res) => {
    const { pathname, searchParams } = new URL(req.url, "http://localhost");
    const cs = (searchParams.get("lang") ?? req.headers["accept-language"])?.startsWith("cs");
    let key = pathname;
    if (["/", "/about", "/projects"].includes(key)) {
      key = legacy ? "/index.html" : (cs ? "/cs" : "") + (key === "/" ? "/index" : key) + ".html";
    }
    const asset = files.get(key);
    if (!asset) return res.writeHead(404).end();
    res.writeHead(200, asset.headers).end(asset.bytes);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  return { url: "http://127.0.0.1:" + server.address().port, close: () => server.close() };
}

export function screen(width, locale = "cs-CZ", colorScheme = "dark") {
  const mobile = width === 390;
  const os = mobile ? "Linux; Android 14; Mobile" : "X11; Linux x86_64";
  return {
    viewport: { width, height: mobile ? 844 : 900 },
    isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 3 : 1,
    colorScheme, locale,
    userAgent: "Mozilla/5.0 (" + os + ") AppleWebKit/537.36 (KHTML, like Gecko) Chrome/160.0.0.0 " +
      (mobile ? "Mobile " : "") + "Safari/537.36"
  };
}
