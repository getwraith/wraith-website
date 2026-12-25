# Wraith website

Marketing website and documentation for [Wraith](https://github.com/getwraith/wraith) —
self-hosted, MCP-first web collection. Free and open source forever.

The marketing site is plain HTML, CSS and JavaScript with no build step or
runtime dependencies. The documentation source lives in this repository under
`docs/` and is built with Docusaurus, then merged under `/docs/` on the same
GitHub Pages site. Deployment is handled by `.github/workflows/pages.yml`.

## Local preview

```bash
# Marketing site
python3 -m http.server 8000
# open http://localhost:8000

# Docs (Docusaurus dev server)
cd docs/site
npm ci
npm start
# open http://localhost:3000/docs/
```

Production docs build:

```bash
cd docs/site
npm run build
```

## Structure

- `index.html` — landing page content and structure
- `assets/css/site.css` — cut-paper night-workshop design system, dark-first brand styles + light theme
- `assets/js/site.js` — theme toggle, mobile nav, accessible code tabs, copy buttons and scroll reveals
- `assets/brand/` — Wraith logo, social share card, demo capture, Turtle screenshots and hero art (WebP runtime + JPEG masters)
- `assets/fonts/` — Bricolage Grotesque (display), Space Grotesk (body) and IBM Plex Mono (code/labels), with licenses included
- `assets/brand/wraith-loom-*.webp`, `assets/brand/boat-lantern-*.webp` — theme-paired crops of the diorama used as spot art
- `docs/content/` — Markdown documentation guides
- `docs/site/` — Docusaurus configuration, theme, static images and `/llms.txt`
- `.github/workflows/pages.yml` — builds the docs and deploys the combined site

## Deployment

Push to `main`; GitHub Actions builds the docs, uploads the static site and
deploys it to GitHub Pages. Enable **Settings → Pages → Build and deployment →
Source: GitHub Actions** once for the repository.

The canonical URL currently points at `https://getwraith.github.io/wraith-website/`.
If a custom domain is added, update the canonical/Open Graph URLs and add a
`CNAME` file.

## Docs integration

`.github/workflows/pages.yml` builds `docs/site` with:

- `DOCS_PUBLIC_URL=https://getwraith.github.io`
- `DOCS_BASE_URL=/wraith-website/`

then merges the generated docs at `/docs/`, keeping the site's own root page and
assets. Docusaurus links and assets therefore live under
`https://getwraith.github.io/wraith-website/docs/`. The local Docusaurus config
uses `/` in development so `npm start` works at `http://localhost:3000/docs/`.

## Hero visual prompt

`VISUAL_PROMPT.md` contains the Gemini prompts used for the Wraith paper-craft
hero illustration. Runtime assets are optimized WebP files at
`assets/brand/hero-dark.webp` and `assets/brand/hero-light.webp`, which switch
with the site's dark/light theme. The original JPEG exports remain alongside
them as source masters.

## Brand and content notes

- No paid tier, Pro edition or premium features are advertised — Wraith is MIT
  licensed and free forever.
- Keep claims aligned with the main repository README and `docs/content/`.
- Demo screenshots and the OpenCode capture are real outputs from Wraith; update
  them if the product UI changes.
