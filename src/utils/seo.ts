import { siteMeta, type SupportedLocale } from "../data/siteMeta";

export function buildLocalizedUrl(path: string, locale: SupportedLocale) {
  const url = new URL(path, siteMeta.baseUrl);
  if (locale !== siteMeta.defaultLocale) url.searchParams.set("lang", locale);
  return url.href;
}
