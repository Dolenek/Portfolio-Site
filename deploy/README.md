# Nasazení portfolia

GitHub Actions po změně v `main` sestaví web na Node.js 22. Před publikováním kontroluje lint, všech šest HTML dokumentů, velikosti skriptů a stylů, nasazovací skript a funkčnost v Chromiu přes Nginx. Potom zapíše obsah `dist/` a SHA zdrojového commitu v `revision.txt` do větve `deploy`. Ruční spuštění workflow publikuje jen z `main`.

Na serveru běží přibližně jednou za minutu `portfolio-update.timer`. Porovná `main` s právě nasazeným vydáním. Když čeká na CI, stahuje větev `deploy` pouze při změně jejího commitu. V `builds.git` uchovává `refs/remotes/origin/deploy`, aby Git při dalších aktualizacích využil objekty z minulého vydání.

Skript ověří shodu `revision.txt` s `main`, úplnost vydání a obsah každého souboru `.gz` po rozbalení. Při kopírování do neaktivního adresáře `blue` nebo `green` porovnává rsync i obsah souborů, protože Git přidělí všem souborům v archivu čas commitu. Po úspěchu skript atomicky přepne odkaz `/var/lib/portfolio-site/current`. Server nepotřebuje Node.js ani přístupové údaje ke GitHubu.

**Před prvním publikováním nové verze nainstaluj pravidla Nginxu.** Časovač je sám neaktualizuje. Původní pravidlo pro SPA vrací na přímých odkazech i pro češtinu anglickou domovskou stránku. Nová konfigurace dovoluje dočasně obsluhovat i původní sestavení.

## Lokální ověření

Po `npm run build` spustí `bash tools/deploy.test.sh` na Linuxu test s dočasným repozitářem a vlastním adresářem `STATE_DIRECTORY`. Ověří také čekání na CI, přenos změn, odmítnutí neúplného vydání, nesprávnou komprimovanou verzi a návrat. Test potřebuje Git, rsync, tar, gzip a cmp. Pro testy webu použij Docker.

```sh
docker compose -f deploy/docker-compose.yml up --build -d
npm run test:nginx
BASE_URL=http://127.0.0.1:8081 npm run test:browser
docker compose -f deploy/docker-compose.yml down
```

Docker používá `frontend-nginx.conf`. Produkční šablona `nginx/personalportfolio` používá kořen `/var/lib/portfolio-site/current`, obě domény portfolia a původní logy. Obě konfigurace načítají stejné soubory `nginx/maps.conf` a `nginx/locations.conf`. Direktiva `map` patří do kontextu `http`, tedy mimo blok `server`.

## Komprese

Nginx potřebuje [modul gzip_static](https://nginx.org/en/docs/http/ngx_http_gzip_static_module.html). Před výměnou konfigurace ověř `nginx -V 2>&1 | grep -- --with-http_gzip_static_module`. Sestavení připravuje vedle textových souborů od 1 KiB menší kopie `.gz`. Klienti používají původní URL. Nginx podle `Accept-Encoding` vrátí vhodnou verzi a nastaví `Vary`. Přímé požadavky na `.gz` dostanou 404. Starší vydání bez komprimovaných kopií se dále komprimují za běhu.

## Přechod na existujícím serveru

1. Přenes soubory z `deploy/` na server mimo veřejný adresář. Ověř přes `nginx -T` umístění aktivního bloku `personalportfolio` a porovnej ho s přiloženou šablonou. Zachovej případná další místní nastavení. Na stejném portu nesmí přibýt druhý `default_server`.
2. Jako správce zazálohuj původní konfiguraci mimo adresáře načítané Nginxem. Příklad předpokládá existující aktivní soubor `/etc/nginx/sites-enabled/personalportfolio` a spuštění z kořene repozitáře.

```sh
set -eu
site=$(readlink -f /etc/nginx/sites-enabled/personalportfolio)
test -f "$site"
backup=$(mktemp -d /root/portfolio-nginx.XXXXXXXX)
cp -p "$site" "$backup/personalportfolio"
if test -d /etc/nginx/portfolio; then cp -a /etc/nginx/portfolio "$backup/"; fi
printf 'Záloha v %s\n' "$backup"
install -d -m 0755 /etc/nginx/portfolio
install -m 0644 deploy/nginx/maps.conf deploy/nginx/locations.conf /etc/nginx/portfolio/
install -m 0644 deploy/nginx/personalportfolio "$site"
nginx -t
systemctl reload nginx
```

3. Ověř, že aktuální vydání funguje na `/`, `/projects` i `/about`. Před publikováním nové verze lze zkontrolovat také aktualizovaný skript služby příkazem `bash -n deploy/portfolio-update.sh` a nahradit ho přes `install -m 0755 deploy/portfolio-update.sh /usr/local/bin/portfolio-update`.
4. Po úspěchu publikuj zdroje do `main`. Zkontroluj výsledek workflow, `revision.txt` a přímé načtení obou jazyků. Při chybě `nginx -t` obnov zálohu před dalším načtením konfigurace.

## Instalace služby na nový server

Server potřebuje systemd, Bash, Nginx, Git, rsync, tar, gzip a cmp. Při první instalaci vytvoř uživatele a jednotky, spusť službu a ověř stažené vydání. Potom přidej šablonu Nginxu se sdílenými soubory a aktivuj jediný výchozí blok pro port 80.

```sh
id -u portfolio-deploy >/dev/null 2>&1 || useradd --system --home-dir /var/lib/portfolio-site --no-create-home --shell /usr/sbin/nologin portfolio-deploy
install -m 0755 deploy/portfolio-update.sh /usr/local/bin/portfolio-update
install -m 0644 deploy/portfolio-update.service deploy/portfolio-update.timer /etc/systemd/system/
systemctl daemon-reload
systemctl start portfolio-update.service
cat /var/lib/portfolio-site/current/revision.txt
systemctl enable --now portfolio-update.timer
```

## Kontrola po publikování

```sh
systemctl list-timers portfolio-update.timer
journalctl -u portfolio-update.service -n 30 --no-pager
curl -fsS -H 'Host: www.jakubdolenek.xyz' http://127.0.0.1/revision.txt
curl -fsS -D - -o /dev/null -H 'Host: www.jakubdolenek.xyz' -H 'Accept-Encoding: gzip' 'http://127.0.0.1/?lang=cs'
curl -fsSI -H 'Host: www.jakubdolenek.xyz' -H 'Accept-Language: cs-CZ' http://127.0.0.1/about
curl -fsSI -H 'Host: www.jakubdolenek.xyz' -H 'Cookie: portfolio_lang=cs' 'http://127.0.0.1/projects?lang=en'
curl -fsS 'https://www.jakubdolenek.xyz/about?lang=cs' | grep -o '<html lang="cs"'
curl -fsS 'https://www.jakubdolenek.xyz/projects?lang=en' | grep -o '<html lang="en"'
```

- Na originu má mít komprimovaná stránka `Content-Encoding: gzip`, `Content-Length` odpovídající velikosti `cs/index.html.gz` a `Vary: Accept-Encoding`. Cloudflare může obsah znovu komprimovat.
- Odpověď na `/about` má obsahovat `Content-Language: cs`, na `/projects?lang=en` pak `Content-Language: en`. HTML má mít `Cache-Control: private, no-cache` a `Vary: Cookie, Accept-Language`.
- Na Cloudflare vynech HTML ze sdílené cache. Zachovej parametry `lang` a `v` a ověř, že se v různých jazycích nevrací tentýž dokument. Prohlížeč má respektovat délku cache nastavenou na originu. Analytika Cloudflare zůstává spravovaná na okraji sítě.
- Ověř opakované načtení jednoho verzovaného obrázku, CSS a WOFF2. Na originu mají mít `max-age=31536000, immutable`. Náhledy bez verze a ikony mají kratší platnost.

## Návrat

Pro okamžitý návrat zastav `portfolio-update.timer` a případně běžící `portfolio-update.service`. V `/var/lib/portfolio-site` ověř `readlink current` a soubor `revision.txt` druhého adresáře. Vytvoř odkaz `next` na ověřený předchozí adresář a přepni ho pomocí `mv -Tf next current`. Otestuj přímé odkazy. Nový Nginx se umí vrátit k původnímu `index.html`.

Pokud je problém v konfiguraci, obnov původní soubor webu i případné zálohované sdílené soubory, spusť `nginx -t` a teprve po úspěchu `systemctl reload nginx`. Pro trvalou opravu odešli opravený nebo vrácený commit do `main`. Obnov časovač po publikování správného vydání.
