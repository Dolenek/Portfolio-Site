# Localization, theme and SEO

## Language selection

English and Czech are identified by `en` and `cs`. Translation trees in `src/i18n/locales/{en,cs}/common.json` must have matching shapes. `src/i18n/index.ts` creates an independent translator for each rendered page.

The origin selects the response in this order.

1. An explicit `?lang=cs` or `?lang=en` wins. `cz` is accepted as an alias for Czech. Regional variants such as `cs-CZ` are accepted.
2. A valid `portfolio_lang` cookie selects the saved language.
3. The first language in `Accept-Language` selects Czech if it starts with the Czech code. Other values fall back to English.

HTML responses include `Content-Language`, `Cache-Control: private, no-cache` and `Vary: Cookie, Accept-Language`. Keep the query string in any CDN cache keys and bypass shared HTML caching. See [the deployment guide](../deploy/README.md).

The browser also reads `portfolio-site-language` in local storage when neither URL nor cookie specifies a preference. If needed, it fetches that variant once and saves the preference for future origin requests. The language switch replaces the current history entry and retains other query parameters and the fragment. English links can drop `lang` when the cookie works. Plain links include `lang` so that a user without JavaScript or cookies can keep browsing in either language.

## Theme

The head script applies `portfolio-site-theme` or the system setting before the first paint. The theme button saves a choice in local storage. System changes apply until the visitor chooses a theme. Storage access can fail without blocking the page. Without scripting, the default light theme is visible and the theme button stays hidden.

## Search and sharing

- `src/data/siteMeta.ts` provides the public origin, social image and locale settings. `src/utils/seo.ts` builds absolute URLs.
- `src/components/common/Seo.tsx` renders the localized title, description, canonical link, language alternatives, Open Graph, Twitter and JSON-LD in the initial response.
- English canonical URLs omit the query string. Czech canonical URLs use `?lang=cs`. Each document lists `en`, `cs` and `x-default` alternatives.
- Home includes Person, WebSite and WebPage data. The other pages include WebPage and BreadcrumbList data.
- `src/render.tsx` generates six sitemap entries from the same route list. `public/robots.txt` references that sitemap.
