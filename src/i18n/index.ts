import { createInstance } from "i18next";

import type { SupportedLocale } from "../data/siteMeta";
import cs from "./locales/cs/common.json";
import en from "./locales/en/common.json";

export const translations = { cs, en };

export async function makeI18n(locale: SupportedLocale) {
  const instance = createInstance();
  await instance.init({
    lng: locale,
    resources: { [locale]: { translation: translations[locale] } },
    fallbackLng: false,
    interpolation: { escapeValue: false }
  });
  return instance;
}
