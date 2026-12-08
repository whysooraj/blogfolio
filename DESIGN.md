# Design System: Blogfolio (whysooraj)

## 1. Visual Theme & Atmosphere

- **Atmosphere:** Developer Journal & Retrospective Sandbox
- **Density:** Daily App Balanced (5/10) - High legible density for long-form technical writing and project cards without feeling overcrowded.
- **Variance:** Offset Asymmetric (6/10) - Controlled hero split with left-aligned typographic anchor and right-anchored retro avatar, avoiding generic centered collapses.
- **Motion:** Fluid CSS (4/10) - Restrained micro-interactions with smooth transition bezier curves, subtle hover zooms on media, and hardware-accelerated transforms.

## 2. Color Palette & Roles

- **Zinc Dark Base** (`#09090b` / `--surface-solid`) - Primary background and canvas anchor.
- **Zinc Elevated Panel** (`#18181b` / `--surface-panel`) - Card and container surface.
- **Zinc Subdued Item** (`#27272a` / `--border-zinc`) - Structural border hairline lines and subtle separators.
- **High-Contrast Text** (`#ededed` / `--fg-color`) - Primary readable body copy and headline text.
- **Muted Steel** (`#a1a1aa` / `--fg-muted`) - Secondary metadata, timestamps, and tags.
- **Signal Emerald Accent** (`#22c55e` / `hsl(142, 71%, 45%)`) - Single cohesive brand accent shared across whysooraj's portfolio and blogfolio for active links, highlights, and focus indicators.

## 3. Typography Rules

- **Display & Headlines:** Track-tight typographic scale (`tracking-tight`), crisp hierarchy through weight and high contrast.
- **Body:** Relaxed leading (`leading-relaxed`), max 65ch readable line-length constraint for editorial and tech prose.
- **Mono:** Monospace tabular numbers (`tabular-nums`, `font-mono`) for dates, timestamps, code blocks, and system stats.
- **Banned:** `Inter`, generic AI system fallbacks in creative displays, gradient text on headers, and serif fonts in software dashboards.

## 4. Component Stylings

- **Cards:** Subtle 8px border radius (`rounded-lg`), 1px hairline zinc borders (`#27272a`), no gratuitous neon glow drops.
- **Buttons & Pills:** Flat, tactile active response, pill radius (`9999px`) on tag filters, clear focus-visible outlines.
- **Code Blocks:** High-contrast syntax container with dedicated title headers and overflow scrolling.
- **Media & Banners:** Full-bleed card integration, 7px inner top radius matching 8px parent card boundary, subtle hover scaling (1.02x).
- **Empty States:** Composed dashed border containers with clear guidance text.

## 5. Layout Principles

- Full viewport hero wrapper bound with modern dynamic viewport height (`min-h-[calc(100dvh-3.75rem)]`).
- Single max-width desktop container (`1150px`) preventing horizontal drift.
- Left-aligned typography hierarchy preserved across mobile and desktop breakpoints (no center-aligned collapse).
- Responsive grid collapse from multi-column masonry to clean single column on mobile (< 768px).

## 6. Motion & Interaction

- Restrained micro-interactions on links and pills (`150ms ease-out`).
- Image hover feedback limited to `transform: scale(1.02)` and filter transitions; zero geometry re-layout.
- No heavy physics engines; pure hardware-accelerated CSS properties (`transform`, `opacity`).

## 7. Anti-Patterns (Banned)

- No purple/indigo neon gradient glows.
- No gratuitous glassmorphism blur overlays.
- No generic centered hero collapse on mobile.
- No pure black (`#000000`) card backgrounds without border contrast.
- No decorative AI cards soup or fake system metric counters.
- No arbitrary inconsistent border-radius mixtures.
