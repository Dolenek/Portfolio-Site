import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import type { PagePath } from "../../routes";
import { LanguageToggle } from "../common/LanguageToggle";
import { PageLink } from "../common/PageLink";
import { ThemeToggle } from "../common/ThemeToggle";

const items = [
  { id: "home", to: "/" },
  { id: "projects", to: "/projects" },
  { id: "about", to: "/about" },
  { id: "contact", to: "/" }
] as const;

const prompts = { "/": "~", "/projects": "/Projects", "/about": "/About" };

export function SiteHeader({ path }: { path: PagePath }) {
  const { t } = useTranslation();
  const links = items.map(({ id, to }) => (
    <PageLink
      key={id}
      to={to}
      hash={id === "contact" ? "#contact" : ""}
      data-nav={id}
      aria-current={path === to && id !== "contact" ? "page" : undefined}
      className="text-sm font-medium text-slate-600 transition hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-transparent dark:text-slate-300 dark:hover:text-white"
    >
      {t(`nav.${id}`)}
    </PageLink>
  ));

  return (
    <header className="site-header sticky top-0 z-50 border-b border-slate-200/50 bg-transparent backdrop-blur-2xl transition-transform duration-300 dark:border-slate-800/60">
      <div className="container-xl flex h-16 items-center justify-between gap-4">
        <PageLink
          to="/"
          className="font-mono text-sm font-semibold text-slate-700 transition hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-slate-200"
          aria-label={t("nav.home")}
        >
          kuba@Portfolio:{prompts[path]}
        </PageLink>
        <nav className="hidden items-center gap-6 md:flex">{links}</nav>
        <div className="flex items-center gap-1.5 md:gap-2">
          <ThemeToggle />
          <LanguageToggle path={path} />
          <details className="md:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              aria-label={t("nav.mobileToggle")}
              aria-controls="mobile-nav"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
              <X className="h-5 w-5" aria-hidden="true" />
            </summary>
            <nav id="mobile-nav" className="absolute inset-x-0 top-full border-t border-slate-200/60 bg-white/90 backdrop-blur-2xl dark:border-slate-800/60 dark:bg-slate-950/90">
              <div className="container-xl flex flex-col gap-2 py-4">{links}</div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
