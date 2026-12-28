import { useTranslation } from "react-i18next";

import { profile } from "../../data/profile";
import { siteMeta, type SupportedLocale } from "../../data/siteMeta";
import { routes, type PagePath } from "../../routes";
import { buildLocalizedUrl } from "../../utils/seo";

export function Seo({ path, locale }: { path: PagePath; locale: SupportedLocale }) {
  const { t } = useTranslation();
  const key = routes[path];
  const title = t(`seo.${key}.title`);
  const description = t(`seo.${key}.description`);
  const url = buildLocalizedUrl(path, locale);
  const home = buildLocalizedUrl("/", locale);
  const photo = new URL(profile.portraitImage, siteMeta.baseUrl).href;
  const site = { "@type": "WebSite", url: home, name: t("seo.siteName") };
  const page = { "@type": "WebPage", url, name: title, description, inLanguage: locale, isPartOf: site };
  const crumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("seo.home.breadcrumb"), item: home },
      { "@type": "ListItem", position: 2, name: t(`seo.${key}.breadcrumb`), item: url }
    ]
  };
  const schema = path === "/" ? [
    {
      "@type": "Person",
      "@id": home + "#jakub-dolenek",
      name: profile.name,
      url: home,
      image: photo,
      email: "mailto:" + profile.email,
      jobTitle: t("seo.person.jobTitle"),
      description: t("seo.person.description"),
      knowsLanguage: locale,
      sameAs: [profile.github],
      address: { "@type": "PostalAddress", addressCountry: "CZ" }
    },
    {
      ...site,
      description,
      inLanguage: locale,
      potentialAction: {
        "@type": "ContactAction",
        target: buildLocalizedUrl("/#contact", locale),
        name: t("contact.heading.lead")
      }
    },
    { ...page, primaryImageOfPage: photo, relatedLink: buildLocalizedUrl("/about", locale) }
  ] : [{ ...page, breadcrumb: crumbs }, crumbs];

  const image = new URL(siteMeta.socialImage, siteMeta.baseUrl).href;
  const alt = t("seo.ogImageAlt");
  const alternate = locale === "cs" ? "en" : "cs";
  const og = {
    type: "website", title, description, url, site_name: site.name, image,
    "image:alt": alt, locale: siteMeta.locales[locale].ogLocale,
    "locale:alternate": siteMeta.locales[alternate].ogLocale
  };
  const twitter = { card: "summary_large_image", title, description, image, "image:alt": alt };
  const json = JSON.stringify(schema.map(item => ({ "@context": "https://schema.org", ...item })))
    .replaceAll("<", "\\u003c");

  return (
    <>
      <title data-seo="">{title}</title>
      <meta data-seo="" name="description" content={description} />
      <meta data-seo="" name="language" content={locale} />
      <meta data-seo="" name="author" content={profile.name} />
      <link data-seo="" rel="canonical" href={url} />
      <link data-seo="" rel="alternate" hrefLang="en" href={buildLocalizedUrl(path, "en")} />
      <link data-seo="" rel="alternate" hrefLang="cs" href={buildLocalizedUrl(path, "cs")} />
      <link data-seo="" rel="alternate" hrefLang="x-default" href={buildLocalizedUrl(path, siteMeta.defaultLocale)} />
      {Object.entries(og).map(([name, value]) =>
        <meta data-seo="" key={name} property={"og:" + name} content={value} />
      )}
      {Object.entries(twitter).map(([name, value]) =>
        <meta data-seo="" key={name} name={"twitter:" + name} content={value} />
      )}
      <script data-seo="" type="application/ld+json" id="seo-jsonld" dangerouslySetInnerHTML={{ __html: json }} />
    </>
  );
}
