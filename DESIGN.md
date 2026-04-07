# Design Brief

## Direction

Retro Terminal — a nostalgic 1980s green-screen computer aesthetic for a minimalist portfolio hub, evoking early terminal interfaces with pure monospace typography and bright cyan text on near-black backgrounds.

## Tone

Brutalist, text-only, deliberately low-fi — every element is monospace; no images, colors, or gradients beyond cyan/green and dark grey; evokes nostalgia for early computing with zero decoration.

## Differentiation

Every UI element is ASCII-compatible and terminal-native: no rounded corners, no visual effects beyond glow and cursor animation, pure text hierarchy through scale and weight alone.

## Color Palette

| Token      | OKLCH         | Role                                      |
| ---------- | ------------- | ----------------------------------------- |
| background | 0.08 0 0      | Near-black screen, core terminal background |
| foreground | 0.85 0.15 179 | Bright cyan text, primary terminal output |
| card       | 0.12 0 0      | Darker frame for input areas                |
| primary    | 0.85 0.15 179 | Cyan accent for links and active states     |
| accent     | 0.85 0.15 179 | Bright cyan, sparingly for highlights       |
| muted      | 0.18 0 0      | Dark grey for secondary text and borders    |

## Typography

- Display: JetBrains Mono — all headings, hero text, ASCII art; fixed-width monospace enforces terminal grid
- Body: JetBrains Mono — all body text, labels, links; maintains grid-aligned consistency
- Scale: hero `text-4xl md:text-6xl font-mono tracking-wider`, h2 `text-2xl md:text-3xl font-mono`, label `text-xs font-mono uppercase tracking-widest`, body `text-sm md:text-base font-mono`

## Elevation & Depth

No box-shadows or traditional depth; instead use background color separation (black → dark grey → darker grey for nested sections) and border lines to define zones; optional subtle glow effect on interactive elements.

## Structural Zones

| Zone    | Background      | Border                     | Notes                                           |
| ------- | --------------- | -------------------------- | ----------------------------------------------- |
| Header  | 0.08 0 0 black  | none or subtle grid line   | Aligned to left edge, monospace logo/title      |
| Content | 0.08 0 0 black  | vertical grid lines (opt)  | ASCII art hero, then link blocks separated      |
| Footer  | 0.1 0 0 dark    | border-t grid pattern      | Footer text left-aligned, smaller monospace     |

## Spacing & Rhythm

Character-grid spacing: major sections 2–3 empty lines apart; content blocks use 1 empty line separation; micro-spacing aligns to monospace baseline (4px increments typical for 16px base); no centered layouts—all left-aligned to mimic terminal shell output.

## Component Patterns

- Buttons/Links: cyan text, no background, underline on hover, cursor pointer; `text-foreground hover:terminal-glow`
- Cards/Blocks: dark background, top-left border frame using `|` and `-` ASCII chars or thin SVG lines, optional glow
- Badges: cyan text, simple square brackets `[LABEL]` in monospace, no background

## Motion

- Entrance: staggered line-by-line animation from top-left (like text printing to terminal); 50–100ms per line
- Hover: cyan glow brightens, no transform; kept snappy (~100ms)
- Decorative: blinking cursor at end of hero text, optional scanline overlay at 2px spacing

## Constraints

- No rounded corners anywhere; `border-radius: 0`
- No color besides cyan, black, dark grey; no gradients
- Monospace font throughout — no exceptions
- Text-only layouts; no images or decorative SVG patterns
- Left-aligned, grid-based spacing to mimic terminal output

## Signature Detail

Blinking cursor animation at the end of the hero ASCII art — a single vertical bar `|` that fades in/out on 1s cycle, anchoring the retro terminal feel and drawing focus to the entry point.
