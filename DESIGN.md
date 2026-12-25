---
name: Wraith Website
description: Self-hosted, MCP-first web collection — the Wraith's cut-paper night workshop
colors:
  obsidian-night: "#070d10"
  carbon-sheet: "#102327"
  deep-teal-pool: "#087e83"
  spectral-teal: "#3ed9c6"
  signal-amber: "#e7b35a"
  bone-paper: "#f2f5f2"
  mist-ink: "#a6bdba"
  daylight-paper: "#edf3ef"
  daylight-ink: "#081215"
  daylight-teal: "#06656a"
  daylight-amber: "#8a5a0f"
typography:
  hero:
    fontFamily: "Bricolage Grotesque, Space Grotesk, sans-serif"
    fontSize: "clamp(2.7rem, 5.6vw, 5.4rem)"
    fontWeight: 800
    lineHeight: 0.93
    letterSpacing: "-0.05em"
  display:
    fontFamily: "Bricolage Grotesque, Space Grotesk, sans-serif"
    fontSize: "clamp(2.35rem, 4.7vw, 4.1rem)"
    fontWeight: 800
    lineHeight: 0.99
    letterSpacing: "-0.045em"
  title:
    fontFamily: "Bricolage Grotesque, Space Grotesk, sans-serif"
    fontSize: "1.38rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Space Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, SFMono-Regular, ui-monospace, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.13em"
rounded:
  paper-sm: "8px 16px 10px 18px / 16px 9px 18px 10px"
  paper-md: "12px 24px 14px 28px / 24px 12px 28px 14px"
  blob: "46% 54% 50% 50% / 52% 46% 54% 48%"
  pill: "999px"
spacing:
  xs: "0.25rem"
  sm: "0.7rem"
  md: "1.4rem"
  lg: "2.6rem"
  xl: "clamp(4.5rem, 8vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.spectral-teal}"
    textColor: "#042422"
    rounded: "{rounded.paper-md}"
    padding: "0.65rem 1rem"
  button-secondary:
    backgroundColor: "{colors.carbon-sheet}"
    textColor: "{colors.bone-paper}"
    rounded: "{rounded.paper-md}"
    padding: "0.65rem 1rem"
  button-amber:
    backgroundColor: "{colors.signal-amber}"
    textColor: "#211604"
    rounded: "{rounded.paper-md}"
    padding: "0.85rem 1.25rem"
  paper-sheet:
    backgroundColor: "{colors.carbon-sheet}"
    textColor: "{colors.bone-paper}"
    rounded: "{rounded.paper-sm}"
    padding: "1.6rem 1.5rem 1.5rem"
  nav-ribbon:
    backgroundColor: "{colors.obsidian-night}"
    textColor: "{colors.mist-ink}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.45rem 0.35rem 0.9rem"
  code-window:
    backgroundColor: "#050e12"
    textColor: "#d5e0dc"
    rounded: "{rounded.paper-md}"
    padding: "1.5rem 1.6rem"
---

# Design System: Wraith Website

## Overview

**Creative North Star: "The Wraith's Cut-Paper Night Workshop"**

The landing page is a layered paper theatre built from the existing Wraith diorama: obsidian and carbon night, a deep-teal stream, spectral-teal cut edges, warm signal-amber lanterns and bone paper scraps. The Wraith sits at the loom turning tangled ribbons into tidy cards; the page borrows that material grammar everywhere — taped paper slips, overlapping deckled sheets, dashed thread paths, a rotating stamped seal and a jagged mountain-ridge footer — instead of using the centered hero, pill badge row and equal-card grid common to developer-tool sites.

Content is set as physical paper rather than rounded panels: overlapping sheets in the why triptych, a dark workbench code stage with index tabs, a terminal slab beside taped notes for quickstart, fanned polaroid prints for real screenshots, one open field-guide sheet for features and a drenched deep-teal lantern poster for the free-forever close. Every fact, command, screenshot, demo and link from the original site is preserved.

**Key Characteristics:**
- Night-workshop palette with one drenched deep-teal poster moment and amber lantern accents.
- Bricolage Grotesque display with ink-trap character, Space Grotesk body and IBM Plex Mono reserved for commands, code and data.
- Organic cut-paper shapes: soft uneven radii, washi-tape strips, wavy torn-paper section edges, blob portraits, dashed stream paths.
- Layered depth with neutral offset shadows and slight rotations, never glossy glass or colored neon halos.
- One authored entrance (hero copy and command slip rise in), scroll reveals using independent `translate`, a stroke-drawn pull-quote underline and a slowly rotating seal; all disabled for `prefers-reduced-motion`.

## Colors

Dark-first paper night with a committed deep-teal/signal-amber accent pair; the light theme becomes daytime cut paper and the free section stays a dark teal lantern poster in both themes.

### Primary
- **Spectral Teal** (#3ED9C6): primary action fill, focal links, marker strip behind the hero's second line, code keys and active tab. In light theme, links and focus use **Daylight Teal** (#06656A) for AA contrast.
- **Deep Teal Pool** (#087E83): wash inside the third why sheet and the drenched free-section ground.

### Secondary
- **Signal Amber** (#E7B35A): hero "scraper." word, tape strips, lantern glow, rotating seal, step accents and the free-section primary button. Light theme uses **Daylight Amber** (#8A5A0F) for amber text; amber fills stay #E7B35A.

### Neutral
- **Obsidian Night** (#070D10): body ground, code background family, footer base (#050B0E) and the floating navigation ribbon.
- **Carbon Sheet** (#102327): paper sheets, code window frame and secondary button fill; `--sheet-2` (#0C1C20) deepens the middle why sheet.
- **Bone Paper** (#F2F5F2): primary text on dark, the quickstart paper note, polaroid frames and button text on teal. Light theme uses **Daylight Paper** (#EDF3EF) as ground and **Daylight Ink** (#081215) as text.
- **Mist Ink** (#A6BDBA): secondary body text on dark surfaces. Light muted text is #456063.

### Named Rules
**The Lantern Rule.** Color is either paper, night, stream or lamp. Teal marks action and cut edges; amber marks warmth, attention and the free-forever seal. Never scatter a third hue.

**The Drenched Poster Rule.** The free-forever section stays a full-bleed deep-teal gradient with a lantern glow in both themes; it is the one place where color owns the whole surface.

## Typography

**Display Font:** Bricolage Grotesque (fallback Space Grotesk, sans-serif), self-hosted variable WOFF2, weights 200–800.
**Body Font:** Space Grotesk (fallback system sans), weights 300–700.
**Label / Code Font:** IBM Plex Mono (fallback ui-monospace), weights 400–500, reserved for code, commands, small ticket steps and data labels.

Bricolage's tight ink traps and irregular rhythm carry the headlines at very large scale; Space Grotesk keeps paragraphs calm and readable; Plex Mono is never used as a decorative technical costume outside real code, commands and labels.

### Hierarchy
- **Hero** (Bricolage Grotesque 800, clamp(2.7rem, 5.6vw, 5.4rem), line-height 0.93, tracking -0.05em, max 13ch): two-line thesis, with the second line sitting on a tilted torn teal strip.
- **Display** (Bricolage Grotesque 800, clamp(2.35rem, 4.7vw, 4.1rem), line-height 0.99, tracking -0.045em): section headings, alternating solid, amber-highlighted and outlined words.
- **Title** (Bricolage Grotesque 700, 1.1–1.42rem, tracking -0.02em): paper sheet headings, quickstart note titles, screenshot captions.
- **Body** (Space Grotesk 400, 0.88–1.02rem, line-height 1.62–1.68, measure 58–62ch): paragraphs and ledes; pull quote is Bricolage 700 at clamp(1.7rem, 3.8vw, 3.25rem) with line-height 1.3.
- **Label / Mono** (IBM Plex Mono 400, 0.75rem, tracking 0.13em uppercase): ticket steps, slip label, trust tags, nav-adjacent metadata and footer mono.

## Layout

The page is a single vertical scroll with a floating pill navigation ribbon fixed 0.7rem from the top and a 1180px content container. Sections are irregular, overlapping compositions rather than equal grids: hero is a 1.55fr / 0.72fr asymmetric split over a full-bleed diorama; why is a 3-column staggered overlap with rotations and negative pull; how-it-works is an editorial split head, a two-column dashed stream trail and a centered 960px workbench window; quickstart is a 1.06fr / 0.94fr terminal slab beside two tilted notes; demo fans three rotated prints; features uses one continuous three-column sheet with dashed dividers and staggered column offsets; free is a poster stack over a two-column body and 2×2 fact grid with a blob scene.

Breakpoints: 1280px (hide code annotations), 1100px (free stacks), 1040px (single-column split head, field guide, stacked feature columns), 960px (hero stacks text above diorama, why sheets center single-column, quickstart stacks, prints reset rotations), 900px (mobile navigation dropdown and drawer), 760px (mobile type scale, single-column trail and facts), 520px (compact header and sheet padding). Spacing rhythm uses 0.7–1.4rem inside groups and clamp(4.5rem, 8vw, 7rem) vertical section padding, with more space above a heading than below it. Anchor scrolling reserves 96px for the floating header.

## Elevation & Depth

Depth is cut-paper layering: neutral, soft offset shadows lift paper sheets, slips, prints and windows off the page, with slight rotations (−1.6° to +2.2°, tape −5° to +4°) selling the physical collage. No colored glow halos; the only chromatic light is the radial lantern glow in the free poster and the hero diorama art itself.

**Shadow Vocabulary**
- `--shadow-sheet` (`0 18px 34px rgba(0, 0, 0, 0.36), 0 2px 0 rgba(0, 0, 0, 0.22)` dark; light `0 18px 34px rgba(10, 17, 20, 0.12), 0 2px 0 rgba(10, 17, 20, 0.06)`): why sheets and quickstart notes.
- `.hero-slip` (`0 24px 48px rgba(0, 0, 0, 0.5)`): taped terminal slip over the diorama.
- `.code-showcase` (`0 30px 64px rgba(0, 0, 0, 0.52)`): workbench window.
- `.demo-frame` (`0 32px 64px rgba(0, 0, 0, 0.48)`): paper theatre video frame.
- `.shot-card` (`0 22px 42px rgba(0, 0, 0, 0.4)`): fanned screenshot prints; hover lifts to `0 30px 56px rgba(0, 0, 0, 0.5)`.
- `.field-guide` (`0 28px 60px rgba(0, 0, 0, 0.34)`): single feature sheet.

**The Paper Sheet Rule.** Every major content group sits on one physical sheet or directly on the night ground with a mark, never inside nested rounded cards.

## Shapes

Cut-paper organic geometry throughout: uneven paper-corner radii (`8px 16px 10px 18px / 16px 9px 18px 10px`, `12px 24px 14px 28px / 24px 12px 28px 14px`), blob medallions and portraits (`46% 54% 50% 50% / 52% 46% 54% 48%`), asymmetric rotated strips for the hero line, and full-width SVG torn/curved section edges plus a mountain-ridge footer silhouette. Washi tape is a 86×22px amber striped strip with dashed white side edges. Borders are 1px hairline at 20–36% mist opacity; feature columns use 1.5px dashed dividers; stream trails use dashed teal lines. Avoid clip-path polygons and glass as decoration.

## Components

**Primary and Secondary Buttons** — Cut-paper labels with uneven 12–16px radii, 44px minimum height, 0.65rem 1rem padding, Space Grotesk 600. Primary is spectral teal with dark ink and a neutral elevation shadow, lifting and rotating −1° on hover; secondary is carbon sheet with a line-strong border, turning teal on hover with +1° rotation. Large CTAs use 0.85rem 1.25rem padding. On the free poster primary becomes amber with dark text.

**Paper Slip / Command Box** — Dark terminal slip taped at the top with slight rotation; mono uppercase label, rounded code box with `user-select: all`, and a 44px copy button with Copied! / Copy failed feedback plus live-region announcement.

**Paper Sheet & Tape** — Carbon sheet with hairline border, deckled radius, `--shadow-sheet` and an amber washi-tape strip placed off-center. Used for the why triptych and quickstart notes; the paper note inverts to bone/white with dark ink.

**Navigation Ribbon** — Fixed floating pill, 58px min-height, translucent theme-tinted ground with 16px blur, logo chip, Space Grotesk links that tilt on hover, blob icon buttons (44px), GitHub/Star badge. Below 900px it collapses to a menu button and a rounded dropdown drawer with focus trap, Escape close and scroll lock.

**Code Window** — 960px workbench stage with an index-tab toolbar (active tab teal on dark), Plex Mono code panels, syntax tokens teal/amber/mist, copy button and hand-drawn dashed annotation arrows outside the frame. Tabs use roving tabindex, ArrowLeft/Right/Home/End.

**Screenshot Print** — Bone polaroid frame with uneven radius, dark browser bar, real Wraith screenshot, Bricolage caption; fanned at −2.2°/+1.4°/−1.2° with vertical offsets and hover-straighten.

**Rotating Seal** — 110–178px circular SVG textPath stamp reading MIT LICENSED · FREE FOREVER · NO PAID TIER around a dashed ring and asterisk; amber on the free poster, 28s linear rotation, disabled under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep the existing logo, hero-dark/hero-light diorama, real demo recording, real Turtle screenshots and all product facts and commands intact.
- **Do** use Bricolage Grotesque 800 for display, Space Grotesk for body and IBM Plex Mono only for code, commands and data labels.
- **Do** use neutral offset shadows (`0 18px 34px rgba(0, 0, 0, 0.36)`) and slight rotations for paper depth.
- **Do** keep body/background contrast ≥ 4.5:1 in both themes and large text ≥ 3:1.
- **Do** respect `prefers-reduced-motion` for reveals, the hero entrance, the scribble draw and the rotating seal.
- **Do** preserve 44px minimum targets, visible focus rings, skip link, semantic heading order and keyboard behavior for tabs and mobile nav.

### Don't:
- **Don't** reintroduce equal-size card grids, centered headline + badge rows or nested rounded panels.
- **Don't** add eyebrow/kicker labels above headings or numbered section markers outside true step order.
- **Don't** use colored glow halos, gradient text, decorative glass blur, hard offset shadows or emoji as icons.
- **Don't** advertise a paid tier, Pro edition, premium feature gate or invented customers/benchmarks.
- **Don't** replace IBM Plex Mono with a display monospace or Space Grotesk with a different body family.
