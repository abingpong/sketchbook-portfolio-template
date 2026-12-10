// Smooth Multi-Page Sketchbook Cover + Leaf Flip Intro (~2.75s)
// Stamps "Boop!" with a cartoon cat paw, then flips 4 layered sketchbook sheets smoothly.
// Plays once per browser session (or via Replay Intro), skippable anytime, and auto-skipped under reduced motion or no-JS.
(() => {
  const STORAGE_KEY = 'sketchbook_intro_seen';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeCleanup = null;
  let settleTimer = null;

  function markDone(clearRevealImmediately = true) {
    document.documentElement.classList.remove('intro-pending', 'intro-staging');
    if (clearRevealImmediately) {
      document.documentElement.classList.remove('intro-revealing');
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent('sketchbook:intro-done'));
  }

  function buildSpine() {
    const spine = document.createElement('div');
    spine.className = 'intro-spine';
    spine.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 8; i += 1) {
      const ring = document.createElement('span');
      ring.className = 'intro-ring';
      spine.appendChild(ring);
    }
    return spine;
  }

  function playSketchbookIntro(force = false) {
    if (activeCleanup) activeCleanup(true);
    if (settleTimer) {
      clearTimeout(settleTimer);
      settleTimer = null;
    }

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      alreadySeen = false;
    }

    if (prefersReducedMotion || (!force && alreadySeen)) {
      markDone(true);
      return;
    }

    if (force) {
      const homeSection = document.getElementById('home');
      if (homeSection) homeSection.classList.remove('is-in-view');
    }

    document.documentElement.classList.remove('intro-revealing');
    document.documentElement.classList.add('intro-pending', 'intro-staging');

    const intro = document.createElement('div');
    intro.id = 'intro';
    intro.setAttribute('role', 'dialog');
    intro.setAttribute('aria-modal', 'true');
    intro.setAttribute('aria-label', 'Sketchbook multi-page welcome animation');

    const veil = document.createElement('div');
    veil.className = 'intro-backdrop-veil';
    veil.setAttribute('aria-hidden', 'true');

    // Leaf 3 (bottom-most inner page -> unveils live Hero)
    const leaf3 = document.createElement('div');
    leaf3.className = 'intro-leaf intro-leaf-3';
    leaf3.appendChild(buildSpine());
    leaf3.insertAdjacentHTML(
      'beforeend',
      `<div class="intro-inner-doodle" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="54" height="54">
          <path d="M32 6l5 16 16 5-16 5-5 16-5-16-16-5 16-5z" fill="#FFE58F" stroke="#2C1620" stroke-width="2.6" stroke-linejoin="round"/>
        </svg>
        <p>Let's begin!</p>
      </div>`
    );

    // Leaf 2 (blush dot sheet with tiny robot & heart doodle)
    const leaf2 = document.createElement('div');
    leaf2.className = 'intro-leaf intro-leaf-2';
    leaf2.appendChild(buildSpine());
    leaf2.insertAdjacentHTML(
      'beforeend',
      `<div class="intro-inner-doodle" aria-hidden="true">
        <svg viewBox="0 0 90 70" width="76" height="60">
          <rect x="16" y="18" width="58" height="36" rx="12" fill="#FFD6E5" stroke="#2C1620" stroke-width="2.6"/>
          <circle cx="34" cy="34" r="3.5" fill="#2C1620"/>
          <circle cx="56" cy="34" r="3.5" fill="#2C1620"/>
          <path d="M39 43 Q45 48 51 43" fill="none" stroke="#2C1620" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
        <p>IoT · Robotics · Stories</p>
      </div>`
    );

    // Leaf 1 (warm ruled notebook sheet)
    const leaf1 = document.createElement('div');
    leaf1.className = 'intro-leaf intro-leaf-1';
    leaf1.appendChild(buildSpine());
    leaf1.insertAdjacentHTML(
      'beforeend',
      `<div class="intro-inner-doodle" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="52" height="52">
          <path d="M32 52s-16-10.5-20-20.5C9 23 14.2 15 22 15c4.6 0 8 2.5 10 5.8C34 17.5 37.4 15 42 15c7.8 0 13 8 10 16.5C48 41.5 32 52 32 52z" fill="#FF8BB6" stroke="#2C1620" stroke-width="2.6" stroke-linejoin="round"/>
        </svg>
        <p>Chapter 01 · Hello!</p>
      </div>`
    );

    // Leaf 0 (Top Sketchbook Cover)
    const cover = document.createElement('div');
    cover.className = 'intro-leaf intro-leaf-cover';
    cover.appendChild(buildSpine());

    const label = document.createElement('div');
    label.className = 'intro-cover-label';
    label.innerHTML = `
      <span class="washi-tape tape-left" aria-hidden="true"></span>
      <span class="washi-tape tape-right" aria-hidden="true"></span>
      <p class="intro-cover-pill">Computer Engineering · Tech Lab</p>
      <p class="intro-cover-title"><span class="name-highlight">Alex's</span> Sketchbook</p>
      <p class="intro-cover-sub">Electronics · IoT · Public Speaking</p>
      <div class="intro-stamp-zone" aria-hidden="true">
        <span class="intro-boop">Boop!</span>
        <svg class="intro-paw-stamp" viewBox="0 0 64 64">
          <g fill="#FF6B9F" stroke="#2C1620" stroke-width="2.6" stroke-linejoin="round">
            <ellipse cx="15" cy="27" rx="5.2" ry="7" transform="rotate(-18 15 27)"/>
            <ellipse cx="26" cy="17" rx="5.4" ry="7.4" transform="rotate(-6 26 17)"/>
            <ellipse cx="38" cy="17" rx="5.4" ry="7.4" transform="rotate(6 38 17)"/>
            <ellipse cx="49" cy="27" rx="5.2" ry="7" transform="rotate(18 49 27)"/>
            <path d="M32 30c-6.8 0-14.5 8.5-15.4 15.4-.8 5.8 4.4 8.6 9.6 6.8 2.4-.8 4.1-1.6 5.8-1.6s3.4.8 5.8 1.6c5.2 1.8 10.4-1 9.6-6.8C46.5 38.5 38.8 30 32 30z"/>
          </g>
        </svg>
        <svg class="intro-sparkles" viewBox="0 0 72 56">
          <path d="M16 14l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" fill="#FFE58F" stroke="#2C1620" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M48 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF8BB6" stroke="#2C1620" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M58 32l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z" fill="#C6F3DF" stroke="#2C1620" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
      </div>
    `;

    const pawArm = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    pawArm.setAttribute('viewBox', '0 0 150 150');
    pawArm.setAttribute('class', 'intro-paw-arm');
    pawArm.setAttribute('aria-hidden', 'true');
    pawArm.innerHTML = `
      <g stroke="#2C1620" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M58 70 L94 148 L142 126 L102 48 Z" fill="#FFFDF7"/>
        <path d="M68 92 Q85 84 100 78" fill="none" stroke="#FF8BB6" stroke-width="5"/>
        <path d="M77 110 Q95 101 111 94" fill="none" stroke="#FF8BB6" stroke-width="5"/>
        <ellipse cx="66" cy="54" rx="28" ry="26" transform="rotate(-22 66 54)" fill="#FFFDF7"/>
        <ellipse cx="42" cy="40" rx="8" ry="10" transform="rotate(-30 42 40)" fill="#FFFDF7"/>
        <ellipse cx="58" cy="29" rx="8" ry="10" transform="rotate(-12 58 29)" fill="#FFFDF7"/>
        <ellipse cx="77" cy="31" rx="8" ry="10" transform="rotate(8 77 31)" fill="#FFFDF7"/>
        <ellipse cx="90" cy="44" rx="7.5" ry="9.5" transform="rotate(26 90 44)" fill="#FFFDF7"/>
        <circle cx="67" cy="56" r="10" fill="#FF8BB6"/>
      </g>
    `;

    cover.append(label, pawArm);

    intro.append(veil, leaf3, leaf2, leaf1, cover);
    document.body.appendChild(intro);

    const anims = [];
    const timers = [];
    let closed = false;
    let revealed = false;
    let skipping = false;

    function revealSite() {
      if (revealed || closed) return;
      revealed = true;
      document.documentElement.classList.add('intro-revealing');
      document.documentElement.classList.remove('intro-staging');
      window.dispatchEvent(new CustomEvent('sketchbook:intro-reveal'));
      settleTimer = setTimeout(() => {
        document.documentElement.classList.remove('intro-revealing');
        settleTimer = null;
      }, 1150);
    }

    function finish(immediate = false) {
      if (closed) return;
      closed = true;
      if (!revealed && !immediate) revealSite();
      timers.forEach((t) => clearTimeout(t));
      anims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore
        }
      });
      document.removeEventListener('keydown', onKeyDown);
      intro.remove();
      activeCleanup = null;
      markDone(immediate && !revealed);
    }

    function skipWithFade() {
      if (closed || skipping) return;
      skipping = true;
      revealSite();
      intro.style.pointerEvents = 'none';
      if (typeof intro.animate === 'function') {
        const fade = intro.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
        );
        anims.push(fade);
        fade.onfinish = () => finish(true);
        timers.push(setTimeout(() => finish(true), 260));
      } else {
        finish(true);
      }
    }

    function onKeyDown(event) {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        skipWithFade();
      }
    }

    activeCleanup = finish;
    intro.addEventListener('click', skipWithFade);
    document.addEventListener('keydown', onKeyDown);

    if (typeof intro.animate !== 'function') {
      revealSite();
      finish(true);
      return;
    }

    const pawStamp = label.querySelector('.intro-paw-stamp');
    const boop = label.querySelector('.intro-boop');
    const sparkles = label.querySelectorAll('.intro-sparkles path');
    const pageEase = 'cubic-bezier(0.37, 0, 0.18, 1)';

    // 1. Cover card gently settles
    anims.push(
      label.animate(
        [
          { opacity: 0, transform: 'translateY(14px) scale(0.95) rotate(-1deg)' },
          { opacity: 1, transform: 'translateY(0) scale(1) rotate(-0.4deg)' }
        ],
        { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      )
    );

    // 2. Cartoon cat paw swoops in smoothly, stamps "Boop!", and retracts
    anims.push(
      pawArm.animate(
        [
          { opacity: 0, transform: 'translate(160px, 130px) rotate(14deg)' },
          { opacity: 1, transform: 'translate(10px, 12px) rotate(-4deg) scale(1)', offset: 0.34 },
          { opacity: 1, transform: 'translate(0px, 6px) rotate(-8deg) scale(0.92)', offset: 0.48 },
          { opacity: 1, transform: 'translate(34px, 28px) rotate(6deg) scale(1)', offset: 0.72 },
          { opacity: 0, transform: 'translate(190px, 150px) rotate(16deg)' }
        ],
        { duration: 640, delay: 140, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      )
    );

    if (pawStamp) {
      anims.push(
        pawStamp.animate(
          [
            { opacity: 0, transform: 'scale(1.45) rotate(-18deg)' },
            { opacity: 1, transform: 'scale(0.95) rotate(-8deg)', offset: 0.55 },
            { opacity: 1, transform: 'scale(1) rotate(-10deg)' }
          ],
          { duration: 240, delay: 430, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
        )
      );
    }

    if (boop) {
      anims.push(
        boop.animate(
          [
            { opacity: 0, transform: 'translateY(8px) scale(0.7) rotate(-8deg)' },
            { opacity: 1, transform: 'translateY(0) scale(1) rotate(-5deg)' }
          ],
          { duration: 240, delay: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
        )
      );
    }

    sparkles.forEach((sp, idx) => {
      const dx = (idx - 1) * 10;
      const dy = idx === 1 ? -14 : -8;
      anims.push(
        sp.animate(
          [
            { opacity: 0, transform: 'translate(0, 4px) scale(0.4)' },
            { opacity: 1, transform: `translate(${dx}px, ${dy}px) scale(1.1)`, offset: 0.5 },
            { opacity: 0.9, transform: `translate(${dx}px, ${dy - 4}px) scale(0.95)` }
          ],
          { duration: 340, delay: 440 + idx * 30, easing: 'ease-out', fill: 'both' }
        )
      );
    });

    // 3. Smooth multi-page cascade without backface-90deg pop + synchronized live Hero reveal
    const turns = [
      { el: cover, delay: 960, duration: 1020 },
      { el: leaf1, delay: 1280, duration: 940 },
      { el: leaf2, delay: 1600, duration: 900 }
    ];

    turns.forEach(({ el, delay, duration }) => {
      const frames = [
        { transform: 'translateX(0) rotateY(0deg)', opacity: 1 },
        { transform: 'translateX(-4vw) rotateY(-20deg)', opacity: 1, offset: 0.28 },
        { transform: 'translateX(-18vw) rotateY(-50deg)', opacity: 0.85, offset: 0.72 },
        { transform: 'translateX(-30vw) rotateY(-62deg)', opacity: 0 }
      ];
      anims.push(el.animate(frames, { duration, delay, easing: pageEase, fill: 'forwards' }));
    });

    // Final leaf lifts, glides sideways (keeping Z >= 0 so Chromium never culls it), and dissolves smoothly into the live Hero
    anims.push(
      leaf3.animate(
        [
          { transform: 'translateX(0) rotateY(0deg)', opacity: 1 },
          { transform: 'translateX(-3vw) rotateY(-18deg)', opacity: 1, offset: 0.24 },
          { transform: 'translateX(-14vw) rotateY(-40deg)', opacity: 0.72, offset: 0.56 },
          { transform: 'translateX(-22vw) rotateY(-52deg)', opacity: 0.22, offset: 0.84 },
          { transform: 'translateX(-26vw) rotateY(-56deg)', opacity: 0 }
        ],
        { duration: 1120, delay: 1900, easing: 'cubic-bezier(0.25, 0.72, 0.18, 1)', fill: 'forwards' }
      )
    );

    const leaf3Doodle = leaf3.querySelector('.intro-inner-doodle');
    if (leaf3Doodle) {
      anims.push(
        leaf3Doodle.animate(
          [
            { opacity: 1, transform: 'translateX(0) scale(1)' },
            { opacity: 0, transform: 'translateX(-18px) scale(0.96)' }
          ],
          { duration: 520, delay: 1920, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
        )
      );
    }

    anims.push(
      veil.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 980, delay: 1900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      )
    );

    timers.push(setTimeout(revealSite, 2040));
    timers.push(setTimeout(() => { intro.style.pointerEvents = 'none'; }, 2580));
    timers.push(setTimeout(() => finish(true), 3040));
  }

  window.playSketchbookIntro = playSketchbookIntro;

  const replayBtn = document.getElementById('replayIntroBtn');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      playSketchbookIntro(true);
    });
  }

  playSketchbookIntro(false);
})();
