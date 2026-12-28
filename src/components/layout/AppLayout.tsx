import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { PagePath } from "../../routes";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function AppLayout({ path, children }: { path: PagePath; children: ReactNode }) {
  const { t } = useTranslation();
  return (
    <div id="root" data-path={path} className="relative flex min-h-screen flex-col bg-[#e3ebf8] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900"
      >
        {t("nav.skipToContent")}
      </a>
      <SiteHeader path={path} />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <SiteFooter />
    </div>
  );
}
