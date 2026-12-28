import { useTranslation } from "react-i18next";
import { language, pageHref, type PagePath } from "../../routes";

export function LanguageToggle({ path }: { path: PagePath }) {
  const { i18n, t } = useTranslation();
  const current = language(i18n.language)!;
  const next = current === "cs" ? "en" : "cs";
  return (
    <a
      href={pageHref(path, next)}
      hrefLang={next}
      data-language=""
      aria-label={t("nav.languageToggle.switch", { lang: t(`nav.languageToggle.${next}`) })}
      className="group inline-flex h-9 min-w-[2.75rem] items-center justify-center px-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-700 transition hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-slate-100"
    >
      <span className="leading-none transition duration-300 group-hover:scale-110">{t(`nav.languageToggle.${current}`)}</span>
      <span className="sr-only">{t("nav.languageToggle.label")}</span>
    </a>
  );
}
