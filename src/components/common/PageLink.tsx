import type { ComponentProps } from "react";
import { useTranslation } from "react-i18next";

import { language, pageHref, type PagePath } from "../../routes";

type Props = Omit<ComponentProps<"a">, "href"> & { to: PagePath; hash?: string };

export function PageLink({ to, hash = "", ...props }: Props) {
  const { i18n } = useTranslation();
  return <a {...props} href={pageHref(to, language(i18n.language)!) + hash} data-page="" />;
}
