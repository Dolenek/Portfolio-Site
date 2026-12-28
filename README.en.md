<div align="center">

# Jakub Dolének – portfolio

**A full-stack developer's projects, automation work, experience and contact information in English and Czech.**

[Live site](https://www.jakubdolenek.xyz) | [České README](README.md) | [Documentation](docs/documentation.md)

<img src="assets/source/projects/portfolio.png" alt="Portfolio homepage" width="860">

</div>

## How it works

The home, [projects](https://www.jakubdolenek.xyz/projects) and [about](https://www.jakubdolenek.xyz/about) pages are generated as six standalone HTML documents. Links, language selection and the mobile menu work with JavaScript disabled.

- Vite, React and i18next generate the HTML, metadata, structured data and sitemap at build time.
- The browser receives the content, CSS, local JetBrains Mono fonts and a small script for navigation, theme selection and copying the email address.
- Nginx selects the language for each document. Vite implements the same selection during development and preview.

## Local setup

Use Node.js 22.12 or later in the 22.x series and npm to match CI. The build also works with Node.js 24 on Windows.

```sh
npm ci
npm run dev
```

The default address is `http://localhost:5173`. To verify the production build, run the following commands.

```sh
npm run lint
npm run build
npm run test:static
npm run preview
```

After changing source images, run `npm run images:optimize` and commit the generated files and manifest with the source changes.

## More information

- [Running tests and Docker](docs/development-setup.md)
- [Editing projects, translations and timeline entries](docs/sections-and-content.md)
- [Measuring speed and memory](docs/performance-and-memory.md)
- [Deployment and Nginx configuration (Czech)](deploy/README.md)
