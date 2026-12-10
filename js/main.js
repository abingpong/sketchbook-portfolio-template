// Portfolio UI interactions: navigation, scroll-spy, frameless auto-switching hero portrait,
// project filters, certificate preview dialog, and one-click email copy.
(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const brandLink = document.querySelector('.navbar .brand');
  const allNavLinks = Array.from(navLinks ? navLinks.querySelectorAll('a') : []);
  const navItems = allNavLinks.filter((link) => (link.getAttribute('href') || '').startsWith('#'));

  function setMenuOpen(open) {
    if (!navToggle || !navLinks) return;
    navLinks.classList.toggle('is-open', open);
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const next = !navLinks.classList.contains('is-open');
      setMenuOpen(next);
      if (next && allNavLinks[0]) allNavLinks[0].focus();
    });

    allNavLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navLinks.classList.contains('is-open') &&
        !navLinks.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // Scroll-spy covering #home and main sections on the right-edge Sketchbook Index Navbar
  const spyTargets = ['#home', '#about', '#skills', '#projects', '#journey', '#certificates', '#contact']
    .map((sel) => document.querySelector(sel))
    .filter(Boolean);

  function setActiveNav(id) {
    if (brandLink && spyTargets.length) {
      const homeActive = id === 'home';
      brandLink.classList.toggle('is-active', homeActive);
      if (homeActive) {
        brandLink.setAttribute('aria-current', 'location');
      } else {
        brandLink.removeAttribute('aria-current');
      }
    }
    navItems.forEach((link) => {
      const active = id !== 'home' && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && spyTargets.length) {
    const visibleMap = new Map();
    const pickActiveSection = () => {
      if (window.scrollY < 100) {
        setActiveNav('home');
        return;
      }
      let bestId = '';
      let bestRatio = 0;
      visibleMap.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });
      if (bestId) setActiveNav(bestId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        pickActiveSection();
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0, 0.15, 0.4, 0.7] }
    );
    spyTargets.forEach((sec) => observer.observe(sec));
    window.addEventListener('scroll', () => {
      if (window.scrollY < 100) setActiveNav('home');
    }, { passive: true });
    pickActiveSection();
  }

  // Hero frameless auto-switching portrait (zero controls, pre-decoded smooth cross-dissolve)
  const portraitStage = document.getElementById('heroPortraitStage');
  if (portraitStage && !prefersReducedMotion) {
    const firstSlide = portraitStage.querySelector('.hero-slide');
    const firstSrc = firstSlide ? firstSlide.getAttribute('src') : '';
    const slideSources = (portraitStage.dataset.slides || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    slideSources.forEach((src) => {
      if (src === firstSrc) return;
      const img = document.createElement('img');
      img.className = 'hero-slide';
      img.src = src;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.width = 700;
      img.height = 997;
      portraitStage.appendChild(img);
    });
  }

  const heroSlides = portraitStage ? Array.from(portraitStage.querySelectorAll('.hero-slide')) : [];

  if (portraitStage && heroSlides.length > 1) {
    let activeSlide = 0;
    let autoTimer = null;

    heroSlides.forEach((slide) => {
      if (typeof slide.decode === 'function') {
        slide.decode().catch(() => {});
      }
    });

    function advanceSlide() {
      const current = heroSlides[activeSlide];
      const nextIndex = (activeSlide + 1) % heroSlides.length;
      const next = heroSlides[nextIndex];
      if (!current || !next || current === next) return;

      current.classList.remove('is-active');
      current.classList.add('is-leaving');
      next.classList.remove('is-leaving');
      next.classList.add('is-active');
      activeSlide = nextIndex;

      setTimeout(() => {
        current.classList.remove('is-leaving');
      }, 700);
    }

    function stopAutoSlides() {
      clearInterval(autoTimer);
      autoTimer = null;
    }

    function startAutoSlides() {
      stopAutoSlides();
      if (prefersReducedMotion || document.hidden) return;
      autoTimer = setInterval(advanceSlide, 3800);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAutoSlides();
      else startAutoSlides();
    });

    if (document.documentElement.classList.contains('intro-pending')) {
      window.addEventListener('sketchbook:intro-done', startAutoSlides, { once: true });
    } else {
      startAutoSlides();
    }
  }

  // Silky damped GPU-accelerated parallax engine (self-stopping rAF, 0 CPU when idle)
  function initParallax() {
    if (prefersReducedMotion) return;
    const sections = Array.from(document.querySelectorAll('.parallax-section')).map((section) => ({
      section,
      items: Array.from(section.querySelectorAll('[data-parallax]')).map((el) => ({
        el,
        speed: parseFloat(el.dataset.parallax) || 0,
        maxShift: el.classList.contains('parallax-doodle') || el.classList.contains('doodle-sparkle') ? 54 : 24,
        current: 0,
        target: 0
      }))
    })).filter((group) => group.items.length > 0);
    if (!sections.length) return;

    let rafId = null;

    function computeTargets() {
      const vh = window.innerHeight || 900;
      const scaleFactor = window.innerWidth <= 960 ? 0.45 : 1;

      for (let i = 0; i < sections.length; i += 1) {
        const group = sections[i];
        const rect = group.section.getBoundingClientRect();
        if (rect.bottom < -0.45 * vh || rect.top > 1.45 * vh) continue;

        const rawProgress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const progress = Math.max(-1.2, Math.min(1.2, rawProgress));

        for (let j = 0; j < group.items.length; j += 1) {
          const item = group.items[j];
          const offset = progress * item.speed * 180 * scaleFactor;
          item.target = Math.max(-item.maxShift, Math.min(item.maxShift, offset));
        }
      }
    }

    function stepParallax() {
      rafId = null;
      let maxDelta = 0;

      for (let i = 0; i < sections.length; i += 1) {
        const items = sections[i].items;
        for (let j = 0; j < items.length; j += 1) {
          const item = items[j];
          const delta = item.target - item.current;
          if (Math.abs(delta) > 0.05) {
            item.current += delta * 0.16;
            if (Math.abs(delta) > maxDelta) maxDelta = Math.abs(delta);
            item.el.style.setProperty('--py', `${item.current.toFixed(2)}px`);
          } else if (item.current !== item.target) {
            item.current = item.target;
            item.el.style.setProperty('--py', `${item.current.toFixed(2)}px`);
          }
        }
      }

      if (maxDelta >= 0.12) {
        rafId = requestAnimationFrame(stepParallax);
      }
    }

    function requestParallax() {
      computeTargets();
      if (!rafId) {
        rafId = requestAnimationFrame(stepParallax);
      }
    }

    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax, { passive: true });
    window.addEventListener('sketchbook:intro-done', requestParallax, { once: true });
    computeTargets();
    stepParallax();
  }

  initParallax();

  // Preload placeholder pencil sketch softly so #about reveals smoothly
  const aboutSketchSrc = 'assets/photos/about-sketch.svg';
  if (!prefersReducedMotion && document.getElementById('aboutPhotoFigure')) {
    const sketchPreload = new Image();
    sketchPreload.src = aboutSketchSrc;
  }

  // ================= REAL-PHOTO PENCIL SKETCH, TYPEWRITER & SECTION ANIMATIONS =================
  function playAboutSketch(figureEl) {
    if (!figureEl || prefersReducedMotion || figureEl.dataset.sketchBusy === '1') return;
    figureEl.dataset.sketchBusy = '1';

    const existing = figureEl.querySelector('.sketch-draw-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.className = 'sketch-draw-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    const sketchImg = document.createElement('img');
    sketchImg.className = 'sketch-photo-img';
    sketchImg.src = aboutSketchSrc;
    sketchImg.alt = '';

    const pencil = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    pencil.setAttribute('class', 'sketch-pencil');
    pencil.setAttribute('viewBox', '0 0 48 48');
    pencil.setAttribute('width', '46');
    pencil.setAttribute('height', '46');
    pencil.innerHTML = `
      <path d="M10 38 L14 26 L33 7 C35 5 39 5 41 7 C43 9 43 13 41 15 L22 34 Z" fill="#FF8BB6" stroke="#2C1620" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M29 11 L37 19" stroke="#2C1620" stroke-width="2.4"/>
      <path d="M10 38 L14 26 L22 34 Z" fill="#FFE58F" stroke="#2C1620" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="11" cy="37" r="2.2" fill="#2C1620"/>
    `;

    overlay.append(sketchImg, pencil);

    const tape = figureEl.querySelector('.washi-tape');
    if (tape) {
      tape.insertAdjacentElement('afterend', overlay);
    } else {
      figureEl.prepend(overlay);
    }

    const startWipe = () => {
      requestAnimationFrame(() => {
        overlay.classList.add('is-sketching');
      });
      setTimeout(() => {
        overlay.classList.add('is-revealing');
      }, 1550);
      setTimeout(() => {
        overlay.remove();
        delete figureEl.dataset.sketchBusy;
      }, 2450);
    };

    if (typeof sketchImg.decode === 'function') {
      sketchImg.decode().then(startWipe).catch(startWipe);
    } else {
      startWipe();
    }
  }

  function tokenizeRichElement(el, mode) {
    const tokens = [];
    el.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const clean = node.textContent.replace(/\s+/g, ' ');
        if (!clean) return;
        const parts = mode === 'words' ? (clean.match(/\s*\S+\s*/g) || [clean]) : Array.from(clean);
        parts.forEach((part) => tokens.push({ text: part, tag: null }));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const tagName = node.tagName.toLowerCase();
        const clean = node.textContent.replace(/\s+/g, ' ');
        const parts = mode === 'words' ? (clean.match(/\s*\S+\s*/g) || [clean]) : Array.from(clean);
        parts.forEach((part) => tokens.push({ text: part, tag: tagName }));
      }
    });
    return tokens;
  }

  function renderTokenSlice(container, tokens, count, withCaret) {
    container.textContent = '';
    let activeTag = null;
    let activeEl = null;

    for (let i = 0; i < count; i += 1) {
      const tok = tokens[i];
      if (tok.tag) {
        if (!activeEl || activeTag !== tok.tag) {
          activeEl = document.createElement(tok.tag);
          activeTag = tok.tag;
          container.appendChild(activeEl);
        }
        activeEl.appendChild(document.createTextNode(tok.text));
      } else {
        activeEl = null;
        activeTag = null;
        container.appendChild(document.createTextNode(tok.text));
      }
    }

    if (withCaret) {
      const caret = document.createElement('span');
      caret.className = 'type-caret';
      caret.setAttribute('aria-hidden', 'true');
      container.appendChild(caret);
    }
  }

  function typewriteRich(el, mode, stepMs, lingerCaretMs = 0) {
    if (!el) return Promise.resolve();
    const originalHTML = el.innerHTML;
    const plainText = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', plainText);

    const lockedH = Math.ceil(el.getBoundingClientRect().height);
    if (lockedH > 0) el.style.minHeight = `${lockedH}px`;

    const tokens = tokenizeRichElement(el, mode);
    if (!tokens.length) {
      el.style.minHeight = '';
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      let count = 0;
      const timer = setInterval(() => {
        count += 1;
        renderTokenSlice(el, tokens, count, true);
        if (count >= tokens.length) {
          clearInterval(timer);
          el.innerHTML = originalHTML;
          el.style.minHeight = '';
          if (lingerCaretMs > 0) {
            const caret = document.createElement('span');
            caret.className = 'type-caret';
            caret.setAttribute('aria-hidden', 'true');
            el.appendChild(caret);
            setTimeout(() => caret.remove(), lingerCaretMs);
          }
          resolve();
        }
      }, stepMs);
    });
  }

  function animateCountUp(ddEl) {
    const target = parseFloat(ddEl.dataset.countTarget || '');
    if (Number.isNaN(target)) return;
    const decimals = parseInt(ddEl.dataset.countDecimals || '0', 10);
    const suffix = ddEl.dataset.countSuffix || '';
    const duration = 950;
    const start = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = (target * eased).toFixed(decimals);
      ddEl.textContent = `${value}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
      else ddEl.textContent = `${target.toFixed(decimals)}${suffix}`;
    }

    requestAnimationFrame(tick);
  }

  async function playAboutTypewriter(aboutEl) {
    if (!aboutEl || prefersReducedMotion || aboutEl.dataset.typed === '1') return;
    aboutEl.dataset.typed = '1';

    aboutEl.querySelectorAll('[data-count-target]').forEach(animateCountUp);

    const paragraphs = Array.from(aboutEl.querySelectorAll('.about-content > p'));
    const quote = aboutEl.querySelector('.sketch-quote');
    const queued = [...paragraphs.slice(1), quote].filter(Boolean);
    queued.forEach((el) => el.classList.add('is-typing-queued'));

    for (let i = 0; i < paragraphs.length; i += 1) {
      paragraphs[i].classList.remove('is-typing-queued');
      await typewriteRich(paragraphs[i], 'words', 22, 0);
    }
    if (quote) {
      quote.classList.remove('is-typing-queued');
      await typewriteRich(quote, 'chars', 20, 1500);
    }
  }

  function initProjectSwitcher() {
    const spotlightEl = document.getElementById('projectSpotlight');
    const tabs = Array.from(document.querySelectorAll('.project-tab'));
    if (!spotlightEl || !tabs.length) return;

    function prepareBlueprintStrokes(svg) {
      if (!svg || prefersReducedMotion) return;
      let strokeIdx = 0;
      svg.querySelectorAll('path, circle, rect, line, polygon').forEach((shape) => {
        if (shape.hasAttribute('stroke-dasharray') || !shape.getAttribute('stroke')) return;
        let len = 180;
        if (typeof shape.getTotalLength === 'function') {
          try {
            len = Math.ceil(shape.getTotalLength());
          } catch {}
        }
        shape.classList.add('sketch-stroke');
        shape.style.setProperty('--dash-len', String(len));
        shape.style.setProperty('--draw-delay', `${(0.05 + strokeIdx * 0.045).toFixed(2)}s`);
        strokeIdx += 1;
      });
    }

    prepareBlueprintStrokes(document.querySelector('#spotlightArt svg'));

    const FEATURED_PROJECTS = {
      'line-tracer': {
        artClass: 'art-pink',
        tags: [
          { label: 'Course Project', cls: 'tag-pink' },
          { label: 'Hardware & Robotics', cls: 'tag-butter' }
        ],
        title: 'Analog Line Tracer Robot',
        desc: 'Designed, soldered, and calibrated an autonomous analog line-following robot using photodiode/IR sensor pairs and comparator logic without a microcontroller.',
        stack: ['Analog Circuit', 'Comparator', 'Sensor Array', 'DC Motors'],
        href: 'projects.html#project-line-tracer',
        svg: `<svg viewBox="0 0 320 170" width="320" height="170">
          <path d="M18 142 C72 118, 128 152, 186 128 C236 108, 272 138, 304 126" fill="none" stroke="#A3164B" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>
          <rect x="74" y="42" width="16" height="58" rx="4" fill="#FFE58F" stroke="#2C1620" stroke-width="2.6"/>
          <rect x="230" y="42" width="16" height="58" rx="4" fill="#FFE58F" stroke="#2C1620" stroke-width="2.6"/>
          <rect x="94" y="34" width="132" height="78" rx="14" fill="#FFFDF7" stroke="#2C1620" stroke-width="3"/>
          <rect x="134" y="54" width="52" height="30" rx="4" fill="#FFD6E5" stroke="#2C1620" stroke-width="2.2"/>
          <path d="M126 62h8m-8 8h8m-8 8h8M186 62h8m-8 8h8m-8 8h8" stroke="#2C1620" stroke-width="2.2" stroke-linecap="round"/>
          <text x="160" y="73" text-anchor="middle" font-family="Balsamiq Sans, sans-serif" font-size="11" font-weight="700" fill="#2C1620">LM393</text>
          <path d="M104 98h112" stroke="#2C1620" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="118" cy="108" r="5" fill="#A3164B" stroke="#2C1620" stroke-width="1.8"/>
          <circle cx="146" cy="108" r="5" fill="#A3164B" stroke="#2C1620" stroke-width="1.8"/>
          <circle cx="174" cy="108" r="5" fill="#A3164B" stroke="#2C1620" stroke-width="1.8"/>
          <circle cx="202" cy="108" r="5" fill="#A3164B" stroke="#2C1620" stroke-width="1.8"/>
          <path d="M142 34v-8m36 8v-8" stroke="#2C1620" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`
      },
      lm35: {
        artClass: 'art-butter',
        tags: [
          { label: 'Course Project', cls: 'tag-pink' },
          { label: 'IoT & Sensors', cls: 'tag-mint' }
        ],
        title: 'Room Temperature Detection (LM35)',
        desc: 'Built an IoT-ready room temperature monitoring prototype converting analog LM35 voltage output into calibrated Celsius readings.',
        stack: ['LM35 Sensor', 'Arduino', 'C / C++'],
        href: 'projects.html#project-lm35',
        svg: `<svg viewBox="0 0 320 170" width="320" height="170">
          <rect x="44" y="34" width="46" height="44" rx="10" fill="#FFFDF7" stroke="#2C1620" stroke-width="2.8"/>
          <path d="M55 78v44M67 78v44M79 78v44" stroke="#2C1620" stroke-width="2.6" stroke-linecap="round"/>
          <text x="67" y="61" text-anchor="middle" font-family="Balsamiq Sans, sans-serif" font-size="11" font-weight="700" fill="#2C1620">LM35</text>
          <path d="M90 100h42V60h32" fill="none" stroke="#A3164B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="164" y="32" width="118" height="92" rx="14" fill="#FFFDF7" stroke="#2C1620" stroke-width="2.8"/>
          <rect x="176" y="44" width="94" height="40" rx="8" fill="#FFD6E5" stroke="#2C1620" stroke-width="2"/>
          <text x="223" y="69" text-anchor="middle" font-family="Shantell Sans, sans-serif" font-size="16" font-weight="800" fill="#2C1620">26.4°C</text>
          <path d="M178 106 C198 104, 212 94, 232 98 C246 101, 256 92, 268 90" fill="none" stroke="#A3164B" stroke-width="2.8" stroke-linecap="round"/>
        </svg>`
      },
      dht11: {
        artClass: 'art-mint',
        tags: [
          { label: 'Course Project', cls: 'tag-pink' },
          { label: 'IoT & Sensors', cls: 'tag-mint' }
        ],
        title: 'Air Humidity Detection (DHT11)',
        desc: 'Developed a digital relative-humidity and ambient sensing system powered by the DHT11 module for environmental tracking.',
        stack: ['DHT11', 'Arduino', 'IoT Monitoring'],
        href: 'projects.html#project-dht11',
        svg: `<svg viewBox="0 0 320 170" width="320" height="170">
          <rect x="40" y="34" width="66" height="72" rx="10" fill="#FFFDF7" stroke="#2C1620" stroke-width="2.8"/>
          <path d="M52 48h42M52 60h42M52 72h42M62 46v30M74 46v30M86 46v30" stroke="#A3164B" stroke-width="2" stroke-linecap="round"/>
          <path d="M55 106v22M73 106v22M91 106v22" stroke="#2C1620" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M126 110h18v-24h18v24h14v-24h22v24h18" fill="none" stroke="#2C1620" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="170" y="132" text-anchor="middle" font-family="Balsamiq Sans, sans-serif" font-size="11" font-weight="700" fill="#A3164B">1-WIRE DATA</text>
          <rect x="218" y="38" width="68" height="68" rx="14" fill="#FFFDF7" stroke="#2C1620" stroke-width="2.8"/>
          <path d="M230 82 a24 24 0 1 1 44 0" fill="none" stroke="#C6F3DF" stroke-width="8" stroke-linecap="round"/>
          <text x="252" y="76" text-anchor="middle" font-family="Shantell Sans, sans-serif" font-size="14" font-weight="800" fill="#2C1620">62%</text>
        </svg>`
      },
      psu: {
        artClass: 'art-cream',
        tags: [
          { label: 'Course Project', cls: 'tag-pink' },
          { label: 'Power Electronics', cls: 'tag-butter' }
        ],
        title: 'DC Power Supply Design & Assembly',
        desc: 'Designed, simulated, and assembled a regulated DC power supply converting AC mains step-down into clean DC bench voltage.',
        stack: ['Proteus 8', 'Rectifier', 'Voltage Regulator'],
        href: 'projects.html#project-psu',
        svg: `<svg viewBox="0 0 320 170" width="320" height="170">
          <path d="M36 52c8 0 8 14 0 14s8 14 0 14s8 14 0 14" fill="none" stroke="#2C1620" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M52 46v54M59 46v54" stroke="#2C1620" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M66 56h28M66 90h28" stroke="#2C1620" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="122,42 150,73 122,104 94,73" fill="#FFFDF7" stroke="#2C1620" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M150 73h22M172 52v42M181 52v42" stroke="#2C1620" stroke-width="2.6" stroke-linecap="round"/>
          <rect x="200" y="54" width="44" height="38" rx="8" fill="#FFE58F" stroke="#2C1620" stroke-width="2.6"/>
          <text x="222" y="77" text-anchor="middle" font-family="Balsamiq Sans, sans-serif" font-size="11" font-weight="700" fill="#2C1620">7812</text>
          <path d="M244 73h28" stroke="#2C1620" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="278" cy="73" r="6" fill="#A3164B" stroke="#2C1620" stroke-width="2"/>
          <text x="278" y="96" text-anchor="middle" font-family="Balsamiq Sans, sans-serif" font-size="11" font-weight="700" fill="#2C1620">+12V</text>
        </svg>`
      },
      novel: {
        artClass: 'art-pink',
        tags: [
          { label: 'Creative Writing', cls: 'tag-pink' },
          { label: 'Wattpad', cls: 'tag-butter' }
        ],
        title: 'Digital Novel — Teen Fiction',
        desc: 'Authored and published serialized Teen Fiction storytelling on Wattpad, sharpening narrative pacing, dialogue, and audience empathy.',
        stack: ['Storytelling', 'Teen Fiction', 'Creative Writing'],
        href: 'projects.html#project-novel',
        svg: `<svg viewBox="0 0 320 170" width="320" height="170">
          <path d="M48 36c32-8 72-6 102 10 30-16 70-18 102-10v86c-32-8-72-6-102 10-30-16-70-18-102-10z" fill="#FFFDF7" stroke="#2C1620" stroke-width="3" stroke-linejoin="round"/>
          <line x1="150" y1="46" x2="150" y2="132" stroke="#2C1620" stroke-width="2.8"/>
          <path d="M68 62h56M68 78h48M68 94h52M172 62h56M172 78h46M172 94h38" stroke="#2C1620" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M214 38v42l10-8 10 8V36" fill="#FFE58F" stroke="#2C1620" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M242 128l28-36 10 8-28 36-14 4z" fill="#FF8BB6" stroke="#2C1620" stroke-width="2.4" stroke-linejoin="round"/>
        </svg>`
      }
    };

    const artBox = document.getElementById('spotlightArt');
    const metaBox = document.getElementById('spotlightMeta');
    const titleEl = document.getElementById('spotlightTitle');
    const descEl = document.getElementById('spotlightDesc');
    const stackBox = document.getElementById('spotlightStack');
    const linkEl = document.getElementById('spotlightLink');

    function selectProject(key) {
      const data = FEATURED_PROJECTS[key];
      if (!data) return;

      tabs.forEach((t) => {
        const active = t.dataset.project === key;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
        if (active) spotlightEl.setAttribute('aria-labelledby', t.id);
      });

      if (artBox) {
        artBox.className = `spotlight-blueprint ${data.artClass}`;
        artBox.innerHTML = data.svg;
        prepareBlueprintStrokes(artBox.querySelector('svg'));
      }
      if (metaBox) {
        metaBox.textContent = '';
        data.tags.forEach((tg) => {
          const span = document.createElement('span');
          span.className = `tag ${tg.cls}`;
          span.textContent = tg.label;
          metaBox.appendChild(span);
        });
      }
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (stackBox) {
        stackBox.textContent = '';
        data.stack.forEach((st) => {
          const span = document.createElement('span');
          span.textContent = st;
          stackBox.appendChild(span);
        });
      }
      if (linkEl) linkEl.href = data.href;

      if (!prefersReducedMotion) {
        spotlightEl.classList.remove('is-swapping');
        void spotlightEl.offsetWidth;
        spotlightEl.classList.add('is-swapping');
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectProject(tab.dataset.project));
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          selectProject(next.dataset.project);
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          selectProject(prev.dataset.project);
        }
      });
    });
  }

  initProjectSwitcher();

  function initSectionAnimations() {
    if (prefersReducedMotion) {
      document.querySelectorAll('#journeyTimeline .ink-entry').forEach((e) => e.classList.add('is-untied'));
      return;
    }

    // Stagger stickers inside #skills
    document.querySelectorAll('#skills .sticker-row').forEach((row) => {
      row.querySelectorAll('.sticker').forEach((sticker, idx) => {
        sticker.style.setProperty('--st-delay', `${idx * 42}ms`);
        sticker.style.setProperty('--st-rot', `${idx % 2 === 0 ? -3.5 : 3.5}deg`);
      });
    });

    // Stagger #journey timeline, education & competition rows
    document.querySelectorAll('#journey .ink-entry').forEach((entry, idx) => {
      entry.style.setProperty('--item-delay', `${0.08 + idx * 0.11}s`);
    });
    document.querySelectorAll('#journey .edu-item').forEach((item, idx) => {
      item.style.setProperty('--item-delay', `${0.08 + idx * 0.14}s`);
    });
    document.querySelectorAll('#journey .ruled-pad li').forEach((item, idx) => {
      item.style.setProperty('--item-delay', `${0.12 + idx * 0.08}s`);
    });

    // Stagger #certificates pinned cards
    document.querySelectorAll('#certificates .cert-pin').forEach((pin, idx) => {
      pin.style.setProperty('--pin-delay', `${idx * 105}ms`);
    });

    // Prepare drawable SVG strokes & stack-row staggers inside .project-row (projects.html)
    document.querySelectorAll('.project-row').forEach((row) => {
      const svg = row.querySelector('.project-sketch svg');
      if (svg) {
        let strokeIdx = 0;
        svg.querySelectorAll('path, circle, rect, line, polygon').forEach((shape) => {
          if (shape.hasAttribute('stroke-dasharray') || !shape.getAttribute('stroke')) return;
          let len = 180;
          if (typeof shape.getTotalLength === 'function') {
            try {
              len = Math.ceil(shape.getTotalLength());
            } catch {}
          }
          shape.classList.add('sketch-stroke');
          shape.style.setProperty('--dash-len', String(len));
          shape.style.setProperty('--draw-delay', `${(0.05 + strokeIdx * 0.045).toFixed(2)}s`);
          strokeIdx += 1;
        });
      }
      row.querySelectorAll('.stack-row span').forEach((tag, idx) => {
        tag.style.setProperty('--tag-delay', `${(0.18 + idx * 0.055).toFixed(2)}s`);
      });
    });

    // ================= UNROLLING ROPE TIMELINE (JOURNEY SECTION) =================
    const journeySec = document.getElementById('journey');
    const ropePath = document.getElementById('journeyRopePath');
    const ropeTip = document.getElementById('journeyRopeTip');
    const ropeEntries = Array.from(document.querySelectorAll('#journeyTimeline .ink-entry'));

    if (journeySec && ropePath && ropeEntries.length) {
      let totalLen = 1040;
      if (typeof ropePath.getTotalLength === 'function') {
        try {
          totalLen = Math.ceil(ropePath.getTotalLength());
        } catch {}
      }
      ropePath.style.strokeDasharray = String(totalLen);
      ropePath.style.strokeDashoffset = String(totalLen);

      const thresholds = [0.06, 0.30, 0.56, 0.80];
      let targetProgress = 0;
      let currentProgress = 0;
      let maxSeen = 0;
      let ropeRaf = null;

      function computeRopeTarget() {
        const rect = journeySec.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const raw = (vh * 0.72 - rect.top) / Math.max(260, rect.height * 0.65);
        const clamped = Math.max(0, Math.min(1, raw));
        if (clamped > maxSeen) maxSeen = clamped;
        targetProgress = maxSeen;
      }

      function tickRope() {
        ropeRaf = null;
        const delta = targetProgress - currentProgress;
        if (Math.abs(delta) > 0.004) {
          currentProgress += delta * 0.14;
        } else {
          currentProgress = targetProgress;
        }

        ropePath.style.strokeDashoffset = (totalLen * (1 - currentProgress)).toFixed(2);
        if (ropeTip) {
          ropeTip.style.setProperty('--rope-pct', `${(currentProgress * 100).toFixed(1)}%`);
          ropeTip.classList.toggle('is-done', currentProgress >= 0.985);
        }

        ropeEntries.forEach((entry, i) => {
          if (currentProgress >= (thresholds[i] || 0.8)) {
            entry.classList.add('is-untied');
          }
        });

        if (Math.abs(targetProgress - currentProgress) > 0.004) {
          ropeRaf = requestAnimationFrame(tickRope);
        }
      }

      function onRopeScroll() {
        computeRopeTarget();
        if (!ropeRaf) {
          ropeRaf = requestAnimationFrame(tickRope);
        }
      }

      window.addEventListener('scroll', onRopeScroll, { passive: true });
      window.addEventListener('resize', onRopeScroll, { passive: true });
      onRopeScroll();
    }

    const aboutSection = document.getElementById('about');
    const aboutPhotoFigure = document.getElementById('aboutPhotoFigure');
    if (aboutPhotoFigure) {
      aboutPhotoFigure.addEventListener('click', () => playAboutSketch(aboutPhotoFigure));
    }

    const triggerSection = (sec) => {
      if (!sec || sec.classList.contains('is-in-view')) return;
      sec.classList.add('is-in-view');
      if (sec === aboutSection) {
        playAboutSketch(aboutPhotoFigure);
        playAboutTypewriter(aboutSection);
      }
    };

    const homeSection = document.getElementById('home');
    if (homeSection) {
      window.addEventListener('sketchbook:intro-reveal', () => triggerSection(homeSection));
      window.addEventListener('sketchbook:intro-done', () => triggerSection(homeSection));
      if (!document.documentElement.classList.contains('intro-pending')) {
        triggerSection(homeSection);
      }
    }

    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            triggerSection(entry.target);
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
      );

      document.querySelectorAll('.parallax-section').forEach((sec) => {
        if (sec.id !== 'home') sectionObserver.observe(sec);
      });

      const rowObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-row-visible');
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.2 }
      );

      document.querySelectorAll('.project-row').forEach((row) => rowObserver.observe(row));
    } else {
      document.querySelectorAll('.parallax-section').forEach(triggerSection);
      document.querySelectorAll('.project-row').forEach((r) => r.classList.add('is-row-visible'));
    }
  }

  initSectionAnimations();

  // Project category filter
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectRows = Array.from(document.querySelectorAll('.project-row'));
  const filterStatus = document.getElementById('projectFilterStatus');

  if (filterButtons.length && projectRows.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        filterButtons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        let shown = 0;
        projectRows.forEach((row) => {
          const match = filter === 'all' || row.dataset.category === filter;
          row.hidden = !match;
          if (match) shown += 1;
        });

        if (filterStatus) {
          filterStatus.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}.`;
        }
      });
    });
  }

  // Certificate preview modal (<dialog>)
  const certDialog = document.getElementById('certDialog');
  const certDialogTitle = document.getElementById('certDialogTitle');
  const certDialogSubtitle = document.getElementById('certDialogSubtitle');
  const certDialogMedia = document.getElementById('certDialogMedia');
  const certDialogExternal = document.getElementById('certDialogExternal');
  const certDialogClose = document.getElementById('certDialogClose');
  const certDialogCloseBtn = document.getElementById('certDialogCloseBtn');
  let lastCertTrigger = null;

  function closeCertDialog() {
    if (!certDialog) return;
    if (certDialog.open) certDialog.close();
    if (certDialogMedia) certDialogMedia.textContent = '';
    if (lastCertTrigger) lastCertTrigger.focus();
  }

  if (certDialog && certDialogMedia) {
    document.querySelectorAll('.cert-preview-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        lastCertTrigger = btn;
        const title = btn.dataset.title || 'Certificate Preview';
        const subtitle = btn.dataset.subtitle || '';
        const previewSrc = btn.dataset.preview || '';
        const fileUrl = btn.dataset.file || '#';
        const format = btn.dataset.format || 'File';

        if (certDialogTitle) certDialogTitle.textContent = title;
        if (certDialogSubtitle) certDialogSubtitle.textContent = subtitle;
        if (certDialogExternal) {
          certDialogExternal.href = fileUrl;
          certDialogExternal.textContent = `Open Original ${format}`;
        }

        certDialogMedia.textContent = '';
        const img = document.createElement('img');
        img.src = previewSrc;
        img.alt = `${title} certificate preview`;
        certDialogMedia.appendChild(img);

        if (typeof certDialog.showModal === 'function') {
          certDialog.showModal();
        }
      });
    });

    if (certDialogClose) certDialogClose.addEventListener('click', closeCertDialog);
    if (certDialogCloseBtn) certDialogCloseBtn.addEventListener('click', closeCertDialog);

    certDialog.addEventListener('click', (event) => {
      if (event.target === certDialog) closeCertDialog();
    });

    certDialog.addEventListener('close', () => {
      certDialogMedia.textContent = '';
      if (lastCertTrigger) lastCertTrigger.focus();
    });
  }

  // One-click email copy with accessible feedback
  const copyButtons = Array.from(document.querySelectorAll('.copy-email-btn'));
  const heroCopyStatus = document.getElementById('heroCopyStatus');
  const contactCopyStatus = document.getElementById('contactCopyStatus');
  let copyTimer = null;

  function announceCopy(message) {
    [heroCopyStatus, contactCopyStatus].forEach((el) => {
      if (el) el.textContent = message;
    });
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      [heroCopyStatus, contactCopyStatus].forEach((el) => {
        if (el) el.textContent = '';
      });
    }, 3200);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'hello@example.com';
      const labelEl = btn.querySelector('.copy-label');
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        if (labelEl) labelEl.textContent = 'Copied!';
        announceCopy(`Email copied: ${email}`);
        setTimeout(() => {
          if (labelEl) labelEl.textContent = 'Copy Email';
        }, 2200);
      } catch {
        announceCopy(`Email: ${email}`);
      }
    });
  });

  // Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
