# Sections and Content

## Home Page
- `HeroSection` renders the localized intro, highlighted description text, GitHub link, and about link.
- `ProjectsSection` renders `featuredProjects` on the home page.
- `SkillsSection` renders `skillHighlights` with localized labels from `skills.cards`.
- `ContactSection` provides an email link and GitHub. With the Clipboard API the email link copies the address and announces success. A rejected copy selects the address for manual copying.

## Project Content
- Featured project cards come from `featuredProjects` in `src/data/projects.ts`.
- Additional project cards come from `additionalProjects` in `src/data/projects.ts`.
- Project card copy comes from `projects.items` in locale files.
- Each project copy entry contains a title, a short `summary`, and `details` describing a technical choice or result. Both locale files use the same keys.
- Cards show the title and copy before the technologies and localized GitHub and website links, when present.

## Additional Routes
- `/projects` renders featured projects first and additional projects under a separate heading below them.
- The Projects link in the header and the "more projects" link on the home page open `/projects`.
- The back links on `/projects` and `/about` return to the home page hero.
- `/about` renders localized intro text and timeline entries from `about.timeline`.
- `/about` intro supports regular `<highlight>` spans and a `<projectsLink>` inline link to `/projects`.
- Timeline entries support optional outbound links through `link.label` and `link.href` after the translated `about.timelineAt` connector. Keep the two timelines aligned.

## Content Files
| Content | Source |
| --- | --- |
| Project metadata | `src/data/projects.ts` |
| Generated project media manifest | `src/data/generated/media.ts` |
| Skill card metadata and icon references | `src/data/skills.ts` |
| Identity and contact links | `src/data/profile.ts` |
| English copy | `src/i18n/locales/en/common.json` |
| Czech copy | `src/i18n/locales/cs/common.json` |

## Asset Rules
- Large source images live under `assets/source/` and are not served directly.
- `npm run images:optimize` writes responsive public assets under `public/assets/generated/`.
- Project cards render generated AVIF/WebP sources with JPEG fallback.
- The Linux and AI skill images use generated WebP variants. Small static SVG skill icons live under `public/skills/`.
