# Wraith documentation

Documentation source for the Wraith website. It is built and deployed with the
marketing site by `.github/workflows/pages.yml`.

Documentation lives in two deliberately separate folders:

- `content/` — Markdown guides (the single source for user/agent docs).
- `site/` — Docusaurus configuration, theme assets and static files.

The Docusaurus build uses `../content` and emits the docs site at `/docs/` under
the website base path (`https://getwraith.github.io/wraith-website/docs/`).
Contributor-only guides (`coding-practices.md`, `staying-undetectable.md`,
`scraping-matrix.md`) stay in `content/` for repository readers but are excluded
from the public docs site config.

## Local preview

```bash
cd docs/site
npm ci
npm start          # local dev server at http://localhost:3000/docs/
```

Production build (uses the GitHub Pages base URL by default):

```bash
npm run build      # static site -> docs/site/build
```

Override the site origin/base path when deploying elsewhere:

```bash
DOCS_PUBLIC_URL=https://docs.example.com DOCS_BASE_URL=/ npm run build
```
