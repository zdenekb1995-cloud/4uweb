# 4uweb – statický web

Hotový statický web (bez databáze a bez serveru). Každá stránka má vlastní předrenderované HTML kvůli SEO.

## Nasazení na GitHub Pages
1. Vytvořte na GitHubu nový repozitář a nahrajte do něj **celý obsah této složky** (včetně souborů `.nojekyll` a `CNAME`).
2. V repozitáři otevřete *Settings → Pages*, jako zdroj zvolte větev `main` a složku `/ (root)`.
3. V *Custom domain* nechte `www.4uweb.cz` a u správce domény nastavte CNAME záznam `www` na `VASE-JMENO.github.io`.

Web počítá s provozem na kořenové adrese domény (`https://www.4uweb.cz/`).

## Co si můžete upravit bez programování
- `config.js` – odkazy na Instagram a Facebook.
- `sitemap.xml`, `robots.txt`, `llms.txt` – SEO soubory (doména `www.4uweb.cz`).
- `img/` – obrázky (hero vrstvy, loga, náhledy projektů, `og-image.jpg` = náhled při sdílení).

Texty a strukturu stránek lze měnit ve zdrojovém kódu (`4uweb-zdroj.zip`): `yarn install`, `yarn build`, `python3 scripts/export_static.py`.
