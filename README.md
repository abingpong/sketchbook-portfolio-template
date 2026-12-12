# Meyco Portfolio (Public Sanitized Version)

[English](#english) | [Bahasa Indonesia](#bahasa-indonesia)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fabingpong%2Fmeycoportofolio&project-name=meycoportofolio&repository-name=meycoportofolio)

> Note on privacy: This public repository contains only the sanitized website code and SVG placeholder assets. All private photos, real certificates, CV PDFs, and personal details were stripped before publishing, and `.gitignore` blocks image and PDF files inside `assets/` so private media is not pushed by accident.

## English

A static portfolio website in a pastel sketchbook style, written in plain HTML, CSS, and vanilla JavaScript with no build step or package manager required.

### What is inside

- Opening animation (`js/intro.js`) that flips through four sketchbook pages into the hero section once per session, with click or keyboard skip and a replay link in the footer.
- Hero portrait stack that cycles through three slides between the intro summary and highlights.
- Floating bookmark navigation dock on the right edge with washi tape styling and a mobile drawer.
- About section (`#about`) with a diagonal pencil sketch reveal on click, a typewriter quote, and count up numbers.
- Project switcher (`index.html`) paired with `projects.html`, where visitors can filter case studies by `All`, `Hardware & IoT`, and `Creative`.
- Scroll driven SVG rope timeline (`#journey`) and pinned certificate cards opening inside a native `<dialog>` lightbox (`#certificates`).
- Full width sidewalk along the footer (`js/cats.js`, `css/cats.css`) with five cartoon cats you can click to greet, hold to pet, or feed by clicking along the path.

### Project structure

```text
├── index.html
├── projects.html
├── vercel.json
├── css/
│   ├── styles.css
│   └── cats.css
├── js/
│   ├── intro.js
│   ├── main.js
│   └── cats.js
├── assets/
│   ├── photos/         # SVG placeholders (hero-1..3.svg, about-photo.svg, about-sketch.svg)
│   ├── certificates/   # SVG placeholders (cert-1..4.svg)
│   ├── icons/          # Tool and tech stack SVG icons
│   └── files/          # Sample resume (sample-resume.html)
├── docs/
│   └── DESIGN.md
└── LICENSE
```

### Local run and customization

Serve the folder with any static server:

```bash
python -m http.server 8080
```

Or `npx serve .` if you prefer Node.

To customize it with your own assets locally:

| Section | Files to edit | Notes |
| :--- | :--- | :--- |
| Copy, name, and email | `index.html`, `projects.html`, `js/intro.js`, `js/main.js` | Replace the placeholder text and `hello@example.com`. |
| Hero portraits | `assets/photos/`, `index.html` | Swap in transparent `.webp` cutouts (`700×997` recommended) and update `data-slides` and `<img>` tags. |
| About photo and sketch | `assets/photos/`, `js/main.js` | Use `900×600` images and point `aboutSketchSrc` in `js/main.js` to your sketch file. |
| Projects | `index.html`, `projects.html`, `js/main.js` | Edit the preview tabs and filterable cards. |
| Certificates and CV | `assets/certificates/`, `assets/files/` | Replace `cert-1..4.svg` and `sample-resume.html`. |

### Deploy to Vercel

Import `https://github.com/abingpong/meycoportofolio` in Vercel using the `Other` preset, and leave both Build Command and Output Directory empty. `vercel.json` handles rewriting `/projects` to `/projects.html`, security headers, and static asset caching.

---

## Bahasa Indonesia

Website portofolio statis bergaya buku sketsa pastel yang ditulis memakai HTML, CSS, dan JavaScript murni tanpa bundler atau `npm install`.

Repositori publik ini adalah versi bersih dari kode website tersebut. Foto pribadi, sertifikat asli, dan berkas CV sudah dihapus dan diganti placeholder SVG, sementara `.gitignore` ikut menahan file gambar dan PDF di folder `assets/` agar tidak ikut terunggah.

### Fitur utama

- Animasi pembuka buku sketsa empat halaman (`js/intro.js`) yang diputar sekali per sesi dan bisa dilewati lewat klik atau keyboard, serta tombol putar ulang di footer.
- Susunan foto utama yang berganti otomatis di antara ringkasan profil dan sorotan.
- Navigasi indeks buku sketsa mengambang di sisi kanan untuk desktop dan laci menu di ponsel.
- Bagian tentang saya (`#about`) dengan efek sapuan sketsa pensil diagonal saat diklik, teks ketik otomatis, dan hitungan angka.
- Pratinjau proyek 5 tab di `index.html` yang terhubung ke halaman arsip `projects.html` dengan filter `All`, `Hardware & IoT`, dan `Creative`.
- Linimasa tali SVG (`#journey`) yang terurai mengikuti scroll, serta bingkai sertifikat dengan modal `<dialog>` (`#certificates`).
- Trotoar interaktif selebar layar di bagian bawah (`js/cats.js`, `css/cats.css`) berisi lima kucing kartun yang bisa disapa, dielus, atau diberi camilan.

### Menjalankan secara lokal

Buka folder proyek lewat server statis apa pun:

```bash
python -m http.server 8080
```

Untuk mengganti teks, foto, sertifikat, atau daftar proyek dengan milik Anda sendiri di komputer lokal, ikuti daftar file pada tabel kustomisasi di bagian English di atas.

Spesifikasi visual dan warna ada di [docs/DESIGN.md](docs/DESIGN.md). Lisensi: MIT (lihat [LICENSE](LICENSE)).
