# Gemini prompt — Wraith hero visual

Use this prompt with Gemini's image-generation model to create a wide hero
illustration for the Wraith website. The reference direction is a River-style
handcrafted paper-craft diorama landscape: original Wraith scene and palette, not
a copy of River's art.

## Primary prompt (dark hero)

> Create a wide panoramic handcrafted paper-cut diorama illustration for **Wraith**, a self-hosted, MCP-first web-collection tool for developers. Style: a miniature layered paper theatre set — matte cut-paper textures, visible fine paper edges, soft raking studio light, delicate shadows between depth layers, gentle print grain, deep atmospheric perspective. Sophisticated, calm, crafted and a little mysterious; not glossy 3D, not flat vector clip-art, not generic neon cyberpunk.
>
> **Scene:** A moonlit valley made of stacked sheets of deep obsidian, carbon and midnight-teal paper. In the middle distance, layered paper mountains fade into soft mist. A luminous teal stream of data winds from the mountains through the valley. Along its banks sit tiny paper houses built from neat stacks of browser cards and document sheets, a few windows glowing warm amber. On a small rise, a friendly shrouded Wraith spirit — a simple cloaked silhouette with two gentle glowing teal eyes, curious rather than scary — works a tiny paper loom/waterwheel that weaves tangled paper ribbons into tidy alphabetical cards. Three translucent onion-ring arches along the stream suggest anonymous Tor relays. Downstream, a small origami boat carries a sealed envelope toward a paper signal-lantern/webhook tower on the far bank, where a warm amber beacon glows. Tiny paper constellation nodes connect the sky like a network. Near the path rest a small paper compass and a few stacked CSV/JSON sheets.
>
> **Palette:** 80% obsidian `#0a1114`, carbon `#142126` and deep teal `#087e83`; 10% bright teal glow `#3ed9c6`; 10% warm amber `#e7b35a` and bone white `#f2f5f2` highlights; misty sage `#9fb6b4` for atmospheric layers. Teal rim light from the stream, warm amber pools from windows and the lantern.
>
> **Composition:** ultra-wide 16:9 or 21:9 hero banner. Horizon in the lower third. The winding stream leads the eye from the lower left/right toward the center. Keep the upper third and center-top calm, dark and uncluttered for a headline text overlay. Main Wraith figure and loom in the lower-left/center, lantern tower on the lower-right. Leave generous safe margins from all edges. No text, no letters, no numbers, no logos, no watermarks, no browser chrome labels, no fake writing — only abstract paper shapes, subtle glows and tiny symbolic details.

## Light-mode variant prompt

> Using the same original Wraith paper-craft diorama scene, composition and negative space, render a **daytime light-mode** version: pale mist and sage paper sky, bone-white paper clouds, layered pale-teal mountains, soft turquoise stream, warm amber lantern/windows, deep teal shadows for depth. Keep the upper third calm and light for dark headline text. Same matte cut-paper texture, layered shadows and miniature theatre-set lighting. No text, letters, logos, watermarks or browser labels.

## Generation tips

- Ask for **2 versions**: one dark primary hero and one light daytime variant, both 16:9 or 21:9, high resolution (at least 2560 px wide).
- Request **no text** in the image; all headlines, navigation and buttons are live HTML on the website.
- Keep the headline safe area (top third, centered) free of busy detail.
- If a generation drifts too glossy or sci-fi, add: “more matte paper grain, more miniature paper-craft shadows, less neon, less 3D render”.
- Export the final assets as WebP (`assets/brand/hero-dark.webp` and `assets/brand/hero-light.webp`) and wire them into `.hero-art` with `prefers-color-scheme` / `[data-theme]` art direction.
