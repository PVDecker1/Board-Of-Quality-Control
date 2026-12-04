/* =========================================================================
   Subtle Deep-Space Starfield Backdrop (Zero Dependencies)
   Renders faint drifting stars with gentle twinkle & whispered parallax.
   Automatically honors prefers-reduced-motion and pauses on hidden tabs.
   ========================================================================= */

(function (global) {
  'use strict';

  const BQC = (global.BQC = global.BQC || {});

  function initStarfield() {
    const canvas = document.getElementById('starfield-canvas');
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let rafId = null;

    // Gentle pointer parallax target & smoothed current offset
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let offsetX = 0;
    let offsetY = 0;

    // Subtle Red Rising Solar System star palette (silver-white, gold glint, rare Mars amber)
    const STAR_PALETTE = [
      '226, 232, 240', // silver-white
      '226, 232, 240',
      '226, 232, 240',
      '203, 213, 225', // cool slate
      '243, 208, 89',  // distant gold
      '248, 113, 113'  // faint Mars ember
    ];

    function buildStars() {
      const area = width * height;
      const count = Math.max(48, Math.min(110, Math.round(area / 16500)));
      stars = [];

      for (let i = 0; i < count; i++) {
        const depth = 0.25 + Math.random() * 0.75; // parallax & drift layer
        const colorRgb = STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)];
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.55 + depth * 1.15,
          depth,
          baseAlpha: 0.14 + Math.random() * 0.42,
          twinkleSpeed: 0.4 + Math.random() * 1.2,
          twinklePhase: Math.random() * Math.PI * 2,
          driftX: (0.03 + depth * 0.06) * (Math.random() > 0.2 ? -1 : 1),
          driftY: -(0.015 + depth * 0.035),
          colorRgb
        });
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      drawFrame(performance.now(), false);
    }

    function drawFrame(now, animate) {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        offsetX += (targetOffsetX - offsetX) * 0.04;
        offsetY += (targetOffsetY - offsetY) * 0.04;
      }

      const t = now * 0.001;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (animate) {
          s.x += s.driftX;
          s.y += s.driftY;

          if (s.x < -12) s.x = width + 12;
          else if (s.x > width + 12) s.x = -12;
          if (s.y < -12) s.y = height + 12;
          else if (s.y > height + 12) s.y = -12;
        }

        const px = s.x + offsetX * s.depth;
        const py = s.y + offsetY * s.depth;
        const twinkle = animate
          ? 0.65 + 0.35 * Math.sin(t * s.twinkleSpeed + s.twinklePhase)
          : 0.85;
        const alpha = Math.min(0.85, s.baseAlpha * twinkle);

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.colorRgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    function loop(now) {
      if (reducedMotion || document.hidden) {
        rafId = null;
        return;
      }
      drawFrame(now, true);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (!reducedMotion && !document.hidden && rafId === null) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener('pointermove', (e) => {
      if (reducedMotion || width === 0 || height === 0) return;
      const nx = (e.clientX / width) - 0.5;
      const ny = (e.clientY / height) - 0.5;
      targetOffsetX = -nx * 14;
      targetOffsetY = -ny * 10;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        start();
      }
    });

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener('change', (e) => {
        reducedMotion = e.matches;
        if (reducedMotion && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
          drawFrame(performance.now(), false);
        } else {
          start();
        }
      });
    }

    resize();
    start();
  }

  window.addEventListener('DOMContentLoaded', initStarfield);

  BQC.SPACE = { initStarfield };
})(window);
