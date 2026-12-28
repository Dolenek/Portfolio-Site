import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";

export function ThemeToggle() {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      data-theme=""
      className="group relative flex h-9 w-9 items-center justify-center text-slate-700 transition hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-slate-100"
    >
      <Sun aria-hidden="true" className="h-4 w-4 shrink-0 transition duration-300 group-hover:scale-110 dark:hidden" />
      <Moon aria-hidden="true" className="hidden h-4 w-4 shrink-0 transition duration-300 group-hover:scale-110 dark:block" />
      <span className="sr-only dark:hidden">{t("nav.themeToggle.dark")}</span>
      <span className="sr-only hidden dark:block">{t("nav.themeToggle.light")}</span>
    </button>
  );
}
