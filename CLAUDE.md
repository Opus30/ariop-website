# Working on ariop.co.uk

Static website of Ariop Group Limited, published by GitHub Pages from `main`.

## Before any design or front-end change

1. Read `DESIGN.md`. It describes the live brand ("Clean Corporate": Indigo #23277A + Coral #FF6A4D, Fraunces + Inter, the official Ascent wordmark). It wins over any skill's defaults.
2. Edit content in `tools/build_site.py`, run `python3 tools/build_site.py`, and commit the regenerated HTML. Shared styles are in `styles.css`.
3. Check the result with `npm run screenshots` (pages served from this folder) and look at the desktop (1440) and phone (390) pictures in `screenshots/local/`. `npm run screenshots:live` captures https://ariop.co.uk instead.

## Skills in `.claude/skills/`

| Skill | Use it for |
|---|---|
| `web-design-guidelines` (Vercel Web Interface Guidelines) | Reviewing pages for accessibility, forms, focus, typography and performance issues. Safe to run on the existing site at any time. |
| `playwright-cli` (Microsoft Playwright CLI) | Opening pages in a real browser, clicking through them, taking screenshots. |
| `design-taste-frontend` (Taste Skill 2.5.1) | Building **new** pages or product sites from scratch (for example a Labs product page). Not for restyling the current site. |

### Rules that override the taste skill on this repository

The taste skill has its own house rules. On this site, `DESIGN.md` and these rules win:

- Keep the existing palette (Indigo is the brand colour; it is not "violet") and the self-hosted Fraunces + Inter fonts. Never load Google Fonts or other third-party files: the privacy notice promises no third-party requests.
- Keep the company number, registered office and Privacy links. UK company law requires them on the website.
- No stock or stand-in photographs, no invented facts, and no new animations or effects without Bea's approval.
- Do not run its deal/start scripts to pick new palettes, fonts or heroes for existing pages.

## Never

- Redraw, recolour or replace the logos in `assets/`. Never use any `ariop-logo-standard*` file.
- Add trackers, cookies, analytics or external scripts.
- Commit `node_modules/`, `screenshots/` or `.taste-skill/` (they are git-ignored).
