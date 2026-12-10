# Design System — Cartoon Pink / Hand-Drawn Sketchbook

## 1. Aesthetic Direction & Signature
- **World**: **Sketchbook Pink Pastel (Open Editorial)** — natural smooth scroll + damped GPU parallax across blush-pink dot-grid paper (`#FFF0F5`), warm cream (`#FFFDF7`), and soft rose (`#FFE7F0`) chapters with bold cocoa-plum hand-inked accents (`#2C1620`), frameless center auto-switching cutout Hero (`hero-1..3.webp`), real pencil-sketch (`ceo-sketch.webp`) to photo transition in `#about` with typewriter bio, official brand logos in `#skills`, compact interactive blueprint switcher in `#projects` linked to dedicated `projects.html`, scroll-unrolling rope timeline in `#journey`, pinned Certificates, and open asymmetric Contact sign-off.
- **Opening Ritual**: Smooth ~2.75s **Multi-Page Sketchbook Flip + Cat Paw Stamp** intro (`js/intro.js`) flipping 4 layered sketchbook leaves sequentially (`rotateY` on left spiral spine with crease shading), playing once per session (`sessionStorage`), with `Skip Intro`, `Esc`/click skip, `Replay Intro` in the footer, and zero scroll-lock without JS or under `prefers-reduced-motion`.
- **Parallax Scroll & Animations**: Damped self-stopping `rAF` GPU parallax (`--py` CSS custom property) across sections without stiff scroll-snap, `clip-path` pencil sketch wipe directly on `ceo.webp`, and scroll-driven SVG `stroke-dashoffset` rope unrolling down `#journey`.
- **Signature Move**: 5 chunky-inked cartoon vector cats (**Mochi**, **Boba**, **Berry**, **Butter**, **Oreo**) roaming **full-width edge-to-edge (0% to 100%)** along the footer sidewalk, plus Hero buddy **Mochi** — responding to clicks, press-and-hold petting, `Drop Treat`, and clicking directly anywhere on the sidewalk.

## 2. Color Tokens (`css/styles.css`)
| Token | Hex | Role & Contrast Notes |
|---|---|---|
| `--paper` | `#FFF0F5` | Pastel pink dot-grid sketchbook background |
| `--paper-cream` | `#FFFDF7` | Comic sheets, polaroids, stickers, dialog |
| `--pink-soft` | `#FFD6E5` | Blush stickers, tags, photo stage gradient |
| `--pink-pop` | `#FF6B9F` | Decorative hearts, doodle underlines, timeline dots |
| `--berry` | `#B81D56` | Primary CTA & accent ink (`6.4:1` with `#FFFFFF`) |
| `--butter` | `#FFE58F` | Comic buttons, sticky notes, highlights (`13.8:1` with `--ink`) |
| `--mint` | `#C6F3DF` | Sidewalk meadow, GPA & status stickers (`9.7:1` with `--mint-ink`) |
| `--ink` | `#2C1620` | Bold cocoa-plum cartoon ink (`> 14:1` on `--paper` / `--paper-cream`) |
| `--ink-soft` | `#5C3B49` | Pencil-plum secondary text (`7.5:1` on `--paper-cream`) |

## 3. Typography & Craft Rules
- **Display**: `'Shantell Sans', 'Comic Sans MS', cursive, sans-serif` (weights `600`, `700`, `800`, `text-wrap: balance`).
- **Body**: `'Balsamiq Sans', ui-rounded, sans-serif` (weights `400`, `700`, `line-height: 1.7`, `max-width: 64ch`, `text-wrap: pretty`, `tabular-nums` on GPA/dates).
- Zero OS emojis in markup/UI (100% authored cartoon SVGs); all interactive targets `>= 44px`; tilts reset cleanly on narrow screens (`<= 640px`).
