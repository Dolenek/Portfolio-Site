import type { SupportedLocale } from "../data/siteMeta";
import { isPage, language, pageHref, pagePaths, type PagePath } from "../routes";
import { bindPage, closeMenu, reducedMotion, stored, store } from "./ui";

type LocationState = { path: PagePath; locale: SupportedLocale; y: number };
type Connection = { saveData?: boolean; effectiveType?: string };

const html = document.documentElement;
const version = html.dataset.version;
const cache = new Map<PagePath, Promise<string>>();
let locale = language(html.lang)!;
let path = document.getElementById("root")!.dataset.path as PagePath;
let cacheLocale = locale;
let requests = new AbortController();
let visit = 0;
let release: (() => void) | undefined;
let saveTimer: number;
let preference = cookie();

function remember(lang: SupportedLocale) {
  if (preference === lang) return;
  store("language", lang);
  try {
    document.cookie = `portfolio_lang=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
    preference = cookie();
  } catch { /* All internal links have an explicit language as a fallback. */ }
}

function cookie() {
  try { return language(document.cookie.match(/(?:^|;\s*)portfolio_lang=(en|cs)(?:;|$)/)?.[1]); }
  catch { return undefined; }
}

function readPage(route: PagePath, lang: SupportedLocale, preload = false) {
  if (cacheLocale !== lang) {
    requests.abort();
    requests = new AbortController();
    cache.clear();
    cacheLocale = lang;
  }
  let pending = cache.get(route);
  if (!pending) {
    pending = fetch(pageHref(route, lang), {
      signal: requests.signal,
      priority: preload ? "low" : "high"
    }).then(response => {
      if (!response.ok || response.redirected) throw new Error("Page not available");
      return response.text();
    });
    cache.set(route, pending);
    pending.catch(() => {
      if (cache.get(route) === pending) cache.delete(route);
    });
  }
  return pending;
}

function canPreload() {
  const net = (navigator as Navigator & { connection?: Connection }).connection;
  return !net?.saveData && !/2g|3g/.test(net?.effectiveType ?? "") && !document.hidden && cacheLocale === locale;
}

function prefetch() {
  if (!canPreload()) return;
  for (const route of pagePaths) {
    if (route !== path) void readPage(route, locale, true);
  }
}

function onIntent(event: Event) {
  if (cache.size === pagePaths.length || !canPreload()) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-page]");
  if (link && isPage(link.pathname)) void readPage(link.pathname, locale, true);
}

function schedulePrefetch() {
  if ("requestIdleCallback" in window) requestIdleCallback(prefetch, { timeout: 2000 });
  else setTimeout(prefetch, 500);
}

function save() {
  clearTimeout(saveTimer);
  const previous = history.state as LocationState | null;
  if (previous?.path !== path || previous.locale !== locale || previous.y !== scrollY) {
    history.replaceState({ path, locale, y: scrollY }, "");
  }
}

function forOneFrame(root: HTMLElement, attribute: string) {
  root.setAttribute(attribute, "");
  requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute(attribute)));
}

function position(hash: string, y?: number, smooth = false) {
  const target = hash && document.getElementById(hash.slice(1));
  const behavior = smooth && !reducedMotion.matches ? "smooth" : "instant";
  if (y === undefined && target) {
    // Measure the actual card heights before the browser chooses the end
    // point of a smooth scroll. The estimates can be several lines short.
    if (behavior === "smooth") forOneFrame(document.getElementById("root")!, "data-scrolling-to-anchor");
    target.scrollIntoView({ behavior });
  } else window.scrollTo({ top: y ?? 0, behavior });
}

function install(source: string, route: PagePath, lang: SupportedLocale, atTop: boolean) {
  const page = new DOMParser().parseFromString(source, "text/html");
  const next = page.getElementById("root");
  if (page.documentElement.dataset.version !== version || page.documentElement.lang !== lang ||
      next?.dataset.path !== route || !page.querySelector("title[data-seo]")) {
    throw new Error("Different build or page");
  }
  // Let the first screen paint before laying out offscreen cards. Set the
  // attribute before insertion and let CSS check the viewport without
  // forcing a synchronous layout. Fragment and history targets stay intact.
  if (atTop && route !== "/about") forOneFrame(next, "data-arriving");
  release?.();
  document.getElementById("root")!.replaceWith(next);
  document.head.querySelectorAll("[data-seo]").forEach(el => el.remove());
  document.head.append(...page.head.querySelectorAll("[data-seo]"));
  if (locale !== lang) html.lang = html.dataset.locale = locale = lang;
  path = route;
}

async function go(url: URL, route: PagePath, lang: SupportedLocale, mode: "push" | "replace" | "pop", y?: number) {
  const id = ++visit;
  const changed = path !== route || locale !== lang;
  clearTimeout(saveTimer);
  try {
    if (changed) {
      const source = await readPage(route, lang);
      if (id !== visit) return;
      install(source, route, lang, !url.hash && !y);
    }
    remember(lang);
    if (lang === "en" && preference === lang) url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    const state = { path, locale, y: y ?? 0 };
    if (mode === "push" && (changed || url.hash !== location.hash)) history.pushState(state, "", url);
    else history.replaceState(state, "", url);
    closeMenu();
    if (changed) {
      release = bindPage();
      const focus = mode === "replace" ? "[data-language]" : "#main-content";
      document.querySelector<HTMLElement>(focus)?.focus({ preventScroll: true });
    }
    position(url.hash, y, !changed && mode === "push");
    if (changed && cache.size < pagePaths.length) schedulePrefetch();
  } catch {
    // Do not reload forever if an old origin still serves the same
    // document for every language or a migration request failed.
    if (id !== visit) return;
    if (mode === "pop") location.reload();
    else if (mode !== "replace" || url.href !== location.href) location.assign(url.href);
  }
}

export function startNavigation() {
  const url = new URL(location.href);
  const preferred = language(url.searchParams.get("lang")) ?? preference ?? language(stored("language")) ?? locale;
  history.scrollRestoration = "manual";
  // Only strings are cached. Detached documents and the old observers are never retained.
  cache.set(path, Promise.resolve(html.outerHTML));
  const previous = history.state as LocationState | null;
  const restore = previous?.path === path && previous.locale === locale ? previous.y : undefined;
  release = bindPage();
  if (preferred !== locale) {
    url.searchParams.set("lang", preferred);
    void go(url, path, preferred, "replace");
  } else {
    remember(locale);
    if (url.hash || restore) position(url.hash, restore);
    save();
  }

  if (document.readyState === "complete") schedulePrefetch();
  else window.addEventListener("load", schedulePrefetch, { once: true });
  document.addEventListener("pointerover", onIntent);
  document.addEventListener("focusin", onIntent);
  window.addEventListener("scroll", () => {
    clearTimeout(saveTimer);
    saveTimer = window.setTimeout(save, 120);
  }, { passive: true });
  window.addEventListener("popstate", event => {
    const state: LocationState | null = event.state;
    const url = new URL(location.href);
    const route = state?.path ?? url.pathname;
    if (isPage(route)) void go(url, route, state?.locale ?? language(url.searchParams.get("lang")) ?? locale, "pop", state?.y);
  });

  document.addEventListener("click", event => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-page], a[data-language]");
    if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin ||
        event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const to = new URL(link.href);
    if (!isPage(to.pathname)) return;
    const lang = language(to.searchParams.get("lang")) ?? locale;
    event.preventDefault();
    save();
    if (link.hasAttribute("data-language")) {
      const current = new URL(location.href);
      current.searchParams.set("lang", lang);
      // Cards above Contact can wrap differently in the other language.
      // Respect the current scroll position if the visitor left the anchor.
      const atContact = current.hash === "#contact" && document.querySelector('[data-nav="contact"][aria-current]');
      void go(current, path, lang, "replace", atContact ? undefined : scrollY);
    } else {
      void go(to, to.pathname, lang, "push");
    }
  });
}
