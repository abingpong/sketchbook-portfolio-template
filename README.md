# Pastel Sketchbook Portfolio Template

An open-source, zero-build personal portfolio template in a **Cartoon Pink / Hand-Drawn Sketchbook Pastel** aesthetic — built with pure **HTML, CSS, and vanilla JavaScript** (`@abingpong`).

> **Note:** Originally crafted as a custom personal website and open-sourced strictly as reusable template code with sample SVG placeholders (all personal photos, CVs, and real records omitted).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fabingpong%2Fsketchbook-portfolio-template&project-name=sketchbook-portfolio&repository-name=sketchbook-portfolio)

---

## Features

- **4-Leaf Sketchbook Intro (`js/intro.js`):** Smooth book-cover stamp & multi-page cascade into the live hero (plays once per session, dismissible via click or keyboard, plus *Replay Intro* in footer).
- **Frameless Auto-Switching Hero Triptych:** Centered portrait stack with gentle cross-dissolve flanked by summary & highlight columns.
- **Right-Side Sketchbook Index Navbar:** Vertical floating bookmark dock with washi-tape accent, pastel active indicators, and responsive mobile drawer.
- **Pencil Sketch Wipe & Typewriter (`#about`):** Diagonal `clip-path` pencil sketch reveal that dissolves into the final portrait (click to replay), paired with a zero-CLS typewriter quote and numeric count-up.
- **Interactive Blueprint Project Switcher + `projects.html`:** Compact 5-tab schematic preview linking to a filterable case-study archive (`All`, `Hardware & IoT`, `Creative`).
- **Scroll-Unrolling SVG Rope Timeline (`#journey`):** Responsive scroll-progress rope that unties each milestone entry sequentially.
- **Pinned Certificate Frames & `<dialog>` Lightbox (`#certificates`):** Native modal preview with keyboard & backdrop close support.
- **Full-Width Interactive Cat Sidewalk (`js/cats.js`, `css/cats.css`):** Edge-to-edge sidewalk with 5 interactive cartoon cats (click to greet, press & hold to pet, or click anywhere on the path to drop treats).

---

## Quick Start & Customization

No bundler or `npm install` required — open `index.html` with any static server:

```bash
python -m http.server 8080
```

### Replace Sample Placeholders with Your Own Data

1. **Identity & Copy:** Update your name, bio, timeline entries, and email (`hello@example.com`) inside `index.html`, `projects.html`, `js/intro.js`, and `js/main.js`.
2. **Hero & About Portraits (`assets/photos/`):**
   - Replace `hero-1.svg`, `hero-2.svg`, `hero-3.svg` with transparent cutout `.webp` portraits (`700×997` recommended) and update `data-slides` / `<img>` `src` in `index.html`.
   - Replace `about-photo.svg` and `about-sketch.svg` (`900×600`) and point `aboutSketchSrc` in `js/main.js` to your sketch file.
3. **Certificates & Resume (`assets/certificates/`, `assets/files/`):** Swap `cert-1.svg`–`cert-4.svg` and `sample-resume.html` with your own certificate images and PDF CV.

---

## Deploy to Vercel

Click **Deploy with Vercel** above to clone directly into **your own Vercel account**, or import `https://github.com/abingpong/sketchbook-portfolio-template` at [vercel.com/new](https://vercel.com/new):

- **Framework Preset:** `Other`
- **Build Command:** *(leave empty)*
- **Output Directory:** *(leave empty)*

`vercel.json` automatically configures `/projects` → `/projects.html`, security headers, and immutable asset caching.

---

## License

MIT © 2026 [@abingpong](https://github.com/abingpong) — see [LICENSE](LICENSE).
