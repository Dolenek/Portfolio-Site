# Performance and memory

## Browser budgets

`npm run test:static` checks the published files. The first-party scripts, including the early theme script, have a combined gzip budget of 5 KiB. CSS has a 10 KiB budget. Third-party scripts injected at the CDN are outside these budgets.

- HTML carries the complete localized content. React, i18next and icon generation run on the build machine.
- The two variable JetBrains Mono subsets are served from the same origin. Vite fingerprints both files. The license is published at `/JetBrainsMono-OFL.txt`.
- At most three HTML strings for one language are cached. The other routes can be fetched on pointer or keyboard intent, or with low priority during idle time after load. The site skips speculation on hidden tabs, Save-Data and connections identified as 2G or 3G.
- The visible page owns one section observer and one scroll-direction listener. The old page disconnects both during a navigation.
- On short viewports, the layout of project cards below the first screen can wait one frame when navigating to the top of the home or projects page. Fragment navigation and restoration to a nonzero offset skip this optimization.

## Painting and motion

The sky blends static gradients into one background. A single SVG draws the mountains in both themes. CSS hides the inactive group of stars or clouds. Desktop shows up to 32 stars or four clouds. Smaller screens show up to 28 stars with eight moving, or three clouds. The scene pauses when offscreen or when the tab is hidden. Reduced motion pauses the scene and disables entrance transitions.

Project cards, skills and contact use `content-visibility: auto` with intrinsic size estimates. A smooth scroll to Contact measures the actual card heights for one frame so the browser can find the email even when the text wraps. Direct links and reduced-motion visits use instant scrolling. Reveals use IntersectionObserver. The timeline reveals once per visit and stays visible after scrolling back up.

## Media

Edit the sources under `assets/source/` and run `npm run images:optimize`. The script uses Sharp to generate AVIF, WebP and JPEG widths up to the source resolution, plus fixed brand and skill images. Commit `public/assets/generated/` and `src/data/generated/media.ts` together.

Each project's URL version covers the actual encoded variants. Only versioned previews and fingerprinted assets get a one-year immutable lifetime. The first preview on `/projects` is eager and high priority. Other previews are lazy with automatic source sizing, a responsive fallback and intrinsic dimensions.

## Verified home page results

The table compares the static build from `fcb2398` (`data-version="9e82fd5d0456"`) with release `87f580b` of source `e145f96`. The comparison used Node.js 22.20, Playwright 1.66 and full headless Chromium 160.0.8195.19 on Linux under WSL. Both builds used the same host, throttling and font files. Each column gives the medians of seven runs, except for the navigation percentile, which pools 63 warm activations.

| Measurement | Desktop reference | Desktop static | Mobile reference | Mobile static |
| --- | ---: | ---: | ---: | ---: |
| First contentful paint (ms) | 300 | 172 | 832 | 516 |
| Largest contentful paint (ms) | 448 | 172 | 1,064 | 516 |
| Warm click to next visible heading, p75 (ms) | 123 | 23 | 134 | 32 |
| Added browser PSS after load (MiB) | 204.6 | 78.6 | 88.6 | 58.0 |
| Added browser PSS after 12 transitions (MiB) | 182.7 | 101.3 | 138.4 | 84.0 |
| Added browser PSS after scrolling (MiB) | 224.2 | 119.3 | 151.4 | 89.0 |
| JS heap after load (MiB) | 4.86 | 2.99 | 4.89 | 3.04 |
| Initial transfer including background fetches (KiB) | 241.5 | 132.1 | 246.2 | 145.8 |

Initial first-party JS including the inline theme code is 3,331 bytes after gzip compared with 114,134 bytes for the reference home page. The reference loads two additional route scripts on demand. CSS is 9,296 bytes compared with 9,083 bytes. Maximum initial CLS across the static home page runs was zero. Absolute timing and PSS depend on host load, hardware and the browser build.

The extra image sizes bring the total size of the static files on the server from 3.57 to 6.15 MiB, excluding the release marker. The browser selects one image per preview for the current viewport.

The [visual comparison](development-setup.md#visual-comparison) verified the main text, outbound links, titles, document height and measured element positions in all 36 combinations. The scene uses lighter shadows and fewer animated elements, and the thumbnail resolution varies with the viewport.

## Direct visits to About and Projects

The same browser profiles loaded each route directly in a fresh browser. These medians cover seven runs per version, route and profile. They exclude the 12 navigation steps used in the home page test.

| Measurement | Desktop reference | Desktop static | Mobile reference | Mobile static |
| --- | ---: | ---: | ---: | ---: |
| About LCP (ms) | 540 | 144 | 1,192 | 476 |
| About added PSS (MiB) | 78.9 | 53.2 | 50.3 | 39.2 |
| Projects LCP (ms) | 568 | 152 | 1,488 | 480 |
| Projects added PSS (MiB) | 69.5 | 60.1 | 58.2 | 51.9 |

Maximum initial CLS for the two static routes was 0.0038.

## Repeated navigation

A separate check used the mobile viewport with no network or CPU throttling. It cycled through About, Projects and Home 40 times. Every 12 transitions, it scrolled to the bottom and back, switched the theme and language twice, then forced garbage collection. All ten checkpoints reported 728 DOM nodes and 24 JavaScript event listeners. The used JS heap rose from 1,722 KiB at transition 12 to 1,766 KiB at transition 120. The memory figures in the tables above were collected before any forced garbage collection.

## Reproducing a comparison

Use an otherwise idle Linux host with access to `/proc/<pid>/smaps_rollup`. Build the site and install full Playwright Chromium, including its operating system dependencies. The reference is a compiled copy of this portfolio's React application with the same content and assets. The harness replays its Google Fonts stylesheet request locally using the same two JetBrains Mono files.

```sh
npm ci
npm run build
npx playwright install --with-deps chromium
reference=$(mktemp -d)
git archive 87f580b | tar -xf - -C "$reference"
npm run benchmark -- --baseline "$reference" --runs 7 --json /tmp/portfolio-results.json
```

If the release commit is absent locally, fetch the deploy branch containing it. `--baseline` accepts a directory containing `index.html`, `assets/` and `skills/`. Omitting it tests only the current build. Use `--profile mobile` or `--profile desktop` for one viewport. `--path /about` or `--path /projects` measures a direct visit without a navigation loop.

| Profile | Viewport | DPR | CPU slowdown | Latency | Download / upload |
| --- | --- | --- | --- | --- | --- |
| Desktop | 1440 × 900 | 1 | 1× | 25 ms | 30 / 10 Mbit/s |
| Mobile | 390 × 844 | 3 | 4× | 100 ms | 4 / 1 Mbit/s |

Each run launches a fresh headless Chromium process, requests the Czech dark page over loopback with gzip, and alternates the order of the builds between runs. No CDN or analytics scripts are injected. Mobile is an emulation on the same host.

- Record FCP, LCP, layout shifts without recent input, network bytes including prefetch, script time and JS heap after fonts load and the initial view settles.
- Sum proportional set size (PSS) across browser, renderer, GPU and utility processes. `deltaMiB` subtracts that run's blank browser. PSS and heap measure different things.
- Activate the same header control for `/about`, `/projects` and `/` four times. Timing starts at programmatic activation and ends on the frame after the destination heading becomes visible. This approximates a presented frame and excludes opening the mobile menu. Report the 75th percentile over all activations after the first cycle.
- Measure PSS after 12 transitions, then after a jump to the bottom and back. A final forced garbage collection helps diagnose retained documents. Its values are separate from the primary results.

Use medians of at least seven fresh runs for comparisons. Target at least 15% lower desktop LCP, 25% lower mobile LCP and 10% lower added PSS both after loading and after 12 transitions. Target a warm navigation p75 at most 100 ms and initial layout shift at most 0.05. These lab targets are hardware-sensitive. Production measurements include the CDN, connection setup and the actual device.
