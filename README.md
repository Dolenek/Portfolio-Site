<div align="center">

# Jakub Dolének – portfolio

**Osobní portfolio full-stack vývojáře. Projekty, automatizace, zkušenosti a kontakt v češtině a angličtině.**

[Živý web](https://www.jakubdolenek.xyz) | [English README](README.en.md) | [Dokumentace](docs/documentation.md)

<img src="assets/source/projects/portfolio.png" alt="Úvodní stránka portfolia" width="860">

</div>

## Jak web funguje

Domovská stránka, [projekty](https://www.jakubdolenek.xyz/projects) a [O mně](https://www.jakubdolenek.xyz/about) se při sestavení vykreslí do šesti samostatných HTML dokumentů. Odkazy, přepínání jazyka a mobilní menu fungují i bez JavaScriptu.

- Vite, React a i18next sestavují HTML, metadata, strukturovaná data a mapu webu.
- Prohlížeč dostane hotový obsah, CSS, lokální JetBrains Mono a malý skript pro navigaci, volbu motivu a kopírování e-mailu.
- Jazykovou variantu vybírá Nginx. Při vývoji a v náhledu dělá stejný výběr Vite.

## Lokální spuštění

Pro stejné prostředí jako v CI použij Node.js 22.12 nebo vyšší verzi řady 22 a npm. Sestavení je ověřené také na Node.js 24 ve Windows.

```sh
npm ci
npm run dev
```

Výchozí adresa je `http://localhost:5173`. Produkční sestavení zkontroluješ následujícími příkazy.

```sh
npm run lint
npm run build
npm run test:static
npm run preview
```

Po úpravě zdrojových obrázků spusť `npm run images:optimize`. Do repozitáře patří i vygenerované soubory a manifest.

## Další informace

- [Spuštění testů a Dockeru](docs/development-setup.md)
- [Úpravy projektů, překladů a časové osy](docs/sections-and-content.md)
- [Měření rychlosti a spotřeby paměti](docs/performance-and-memory.md)
- [Nasazení a konfigurace Nginxu](deploy/README.md)
