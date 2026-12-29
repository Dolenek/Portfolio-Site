# Development setup

## Local development

Use Node.js 22.12 or later in the 22.x series and npm for parity with CI and Docker. The build also works with Node 24 on Windows. Run all commands from the repository root. Reinstall dependencies when switching between Windows and Linux.

```sh
npm ci
npm run dev
```

Vite serves `http://localhost:5173` by default. Check all three routes in both languages with `?lang=en` and `?lang=cs`. Reload after editing build-time data or template code.

## Production build

```sh
npm run lint
npm run build
npm run test:static
npm run preview
```

- `npm run typecheck` runs both TypeScript projects and is part of `build`.
- `build` compiles the browser assets and the static renderer, then writes the six documents and sitemap. Publish only `dist/`. The renderer in `dist-ssr/` stays on the build machine.
- `test:static` checks translation structure, localized content, SEO, image references, sitemap entries and transfer budgets against `dist/`. It verifies that every gzip copy decompresses to the original bytes and has the same modification time.
- On Linux, `bash tools/deploy.test.sh` exercises the updater with a temporary local Git repository and two release directories. It requires a completed build, Bash, Git, rsync, tar, gzip and cmp.
- `preview` serves those files through the route and locale middleware. A generic file server does not implement that mapping.
- `npm run images:optimize` regenerates the tracked media files and TypeScript manifest. Run it before building if the image sources or encoder settings change.

## Browser tests

```sh
npx playwright install --with-deps chromium firefox webkit
npm run test:browser
```

The tests start a preview server on loopback and exercise Chromium, Firefox and WebKit. They cover keyboard navigation, the mobile menu, narrow phones, theme and language persistence, route metadata, history, deep links, clipboard feedback, limited storage, reduced motion and disabled JavaScript. They also simulate a delayed route response and a deployment during a visit.

Set `BROWSER=chromium` to run one engine or `BASE_URL` to target a running local server. On a machine with browser libraries already installed, `npx playwright install` can be used without `--with-deps`. See [performance and memory](performance-and-memory.md) for the separate Linux benchmark.

## Visual comparison

Use the reference directory from [the benchmark setup](performance-and-memory.md). With full Chromium installed, run the following command.

```sh
npm run test:visual -- --baseline "$reference"
```

The comparison checks the main text, external links, page height and element positions across three pages, two locales, two themes and three screen widths. It writes reference and current screenshots plus mean absolute RGB differences to `output/visual/`. Use `--output` to select another directory. The sky is frozen and below-fold content is fully laid out for this check. Review the screenshots for rendering differences. The interaction test separately exercises live animation and scrolling.

## Docker and Nginx

```sh
docker compose -f deploy/docker-compose.yml up --build -d
npm run test:nginx
BASE_URL=http://127.0.0.1:8081 npm run test:browser
docker compose -f deploy/docker-compose.yml down
```

The Nginx checks use `http://127.0.0.1:8081` by default and accept `BASE_URL`. They check locale precedence, caching, precompressed responses, revalidation and missing resources. Run the tests on an isolated local server.

CI runs `BROWSER=chromium bash tools/test-origin.sh` after the build on Ubuntu 24.04. This starts a temporary Nginx instance on loopback port 8081 and runs both suites against `dist/`. The script requires Nginx with `gzip_static` and uses `/etc/nginx/mime.types` by default. See [deployment and rollback](../deploy/README.md) for the separate origin configuration.
