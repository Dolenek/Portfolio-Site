import type { SupportedLocale } from "./data/siteMeta";

export const routes = {
  "/": "home",
  "/projects": "projects",
  "/about": "about"
} as const;

export type PagePath = keyof typeof routes;
export const pagePaths = Object.keys(routes) as PagePath[];
export const locales = ["en", "cs"] as const;

export const isPage = (path: string): path is PagePath => Object.hasOwn(routes, path);

export function language(value?: string | null): SupportedLocale | undefined {
  if (/^c[sz](?:-|$)/i.test(value ?? "")) return "cs";
  if (/^en(?:-|$)/i.test(value ?? "")) return "en";
}

export function pageFile(path: PagePath, locale: SupportedLocale) {
  return (locale === "cs" ? "cs/" : "") + (path === "/" ? "index" : path.slice(1)) + ".html";
}

// An explicit language keeps plain links usable even without cookies or JavaScript.
export function pageHref(path: PagePath, locale: SupportedLocale) {
  return path + "?lang=" + locale;
}
