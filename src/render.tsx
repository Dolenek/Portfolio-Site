import { renderToStaticMarkup } from "react-dom/server";
import { I18nextProvider } from "react-i18next";

import { Seo } from "./components/common/Seo";
import { AppLayout } from "./components/layout/AppLayout";
import type { SupportedLocale } from "./data/siteMeta";
import { makeI18n } from "./i18n";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { type PagePath, locales, pagePaths } from "./routes";
import { buildLocalizedUrl } from "./utils/seo";

export { locales, pageFile, pagePaths } from "./routes";

const pages = { "/": HomePage, "/about": AboutPage, "/projects": ProjectsPage };

export async function render(template: string, path: PagePath, locale: SupportedLocale) {
  const instance = await makeI18n(locale);
  const Page = pages[path];
  const markup = (children: React.ReactNode) =>
    renderToStaticMarkup(<I18nextProvider i18n={instance}>{children}</I18nextProvider>);

  return template
    .replace('lang="en"', `lang="${locale}" data-locale="${locale}"`)
    .replace("<!--metadata-->", () => markup(<Seo path={path} locale={locale} />))
    .replace("<!--content-->", () => markup(<AppLayout path={path}><Page /></AppLayout>));
}

export function sitemap() {
  const entries = pagePaths.flatMap(path => {
    const alternatives = [...locales, "x-default" as const].map(lang =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${buildLocalizedUrl(path, lang === "cs" ? "cs" : "en")}" />`
    );
    return locales.map(locale => [
      "  <url>",
      `    <loc>${buildLocalizedUrl(path, locale)}</loc>`,
      ...alternatives,
      "  </url>"
    ].join("\n"));
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>\n"
  ].join("\n");
}
