# Automatické nasazení portfolia

Po pushi do `main` spustí [GitHub Actions](../.github/workflows/portfolio.yml) na Node.js 22 příkazy `npm ci`, `npm run lint` a `npm run build`. Po úspěchu publikuje obsah `dist` a SHA zdrojového commitu v souboru `revision.txt` do větve `deploy`. Workflow lze spustit i ručně nad `main`.

Na serveru kontroluje `portfolio-update.timer` přibližně jednou za minutu veřejné větve. Služba stahuje jen sestavený web. Nepotřebuje přístupové údaje ke GitHubu ani Node.js. Jestli sestavení pro aktuální `main` chybí, dál běží poslední funkční verze.

## Instalace na serveru

Server potřebuje systemd, Bash, Git, rsync a tar. Příkazy spusť jako správce z kořene repozitáře. Při aktualizaci skriptu nebo jednotek zopakuj instalaci.

```sh
id -u portfolio-deploy >/dev/null 2>&1 || useradd --system --home-dir /var/lib/portfolio-site --no-create-home --shell /usr/sbin/nologin portfolio-deploy
install -m 0755 deploy/portfolio-update.sh /usr/local/bin/portfolio-update
install -m 0644 deploy/portfolio-update.{service,timer} /etc/systemd/system/
systemctl daemon-reload
systemctl start portfolio-update.service
cat /var/lib/portfolio-site/current/revision.txt
systemctl enable --now portfolio-update.timer
```

Po prvním úspěšném stažení nasměruj kořen webu v Nginxu na `/var/lib/portfolio-site/current`. Může na něj také vést symbolický odkaz ze stávajícího `dist`. Služba připraví novou verzi v neaktivním adresáři a poté atomicky přepne odkaz `current` mezi `blue` a `green`.

## Kontrola a návrat

```sh
systemctl list-timers portfolio-update.timer
journalctl -u portfolio-update.service -n 30 --no-pager
curl -fsS -H 'Host: www.jakubdolenek.xyz' http://127.0.0.1/revision.txt
```

Pro trvalý návrat vrať problematickou změnu pomocí `git revert` a odešli opravu do `main`. Pro okamžitý návrat zastav časovač i službu, ověř obsah druhého adresáře a přepni na něj odkaz `current`. Po opravě znovu spusť časovač.
