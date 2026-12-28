# Overview

The portfolio presents Jakub Dolének's work in English and Czech. It consists of three public routes with two complete HTML variants each.

| Path | Content |
| --- | --- |
| `/` | Intro, six featured projects, eight skills and contact options |
| `/projects` | Featured and additional projects, with ten cards in total |
| `/about` | Intro and experience and education timeline |
| `/#contact` | Contact section on the home page |

The header shows a terminal-style prompt, primary navigation, a language switch and a theme switch. The mobile menu uses native `details` and `summary`. A skip link moves keyboard focus to the main content.

Vite, TypeScript, React, React DOM, Lucide, Tailwind and i18next generate the site at build time. The server serves files. Navigation, language links, the email address, external links and the full page content remain available when scripting is disabled.

- [Architecture](architecture.md) covers the build and browser code.
- [Sections and content](sections-and-content.md) lists the sources of the copy, projects and timeline.
- [Development setup](development-setup.md) explains how to run and test the site.
