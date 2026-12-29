# Architecture

## Build

1. `src/routes.ts` defines the three public paths, locale aliases and file mapping. `index.html` provides the common head, early theme selection and Vite entry point.
2. Vite compiles `src/main.ts`, the CSS imports, Tailwind utilities and local WOFF2 assets. The output HTML at this stage is a template.
3. A separate Vite server build compiles `src/render.tsx` to `dist-ssr/render.js`. React DOM renders the shared layout, one page and the localized SEO tags with a separate i18next instance per document.
4. `tools/generate.mjs` renders all six combinations, computes a common version from their HTML and writes the documents and sitemap. It adds gzip copies of compressible text files of at least 1 KiB after the final HTML is complete. Only `dist/` is published.

| Public route | English file | Czech file |
| --- | --- | --- |
| `/` | `index.html` | `cs/index.html` |
| `/projects` | `projects.html` | `cs/projects.html` |
| `/about` | `about.html` | `cs/about.html` |

The Vite development middleware renders on request. The preview middleware selects the built file. Both implement the [same locale rules](i18n-theme-seo.md) as the Nginx configuration. Serve the site at the origin root with this routing configured.

## Browser

- `src/main.ts` loads styles and starts the controls and navigation. There is no client-side React tree, router or translation catalogue.
- `src/components/common/PageLink.tsx` emits public links with explicit languages. The browser handles downloads, external links, new tabs and modified clicks normally.
- `src/client/navigation.ts` intercepts ordinary internal link clicks. It obtains HTML from the bounded cache or the server, parses an inert document and checks its version, route, language and metadata. It replaces the current root and the head elements marked `data-seo`. A failed request or incompatible response falls back to document navigation.
- A sequence number prevents obsolete responses from replacing the visible page. Changing languages aborts pending requests for the previous language. The cache holds strings for at most three pages of one language.
- History entries store the path, language and scroll offset. Back and forward restore the associated position. A new route moves focus to the main content, and a language switch keeps focus on its control.
- `src/client/ui.ts` manages the theme, clipboard, mobile menu, scroll direction and visibility observers. Each page releases its scroll listener, observer, visibility listener and copy feedback timer on exit.

## Source boundaries

Shared chrome lives in `src/components/layout/`. Pages in `src/pages/` compose sections and common components. [Content sources](sections-and-content.md) cover profile data, translations, generated media and the page-specific copy. Runtime cost controls and the comparison harness are described in [performance and memory](performance-and-memory.md).
