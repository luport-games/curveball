# Curve Ball – Webseite

Astro-Seite (EN unter `/`, DE unter `/de/`) für `https://games.luport.de/curveball/`, gebaut auf `@luport/site-kit` (lokal `file:../luport-site-kit`). Struktur wie `slow-giant`.

- `npm install && npm test` baut die Seite zweimal (echt mit null Beiträgen, und mit `tests/fixtures/devlog/`) und prüft das HTML.
- Beiträge (Vertrag mit der Marketing-Pipeline): `src/content/devlog/<lang>/<JJJJ-MM-TT>-<slug>.md`, Bilder in `public/media/devlog/<slug>/`, Frontmatter nach `devlogSchema`. RSS: `<base>/devlog/rss.xml`, DE: `<base>/de/devlog/rss.xml`.
- `src/data/game.ts`: `steamUrl` (null = „Steam page coming soon“) und `newsletterAction` (null = kein Formular).
- Medien in `public/media/`: nur Aufnahmen des aktuellen Builds (1920x1080): vier Standbilder (WebP, 1600 px) und eine stumme 6-s-Schleife (`neon-loop.mp4`, ffmpeg, 1280 px). Ohne JavaScript und bei `prefers-reduced-motion` zeigt die Seite das Standbild.
- Inhaltsregeln: keine Preis-, Online-/Mehrspieler-, Termin- oder Plattform-Aussagen.
- Impressum und Datenschutz liegen auf der Übersicht (`games.luport.de`); der Footer verlinkt dorthin.
- CI-Deploy (`.github/workflows/deploy.yml`): Push auf `main` testet, baut und veröffentlicht auf GitHub Pages. Voraussetzung: keine. Der Workflow checkt dieses Repo nach `site/` und `luport-games/luport-site-kit` (Tag in `KIT_REF`, aktuell `v5`) nach `luport-site-kit/` aus, sodass `file:../luport-site-kit` auch im CI gilt (npm 12 lädt keine git-Abhängigkeiten). Neue Kit-Version: Tag im Kit setzen und `KIT_REF` anpassen.

## Rechte / Rights

© Fabrizio La Verde / Luport. Alle Rechte vorbehalten. Der Code und die Inhalte dieses Repos sind öffentlich einsehbar, aber nicht frei lizenziert.

© Fabrizio La Verde / Luport. All rights reserved. The code and content of this repository are publicly viewable but not freely licensed.
