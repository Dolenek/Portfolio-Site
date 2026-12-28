import { readFile } from "node:fs/promises";
import { defineConfig, type Connect, type ViteDevServer } from "vite";
import { isPage, language, pageFile } from "./src/routes";

// Keep the same public routes in dev, preview and Nginx.
function pages(dev?: ViteDevServer): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const path = url.pathname.replace(/\/$/, "") || "/";
    if (!isPage(path)) {
      if (req.headers.accept?.includes("text/html") && !path.includes(".")) {
        res.writeHead(302, { Location: "/" }).end();
        return;
      }
      return next();
    }
    const cookie = req.headers.cookie?.match(/(?:^|;\s*)portfolio_lang=(en|cs)(?:;|$)/)?.[1];
    const locale = language(url.searchParams.get("lang")) ?? language(cookie)
      ?? language(req.headers["accept-language"]?.split(/[,;]/)[0]) ?? "en";

    res.setHeader("Content-Language", locale);
    res.setHeader("Vary", "Cookie, Accept-Language");
    res.setHeader("Cache-Control", "private, no-cache");
    if (!dev) {
      req.url = "/" + pageFile(path, locale);
      return next();
    }
    try {
      const template = await dev.transformIndexHtml(path, await readFile("index.html", "utf8"));
      const { render } = await dev.ssrLoadModule("/src/render.tsx");
      const html = await render(template, path, locale);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    } catch (error) {
      next(error);
    }
  };
}

export default defineConfig({
  appType: "mpa",
  esbuild: { jsx: "automatic" },
  plugins: [{
    name: "portfolio-pages",
    configureServer(server) { server.middlewares.use(pages(server)); },
    configurePreviewServer(server) { server.middlewares.use(pages()); }
  }],
  build: {
    modulePreload: false,
    copyPublicDir: !process.argv.includes("--ssr")
  }
});
