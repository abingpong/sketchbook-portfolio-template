// Interactive hand-drawn cartoon vector cats:
// 1. Hero Buddy (Mochi) synced with intro completion
// 2. Full-Width Sidewalk Promenade (5 distinct cats: Mochi, Boba, Berry, Butter, Oreo)
//    roaming edge-to-edge across 100% viewport width, click to hop, hold to pet, click sidewalk or button for treats!
(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const liveStatus = document.getElementById('catLiveStatus');

  const CAT_PROFILES = {
    mochi: {
      name: 'Mochi',
      fur: '#FFFDF7',
      earPatch: '#FF8BB6',
      stripe: '#FF6B9F',
      collar: '#B81D56',
      bell: '#FFE58F',
      clicks: ['Meow!', 'Purr~', 'Hi friend!', 'Pet me!']
    },
    boba: {
      name: 'Boba',
      fur: '#FFE8C8',
      earPatch: '#D98A4E',
      stripe: '#B86A35',
      collar: '#194534',
      bell: '#FFE58F',
      clicks: ['Mrrp~', 'Cozy!', 'Snack?', 'Boba happy!']
    },
    berry: {
      name: 'Berry',
      fur: '#FFD6E5',
      earPatch: '#FF6B9F',
      stripe: '#B81D56',
      collar: '#FFFDF7',
      bell: '#FF6B9F',
      clicks: ['Mew!', 'Pink power!', 'Yay!', 'Berry loves treats!']
    },
    butter: {
      name: 'Butter',
      fur: '#FFF2B2',
      earPatch: '#FFAE52',
      stripe: '#E0862B',
      collar: '#B81D56',
      bell: '#C6F3DF',
      clicks: ['Nya~', 'Zoomies!', 'Sunny!', 'Purrr!']
    },
    oreo: {
      name: 'Oreo',
      fur: '#F4EEF6',
      earPatch: '#4B3646',
      stripe: '#2C1620',
      collar: '#FF6B9F',
      bell: '#FFE58F',
      clicks: ['Meow~', 'Boop!', 'Comfy!', 'Treats pls!']
    }
  };

  function createCatSVG(profile, size = 76) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 96 86');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(Math.round(size * 0.9)));
    svg.setAttribute('class', 'cat-svg');
    svg.setAttribute('aria-hidden', 'true');

    svg.innerHTML = `
      <g class="cat-tail">
        <path d="M22 60 C9 56, 8 40, 18 37" fill="none" stroke="#2C1620" stroke-width="11" stroke-linecap="round"/>
        <path d="M22 60 C9 56, 8 40, 18 37" fill="none" stroke="${profile.fur}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M22 60 C9 56, 8 40, 18 37" fill="none" stroke="${profile.stripe}" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="5 12"/>
      </g>
      <ellipse cx="48" cy="76" rx="22" ry="4" fill="rgba(44, 22, 32, 0.16)"/>
      <g class="cat-leg-a">
        <rect x="33" y="61" width="9" height="14" rx="4.5" fill="${profile.fur}" stroke="#2C1620" stroke-width="2.6"/>
      </g>
      <g class="cat-leg-b">
        <rect x="54" y="61" width="9" height="14" rx="4.5" fill="${profile.fur}" stroke="#2C1620" stroke-width="2.6"/>
      </g>
      <rect x="26" y="42" width="44" height="27" rx="13.5" fill="${profile.fur}" stroke="#2C1620" stroke-width="2.8"/>
      <path d="M27 15 L36 29 L23 32 Z" fill="${profile.fur}" stroke="#2C1620" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M69 15 L60 29 L73 32 Z" fill="${profile.fur}" stroke="#2C1620" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M28.5 19.5 L33.5 27.5 L26 29.5 Z" fill="${profile.earPatch}"/>
      <path d="M67.5 19.5 L62.5 27.5 L70 29.5 Z" fill="${profile.earPatch}"/>
      <ellipse cx="48" cy="36" rx="24" ry="19" fill="${profile.fur}" stroke="#2C1620" stroke-width="2.8"/>
      <path d="M44 18 v5 M48 17 v6 M52 18 v5" stroke="${profile.stripe}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="19" y1="35" x2="29" y2="36.5" stroke="#2C1620" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="18" y1="40" x2="29" y2="39.5" stroke="#2C1620" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="77" y1="35" x2="67" y2="36.5" stroke="#2C1620" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="78" y1="40" x2="67" y2="39.5" stroke="#2C1620" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="31" y="49" width="34" height="5.5" rx="2.7" fill="${profile.collar}" stroke="#2C1620" stroke-width="1.6"/>
      <circle cx="48" cy="55" r="4" fill="${profile.bell}" stroke="#2C1620" stroke-width="1.8"/>
      <g class="cat-eyes-open">
        <circle cx="38" cy="35" r="3" fill="#2C1620"/>
        <circle cx="58" cy="35" r="3" fill="#2C1620"/>
        <circle cx="39.2" cy="33.8" r="1.1" fill="#FFFFFF"/>
        <circle cx="59.2" cy="33.8" r="1.1" fill="#FFFFFF"/>
      </g>
      <g class="cat-eyes-happy">
        <path d="M34.5 36 Q38 31 41.5 36" fill="none" stroke="#2C1620" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M54.5 36 Q58 31 61.5 36" fill="none" stroke="#2C1620" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <ellipse class="cat-blush" cx="32.5" cy="39.5" rx="4" ry="2.3" fill="#FF6B9F" opacity="0.62"/>
      <ellipse class="cat-blush" cx="63.5" cy="39.5" rx="4" ry="2.3" fill="#FF6B9F" opacity="0.62"/>
      <polygon points="48,37.5 45.6,40.2 50.4,40.2" fill="#FF6B9F"/>
      <path d="M44 41.8 Q46 44.2 48 41.4 Q50 44.2 52 41.8" fill="none" stroke="#2C1620" stroke-width="2" stroke-linecap="round"/>
      <g class="cat-paw-wave">
        <ellipse cx="70" cy="54" rx="5.5" ry="6.5" fill="${profile.fur}" stroke="#2C1620" stroke-width="2.4"/>
        <circle cx="70" cy="54" r="2.2" fill="#FF8BB6"/>
      </g>
      <g class="cat-purr-marks" stroke="#B81D56" stroke-width="2.2" stroke-linecap="round" fill="none">
        <path d="M15 30 q3 -3 0 -6"/>
        <path d="M81 30 q-3 -3 0 -6"/>
      </g>
    `;
    return svg;
  }

  function spawnHearts(heartsContainer, count = 3) {
    if (!heartsContainer) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElementNS(svgNS, 'svg');
      heart.setAttribute('viewBox', '0 0 24 24');
      heart.setAttribute('class', 'cat-heart-particle');
      const offset = (Math.random() * 40 - 20).toFixed(0);
      heart.style.setProperty('--hx', `${offset}px`);
      heart.style.animationDelay = `${i * 70}ms`;
      heart.innerHTML = '<path d="M12 21s-7.5-4.8-9.5-9.5C1 7.6 3.5 4 7.3 4c2.1 0 3.7 1.2 4.7 2.8C13 5.2 14.6 4 16.7 4 20.5 4 23 7.6 21.5 11.5 19.5 16.2 12 21 12 21z"/>';
      heartsContainer.appendChild(heart);
      setTimeout(() => heart.remove(), 950);
    }
  }

  function announceCat(text) {
    if (liveStatus) liveStatus.textContent = text;
  }

  function buildInteractiveCat(profileKey, options = {}) {
    const profile = CAT_PROFILES[profileKey];
    const size = options.size || 76;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-actor';
    btn.setAttribute('aria-label', `${profile.name} the cartoon cat. Click to say hi or press and hold to pet.`);

    const bubble = document.createElement('span');
    bubble.className = 'cat-bubble';
    bubble.setAttribute('aria-hidden', 'true');

    const hearts = document.createElement('span');
    hearts.className = 'cat-hearts';
    hearts.setAttribute('aria-hidden', 'true');

    const svg = createCatSVG(profile, size);
    btn.append(bubble, hearts, svg);

    let holdTimer = null;
    let bubbleTimer = null;
    let petHeartsInterval = null;
    let isPetting = false;
    let didHold = false;
    let clickIdx = 0;

    function showBubble(msg, duration = 2000) {
      bubble.textContent = msg;
      btn.classList.add('has-bubble');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        btn.classList.remove('has-bubble');
      }, duration);
    }

    function triggerHop() {
      const msg = profile.clicks[clickIdx % profile.clicks.length];
      clickIdx += 1;
      btn.classList.remove('is-hopping');
      void btn.offsetWidth;
      btn.classList.add('is-hopping', 'is-bliss');
      spawnHearts(hearts, 3);
      showBubble(msg, 1800);
      announceCat(`${profile.name} says: ${msg}`);
      if (options.onInteract) options.onInteract('click');
      setTimeout(() => btn.classList.remove('is-hopping', 'is-bliss'), 650);
    }

    function startPetting() {
      isPetting = true;
      didHold = true;
      btn.classList.add('is-petting');
      showBubble('Purrr~ so cozy!', 4000);
      spawnHearts(hearts, 2);
      announceCat(`Petting ${profile.name}: purring happily.`);
      if (options.onInteract) options.onInteract('pet-start');
      clearInterval(petHeartsInterval);
      petHeartsInterval = setInterval(() => {
        spawnHearts(hearts, 1);
      }, 420);
    }

    function stopPetting() {
      clearTimeout(holdTimer);
      clearInterval(petHeartsInterval);
      if (isPetting) {
        isPetting = false;
        btn.classList.remove('is-petting');
        btn.classList.add('is-bliss');
        showBubble('Thank you!', 1600);
        if (options.onInteract) options.onInteract('pet-end');
        setTimeout(() => btn.classList.remove('is-bliss'), 700);
      }
    }

    btn.addEventListener('click', (event) => {
      event.stopPropagation();
    });

    btn.addEventListener('pointerdown', (event) => {
      event.stopPropagation();
      if (event.button && event.button !== 0) return;
      didHold = false;
      clearTimeout(holdTimer);
      holdTimer = setTimeout(startPetting, 360);
    });

    btn.addEventListener('pointerup', (event) => {
      event.stopPropagation();
      clearTimeout(holdTimer);
      if (isPetting) {
        stopPetting();
      } else if (!didHold) {
        triggerHop();
      }
    });

    btn.addEventListener('pointercancel', stopPetting);
    btn.addEventListener('pointerleave', () => {
      if (isPetting) stopPetting();
      else clearTimeout(holdTimer);
    });

    btn.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        triggerHop();
      }
    });

    return { element: btn, showBubble, spawnHearts: (n) => spawnHearts(hearts, n) };
  }

  // 1. Mount Hero Cat Buddy (Mochi) synced with intro completion
  const heroMount = document.getElementById('heroCatMount');
  if (heroMount) {
    const heroBuddy = buildInteractiveCat('mochi', { size: 80 });
    heroMount.appendChild(heroBuddy.element);

    const runHeroGreeting = () => {
      if (prefersReducedMotion) return;
      heroBuddy.element.classList.add('is-greeting');
      setTimeout(() => {
        heroBuddy.showBubble('Meow! Welcome!', 2400);
      }, 160);
      setTimeout(() => {
        heroBuddy.element.classList.remove('is-greeting');
      }, 760);
    };

    if (document.documentElement.classList.contains('intro-pending')) {
      window.addEventListener('sketchbook:intro-done', runHeroGreeting, { once: true });
    } else {
      runHeroGreeting();
    }
  }

  // 2. Mount Full-Width Edge-to-Edge Sidewalk Promenade (5 cats roaming left to right)
  const promenade = document.getElementById('catPromenade');
  const promenadeCatsEl = document.getElementById('promenadeCats');
  const treatLayer = document.getElementById('treatLayer');
  const dropTreatBtn = document.getElementById('dropTreatBtn');

  if (promenade && promenadeCatsEl) {
    const actors = [
      { key: 'mochi', ratio: 0.08, dir: 1, speed: 46, pauseUntil: 0, petting: false },
      { key: 'boba', ratio: 0.28, dir: -1, speed: 38, pauseUntil: 0, petting: false },
      { key: 'berry', ratio: 0.48, dir: 1, speed: 52, pauseUntil: 0, petting: false },
      { key: 'butter', ratio: 0.68, dir: -1, speed: 42, pauseUntil: 0, petting: false },
      { key: 'oreo', ratio: 0.86, dir: 1, speed: 48, pauseUntil: 0, petting: false }
    ];

    const treats = [];
    let isVisible = false;
    let rafId = null;
    let lastTime = 0;

    function getPromenadeWidth() {
      return promenade.clientWidth || window.innerWidth || 960;
    }

    actors.forEach((actor) => {
      const slot = document.createElement('div');
      slot.className = 'promenade-slot';
      const cat = buildInteractiveCat(actor.key, {
        size: 72,
        onInteract: (kind) => {
          if (kind === 'pet-start') actor.petting = true;
          if (kind === 'pet-end') actor.petting = false;
          if (kind === 'click') actor.pauseUntil = performance.now() + 1200;
        }
      });
      slot.appendChild(cat.element);
      promenadeCatsEl.appendChild(slot);

      const width = getPromenadeWidth();
      actor.x = Math.min(Math.max(12, width * actor.ratio - 36), Math.max(60, width - 94));
      actor.slot = slot;
      actor.cat = cat;
      slot.classList.toggle('is-flipped', actor.dir < 0);
      slot.style.transform = `translate3d(${actor.x.toFixed(1)}px, 0, 0)`;
    });

    function createTreatSVG() {
      const svgNS = 'http://www.w3.org/2000/svg';
      const item = document.createElementNS(svgNS, 'svg');
      item.setAttribute('viewBox', '0 0 30 24');
      item.setAttribute('class', 'treat-item');
      item.innerHTML = `
        <path d="M4 12c4-5 11-5 15 0-4 5-11 5-15 0z" fill="#FF8BB6" stroke="#2C1620" stroke-width="2"/>
        <path d="M19 12l7-5v10z" fill="#B81D56" stroke="#2C1620" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="9" cy="11.5" r="1.5" fill="#2C1620"/>
      `;
      return item;
    }

    function dropTreatAt(tx) {
      if (!treatLayer) return;
      const width = getPromenadeWidth();
      const clampedX = Math.round(Math.min(Math.max(36, tx), Math.max(40, width - 36)));
      const el = createTreatSVG();
      el.style.left = `${clampedX}px`;
      treatLayer.appendChild(el);
      treats.push({ x: clampedX, el });
      announceCat('Dropped a strawberry fish treat on the sidewalk!');

      if (prefersReducedMotion) {
        setTimeout(() => {
          el.remove();
          const nearest = actors.reduce((best, a) =>
            Math.abs(a.x - clampedX) < Math.abs(best.x - clampedX) ? a : best
          );
          nearest.cat.showBubble('Yum! Thank you!', 1800);
          nearest.cat.spawnHearts(3);
        }, 800);
      }
    }

    if (dropTreatBtn) {
      dropTreatBtn.addEventListener('click', () => {
        const width = getPromenadeWidth();
        const tx = 40 + Math.random() * Math.max(120, width - 80);
        dropTreatAt(tx);
      });
    }

    // Click anywhere across the full-width sidewalk to drop a treat at that exact X position
    promenade.addEventListener('click', (event) => {
      const rect = promenade.getBoundingClientRect();
      dropTreatAt(event.clientX - rect.left);
    });

    window.addEventListener('resize', () => {
      const maxX = Math.max(80, getPromenadeWidth() - 94);
      actors.forEach((actor) => {
        if (actor.x > maxX) {
          actor.x = maxX;
          actor.slot.style.transform = `translate3d(${actor.x.toFixed(1)}px, 0, 0)`;
        }
      });
    });

    function step(now) {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        rafId = null;
        return;
      }
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const minX = 10;
      const maxX = Math.max(90, getPromenadeWidth() - 92);

      actors.forEach((actor) => {
        if (actor.petting || now < actor.pauseUntil) {
          actor.cat.element.classList.remove('is-walking');
          return;
        }

        let targetTreat = null;
        if (treats.length) {
          targetTreat = treats.reduce((best, t) =>
            Math.abs(t.x - actor.x) < Math.abs(best.x - actor.x) ? t : best
          );
          const diff = targetTreat.x - (actor.x + 36);
          if (Math.abs(diff) < 20) {
            const idx = treats.indexOf(targetTreat);
            if (idx !== -1) {
              targetTreat.el.remove();
              treats.splice(idx, 1);
            }
            actor.pauseUntil = now + 1500;
            actor.cat.showBubble('Yum! Treat!', 1800);
            actor.cat.spawnHearts(3);
            return;
          }
          actor.dir = diff >= 0 ? 1 : -1;
        }

        const speedMultiplier = targetTreat ? 2.1 : 1;
        actor.x += actor.dir * actor.speed * speedMultiplier * dt;

        if (actor.x <= minX) {
          actor.x = minX;
          actor.dir = 1;
          actor.pauseUntil = now + 500 + Math.random() * 800;
        } else if (actor.x >= maxX) {
          actor.x = maxX;
          actor.dir = -1;
          actor.pauseUntil = now + 500 + Math.random() * 800;
        } else if (!targetTreat && Math.random() < 0.003) {
          actor.pauseUntil = now + 800 + Math.random() * 1200;
        }

        actor.cat.element.classList.add('is-walking');
        actor.slot.classList.toggle('is-flipped', actor.dir < 0);
        actor.slot.style.transform = `translate3d(${actor.x.toFixed(1)}px, 0, 0)`;
      });

      rafId = requestAnimationFrame(step);
    }

    function startLoop() {
      if (!prefersReducedMotion && isVisible && !document.hidden && !rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    }

    if ('IntersectionObserver' in window) {
      const visObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? false;
          if (isVisible) startLoop();
          else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        },
        { threshold: 0.05 }
      );
      visObserver.observe(promenade);
    } else {
      isVisible = true;
      startLoop();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else {
        startLoop();
      }
    });
  }
})();
