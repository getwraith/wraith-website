# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers, data-minded operators and small technical teams who need recurring public web data without handing their credentials, targets or results to a hosted scraping vendor. They already work inside an MCP-capable coding agent (OpenCode, Claude Code, Codex, Cursor and similar) and run Docker locally or on their own server.

## Product Purpose

Wraith is a self-hosted, MCP-first workspace for repeatable anonymous web collection. A connected agent inspects a target once and writes a versioned recipe and workflow; Wraith then runs that scraper as plain code over Tor, a vetted proxy pool or an explicit direct connection, on a schedule, with persisted results, CSV/JSON exports and signed delivery. Success means a first-time visitor understands the split between agent reasoning and deterministic code, trusts the self-hosted/anonymous model, and can start the single Docker container and connect an agent in minutes.

## Positioning

Agent intelligence where it helps, code where it belongs: the agent reasons once over MCP to build and repair the scraper, then deterministic code collects and delivers the data. Everything ships in one MIT-licensed, self-hosted container with Tor fail-closed egress and no paid tier — a neighboring hosted scraping API or per-seat SaaS cannot truthfully copy that.

## Operating Context

Evaluated and adopted from a GitHub README, a marketing landing page and a documentation site. Local preview of the marketing site is plain HTML/CSS/JS served statically; docs are built separately with Docusaurus and merged under `/docs/`. The landing page carries real demo evidence: an OpenCode-over-MCP screen capture and three real Wraith UI screenshots of the Turtle example job.

## Capabilities and Constraints

- Remote MCP endpoint with OAuth/SSO or personal tokens; 37 remote MCP tools.
- Recipes (CSS selectors, attributes, regex, transforms, JSON API and sitemap extractors), versioned YAML workflows (filter, dedupe, sort, set, conditions, sandboxed Python and optional AI steps).
- Tor default over SOCKS5, fail closed with no silent fallback; per-source/job stream isolation; vetted proxy pool; challenge/block-rate metrics.
- Single all-in-one Docker image or composable Compose stack, linux/amd64 and linux/arm64.
- OIDC SSO, roles and permissions, setup wizard, invites, audit log, encrypted credentials, HMAC-signed webhooks with Slack/Discord/generic delivery and retries.
- MIT licensed, free forever, no hosted sign-up, no Pro or premium tier.
- Marketing site is static HTML, CSS and JavaScript with no build step or runtime dependencies. Keep existing URLs, docs links, demo video, screenshots, logo and social metadata working. Keep claims aligned with the main repository README and docs/content/.
- Dark-first with a working light theme. Existing brand palette: obsidian #0A1114, carbon #142126, bone #F2F5F2, spectral teal #3ED9C6, deep teal #087E83, mist #9FB6B4, signal amber #E7B35A. Existing brand assets: logo-wraith, paper-craft hero diorama (hero-dark / hero-light), real demo captures.

## Brand Commitments

- Name: Wraith. Tagline: "See without a trace."
- Existing logo and paper-craft diorama hero artwork are the established visual identity; keep them.
- Brand fonts currently Space Grotesk and IBM Plex Mono (licensed files in assets/fonts/).
- No paid tier, Pro edition or premium features are advertised. Wraith is MIT licensed and free forever.
- Never expose internal architecture details (queue engine names, internal env vars, transport details) in visitor-facing copy.

## Evidence on Hand

- `assets/brand/hero-dark.webp`, `assets/brand/hero-light.webp` — paper-craft diorama showing the Wraith at a loom, Tor-like arches, data stream, origami boat and lantern webhook tower.
- `assets/brand/readme-opencode-demo.webm` / `.gif` / `readme-opencode-terminal.webp` — real OpenCode session using Wraith MCP.
- `assets/brand/readme-turtle-source.webp`, `readme-turtle-job.webp`, `readme-turtle-results.webp` — real UI screenshots of the Turtle example.
- `assets/brand/logo-wraith.png/.webp`, `social-card.jpg`.
- Real product facts and command snippets in repo README and `docs/content/`. No customer logos, testimonials, benchmarks or pricing exist; do not invent them.

## Product Principles

1. Agent intelligence where it helps; deterministic code where it belongs.
2. Anonymous by default and fail closed; never switch egress modes silently.
3. Self-hosted and free forever — every feature in the open-source core.
4. Show the real product working rather than making unverifiable claims.
5. The landing page is a static, dependency-free marketing surface; docs stay in Docusaurus.

## Accessibility & Inclusion

Existing site supports dark and light themes, keyboard-operable tabs and mobile navigation, skip link, visible focus rings, 44px minimum target sizes, and reduced-motion preferences. Preserve or improve these; aim for WCAG AA contrast in both themes.

## Assumptions (inferred, no interview round)

- Recorded from repository evidence and the user's redesign brief, since this is an unattended run with a direct "start now" directive.
- The user's brief explicitly asks for a bold redesign with more character, fewer standard cards, organic shapes and 2026 trends; this is recorded as a binding design direction, not product truth.
