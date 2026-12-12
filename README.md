# Meyco Portfolio (Public Sanitized Version)

[English](#english) · [Bahasa Indonesia](#bahasa-indonesia)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fabingpong%2Fmeycoportofolio&project-name=meycoportofolio&repository-name=meycoportofolio)

> **Privacy & Sanitization Notice / Catatan Privasi:**  
> This is the **public sanitized code-only version** of the pastel sketchbook portfolio. All private personal photos, real certificates, CV PDFs, and personal details have been removed from both the files and Git history, replaced with safe SVG placeholders (`assets/photos/*.svg`, `assets/certificates/*.svg`, `assets/files/sample-resume.html`). `.gitignore` also blocks private `.webp`/`.png`/`.jpg`/`.pdf` media files from being pushed accidentally.

---

## English

### Overview

A zero-build personal portfolio website crafted in a **Cartoon Pink / Hand-Drawn Sketchbook Pastel** aesthetic — built with pure **HTML, CSS, and vanilla JavaScript** (`@abingpong`). Designed so anyone can run it locally or deploy it to Vercel without bundlers or `npm install`.

### Key Features

- **4-Leaf Sketchbook Intro (`js/intro.js`):** Book-cover stamp and multi-page cascade into the live hero (plays once per session, dismissible via click or keyboard, plus *Replay Intro* in the footer).
- **Frameless Auto-Switching Hero Triptych:** Centered portrait stack with gentle cross-dissolve flanked by summary and highlight columns.
- **Right-Side Sketchbook Index Navbar:** Vertical floating bookmark dock with washi-tape accent, pastel active indicators, and responsive mobile drawer.
- **Pencil Sketch Wipe & Typewriter (`#about`):** Diagonal `clip-path` pencil sketch reveal that dissolves into the final portrait (click to replay), paired with a zero-CLS typewriter quote and numeric count-up.
- **Interactive Blueprint Project Switcher + `projects.html`:** Compact 5-tab schematic preview linking to a filterable case-study archive (`All`, `Hardware & IoT`, `Creative`).
- **Scroll-Unrolling SVG Rope Timeline (`#journey`):** Responsive scroll-progress rope that unties each milestone entry sequentially.
- **Pinned Certificate Frames & `<dialog>` Lightbox (`#certificates`):** Native modal preview with keyboard and backdrop close support.
- **Full-Width Interactive Cat Sidewalk (`js/cats.js`, `css/cats.css`):** Edge-to-edge sidewalk with 5 interactive cartoon cats (click to greet, press & hold to pet, or click anywhere on the path to drop treats).

### Project Structure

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
│   ├── photos/                 # Safe SVG placeholders (hero-1..3.svg, about-photo.svg, about-sketch.svg)
│   ├── certificates/           # Safe SVG placeholders (cert-1..4.svg)
│   ├── icons/                  # Tool & tech stack SVG icons
│   └── files/                  # Sample resume (sample-resume.html)
├── docs/
│   └── DESIGN.md               # Visual system, color tokens, typography, and motion notes
└── LICENSE                     # MIT License
```

### Quick Start

Serve the root directory with any static HTTP server:

```bash
python -m http.server 8080
```

Or:

```bash
npx serve .
```

### Customization Guide (Replacing Placeholders Locally)

| What to Customize | Target Files | Notes |
| :--- | :--- | :--- |
| **Identity, Copy & Email** | `index.html`, `projects.html`, `js/intro.js`, `js/main.js` | Replace sample name, bio, timeline entries, and `hello@example.com`. |
| **Hero Portraits** | `assets/photos/`, `index.html` | Swap with transparent cutout `.webp` portraits (`700×997` recommended) and update `data-slides` / `<img>` `src`. |
| **About Photo & Sketch** | `assets/photos/`, `js/main.js` | Replace with `900×600` images and update `aboutSketchSrc` in `js/main.js`. |
| **Projects & Case Studies** | `index.html`, `projects.html`, `js/main.js` | Update schematic preview tabs and project cards (`All`, `Hardware & IoT`, `Creative`). |
| **Certificates & Resume** | `assets/certificates/`, `assets/files/` | Swap placeholder certificates and replace `sample-resume.html` with your PDF CV. |

### Deploy to Vercel

Import `https://github.com/abingpong/meycoportofolio` at [vercel.com/new](https://vercel.com/new) (or click **Deploy with Vercel** above):
- **Framework Preset:** `Other`
- **Build Command & Output Directory:** *(leave empty)*

`vercel.json` automatically configures `/projects` → `/projects.html`, security headers, and immutable asset caching.

---

## Bahasa Indonesia

### Gambaran Umum

Repositori ini adalah **versi publik yang sudah dibersihkan (sanitized)** dari website portofolio bergaya **Cartoon Pink / Hand-Drawn Sketchbook Pastel** — dibangun murni dengan **HTML, CSS, dan JavaScript tanpa langkah build** (`@abingpong`). Seluruh foto asli, sertifikat asli, CV PDF, dan data pribadi sengaja tidak disertakan (diganti placeholder SVG aman) dan diproteksi di `.gitignore` agar aman dipublikasikan.

### Fitur Utama

- **Intro Buku Sketsa 4 Lembar (`js/intro.js`):** Animasi buka sampul dan lembaran buku sketsa menuju hero (diputar sekali per sesi, bisa dilewati dengan klik/keyboard, serta tombol *Replay Intro* di footer).
- **Hero Triptych Otomatis:** Susunan foto utama di tengah dengan transisi silang lembut yang diapit ringkasan profil dan sorotan.
- **Navbar Indeks Buku Sketsa di Sisi Kanan:** Bookmark mengambang vertikal beraksen *washi-tape* dengan indikator aktif pastel serta laci navigasi responsif di ponsel.
- **Efek Sketsa Pensil & Typewriter (`#about`):** Sapuan diagonal `clip-path` dari sketsa pensil menuju foto utama (klik untuk putar ulang), dilengkapi efek ketik kutipan dan animasi hitung angka.
- **Switcher Proyek Blueprint + `projects.html`:** Pratinjau skematik 5 tab yang terhubung ke halaman arsip studi kasus dengan filter kategori (`All`, `Hardware & IoT`, `Creative`).
- **Linimasa Tali SVG (`#journey`):** Tali linimasa yang terurai mengikuti progres gulir (*scroll*) secara berurutan.
- **Bingkai Sertifikat & Lightbox `<dialog>` (`#certificates`):** Pratinjau sertifikat dalam modal native yang mendukung navigasi keyboard dan klik latar.
- **Trotoar Kucing Interaktif (`js/cats.js`, `css/cats.css`):** Trotoar selebar layar dengan 5 kucing kartun interaktif (klik untuk menyapa, tekan & tahan untuk mengelus, atau klik jalur trotoar untuk menjatuhkan camilan).

### Menjalankan Secara Lokal & Kustomisasi

Tidak memerlukan `npm install` maupun bundler — buka folder repositori melalui server statis apa pun:

```bash
python -m http.server 8080
```

Untuk mengganti placeholder menjadi aset milik sendiri secara lokal (atau untuk deployment privat), lihat tabel pemetaan file pada bagian [Customization Guide](#customization-guide-replacing-placeholders-locally) di atas. File `.gitignore` secara bawaan menahan file `.webp`, `.png`, `.jpg`, `.jpeg`, dan `.pdf` di folder `assets/photos/`, `assets/certificates/`, serta `assets/files/` agar tidak ikut ter-push ke repositori publik.

---

## Documentation & License

- Design specifications / Spesifikasi desain: [docs/DESIGN.md](docs/DESIGN.md)
- License: MIT © 2026 [@abingpong](https://github.com/abingpong) — see [LICENSE](LICENSE).
