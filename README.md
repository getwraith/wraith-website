# Wraith website

Marketing website for [Wraith](https://github.com/getwraith/wraith) — self-hosted,
MCP-first web collection. Free and open source forever.

The site is plain HTML, CSS and JavaScript with no build step or runtime
dependencies. The documentation is built from the main
[`getwraith/wraith`](https://github.com/getwraith/wraith) repository and hosted
under `/docs/` on the same GitHub Pages site. Deployment is handled by
`.github/workflows/pages.yml`.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Docs are built from the main repository by CI. For local docs editing, run
`npm start` in `wraith/services/docs/site` inside the main repository.

## Structure

- `index.html` — landing page content and structure
- `assets/css/site.css` — dark-first brand styles + light theme
- `assets/js/site.js` — theme toggle, mobile nav, code tabs, copy buttons and reveal animations
- `assets/brand/` — Wraith logo, social card, demo capture and Turtle screenshots (from `getwraith/wraith`)
- `assets/fonts/` — Space Grotesk and IBM Plex Mono (licenses included)

## Deployment

Push to `main`; GitHub Actions uploads the static site and deploys it to GitHub
Pages. Enable **Settings → Pages → Build and deployment → Source: GitHub Actions**
once for the repository.

The canonical URL currently points at `https://getwraith.github.io/wraith-website/`.
If a custom domain is added, update the canonical/Open Graph URLs and add a
`CNAME` file.

## Docs integration

`.github/workflows/pages.yml` checks out `getwraith/wraith`, builds
`services/docs/site` with:

- `DOCS_PUBLIC_URL=https://getwraith.github.io`
- `DOCS_BASE_URL=/wraith-website/`

then merges the generated docs at `/docs/`, keeping the site's own root page and
assets. Docusaurus links and assets therefore live under
`https://getwraith.github.io/wraith-website/docs/`.

## Hero visual prompt

`VISUAL_PROMPT.md` contains the Gemini prompts used for the Wraith paper-craft
hero illustration. The generated assets live at
`assets/brand/hero-dark.jpeg` and `assets/brand/hero-light.jpeg` and switch with
the site's dark/light theme.

## Brand and content notes

- No paid tier, Pro edition or premium features are advertised — Wraith is MIT
  licensed and free forever.
- Keep claims aligned with the main repository README and `services/docs/content/`.
- Demo screenshots and the OpenCode capture are real outputs from Wraith; update
  them if the product UI changes.
