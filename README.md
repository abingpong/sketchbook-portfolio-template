# Pastel Sketchbook Portfolio Template

An open-source, zero-build personal portfolio template in a **Cartoon Pink / Hand-Drawn Sketchbook Pastel** aesthetic — built with pure **HTML, CSS, and vanilla JavaScript** (`@abingpong`).

> **Note:** Originally crafted as a custom personal website and open-sourced strictly as reusable template code with sample SVG placeholders (all personal photos, CVs, and real records omitted).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fabingpong%2Fsketchbook-portfolio-template&project-name=sketchbook-portfolio&repository-name=sketchbook-portfolio)

---

## Overview

This template is designed for students, makers, engineers, or creatives who want a tactile sketchbook-inspired portfolio without any bundler, framework, or `npm install` overhead. Every interactive section runs directly in the browser using semantic HTML, CSS variables, and lightweight vanilla JavaScript.

---

## Key Features

- **4-Leaf Sketchbook Intro (`js/intro.js`):** Smooth book-cover stamp and multi-page cascade into the live hero (plays once per session, dismissible via click or keyboard, plus *Replay Intro* in the footer).
- **Frameless Auto-Switching Hero Triptych:** Centered portrait stack with gentle cross-dissolve flanked by summary and highlight columns.
- **Right-Side Sketchbook Index Navbar:** Vertical floating bookmark dock with washi-tape accent, pastel active indicators, and responsive mobile drawer.
- **Pencil Sketch Wipe & Typewriter (`#about`):** Diagonal `clip-path` pencil sketch reveal that dissolves into the final portrait (click to replay), paired with a zero-CLS typewriter quote and numeric count-up.
- **Interactive Blueprint Project Switcher + `projects.html`:** Compact 5-tab schematic preview linking to a filterable case-study archive (`All`, `Hardware & IoT`, `Creative`).
- **Scroll-Unrolling SVG Rope Timeline (`#journey`):** Responsive scroll-progress rope that unties each milestone entry sequentially.
- **Pinned Certificate Frames & `<dialog>` Lightbox (`#certificates`):** Native modal preview with keyboard and backdrop close support.
- **Full-Width Interactive Cat Sidewalk (`js/cats.js`, `css/cats.css`):** Edge-to-edge sidewalk with 5 interactive cartoon cats (click to greet, press & hold to pet, or click anywhere on the path to drop treats).

---

## Project Structure

```text
├── index.html                  # Main landing page & interactive portfolio sections
├── projects.html               # Filterable case-study archive page (/projects)
├── vercel.json                 # Rewrite /projects -> /projects.html, security & cache headers
├── css/
│   ├── styles.css              # Core layout, pastel tokens, intro, hero, timeline, modals
│   └── cats.css                # Interactive cat sidewalk styling & animations
├── js/
│   ├── intro.js                # 4-leaf sketchbook intro animation & session state
│   ├── main.js                 # Hero switcher, about sketch wipe, projects, rope timeline, lightbox
│   └── cats.js                 # Cat behaviors, petting interactions, and treat drops
├── assets/
│   ├── photos/                 # Sample hero-1..3.svg, about-photo.svg, about-sketch.svg
│   ├── certificates/           # Sample cert-1..4.svg placeholders
│   ├── icons/                  # Tool & tech stack SVG icons
│   └── files/                  # Sample resume (sample-resume.html)
├── docs/
│   └── DESIGN.md               # Visual system, color tokens, typography, and motion notes
└── LICENSE                     # MIT License
```

---

## Quick Start

No bundler or `npm install` required — serve the root directory with any static HTTP server:

```bash
python -m http.server 8080
```

Or using Node.js / VS Code:

```bash
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Customization Guide

| What to Customize | Target Files | Notes |
| :--- | :--- | :--- |
| **Identity, Copy & Email** | `index.html`, `projects.html`, `js/intro.js`, `js/main.js` | Replace sample name, bio, timeline entries, and `hello@example.com`. |
| **Hero Portraits** | `assets/photos/hero-1.svg`–`hero-3.svg`, `index.html` | Swap with transparent cutout `.webp` portraits (`700×997` recommended) and update `data-slides` / `<img>` `src`. |
| **About Photo & Sketch** | `assets/photos/about-photo.svg`, `about-sketch.svg`, `js/main.js` | Replace with `900×600` images and point `aboutSketchSrc` in `js/main.js` to your sketch file. |
| **Projects & Case Studies** | `index.html`, `projects.html`, `js/main.js` | Update schematic preview tabs and project cards (`All`, `Hardware & IoT`, `Creative`). |
| **Certificates & Resume** | `assets/certificates/cert-1.svg`–`cert-4.svg`, `assets/files/` | Swap placeholder certificates and replace `sample-resume.html` with your PDF CV. |
| **Palette & Typography** | `css/styles.css`, `docs/DESIGN.md` | Adjust CSS custom properties while keeping the sketchbook aesthetic consistent. |

---

## Deploy to Vercel

Click **Deploy with Vercel** above to clone directly into **your own Vercel account**, or import `https://github.com/abingpong/sketchbook-portfolio-template` at [vercel.com/new](https://vercel.com/new):

- **Framework Preset:** `Other`
- **Build Command:** *(leave empty)*
- **Output Directory:** *(leave empty)*

`vercel.json` automatically configures `/projects` → `/projects.html`, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), and immutable caching for `/assets/`.

---

## Documentation & License

- Design specifications: [docs/DESIGN.md](docs/DESIGN.md)
- License: MIT © 2026 [@abingpong](https://github.com/abingpong) — see [LICENSE](LICENSE).
