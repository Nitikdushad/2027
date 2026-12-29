/* ==========================================================================
   SHREE RAM REAL ESTATE — NEW YEAR 2027 CELEBRATION ENGINE
   - Physically modeled golden fireworks (rockets, trails, chrysanthemums, willows)
   - Elegant falling golden particles & bokeh shimmer in Hero
   - Subtle sparkling dust inside the Section 6 Royal Gold band
   - On-demand Grand Finale & Celebration Confetti shower
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const GOLD_PALETTE = [
    '#FFF5C8',
    '#F5D77A',
    '#E8C153',
    '#D4AF37',
    '#FFE6A3',
    '#F2E2BA',
    '#FFFFFF'
  ];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* ------------------------------------------------------------------------
     1. HERO GOLDEN FIREWORKS & FALLING PARTICLES
  ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById('fireworksCanvas');
  const heroSection = heroCanvas ? heroCanvas.parentElement : document.getElementById('home');
  const toggleBtn = document.getElementById('toggleFireworksBtn');
  const finaleBtn = document.getElementById('grandFinaleBtn');
  const pauseIcon = document.getElementById('fwPauseIcon');
  const playIcon = document.getElementById('fwPlayIcon');

  if (heroCanvas && heroSection) {
    const ctx = heroCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let running = !prefersReduced;
    let rafId = null;
    let isHeroVisible = true;
    let autoLaunchTimer = 0;
    let nextLaunchDelay = rand(55, 110);

    const rockets = [];
    const sparks = [];
    const goldDust = [];

    function resizeHeroCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = heroSection.clientWidth;
      height = heroSection.clientHeight;
      heroCanvas.width = Math.floor(width * dpr);
      heroCanvas.height = Math.floor(height * dpr);
      heroCanvas.style.width = width + 'px';
      heroCanvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initGoldDust();
    }

    function initGoldDust() {
      goldDust.length = 0;
      const count = Math.min(130, Math.max(54, Math.floor(width / 12)));
      for (let i = 0; i < count; i++) {
        const isBokeh = Math.random() < 0.14;
        goldDust.push({
          x: rand(0, width),
          y: rand(0, height),
          r: isBokeh ? rand(4.5, 8.5) : rand(0.9, 3.0),
          vy: isBokeh ? rand(0.14, 0.36) : rand(0.28, 0.96),
          vx: rand(-0.24, 0.24),
          sway: rand(0, Math.PI * 2),
          swaySpeed: rand(0.008, 0.025),
          alpha: isBokeh ? rand(0.1, 0.28) : rand(0.3, 0.92),
          color: pick(GOLD_PALETTE),
          twinkle: rand(0.012, 0.035),
          isBokeh
        });
      }
    }

    function createRocket(targetX, targetY) {
      const startX = targetX !== undefined ? targetX + rand(-35, 35) : rand(width * 0.12, width * 0.88);
      const startY = height + 12;
      const tx = targetX !== undefined ? targetX : startX + rand(-60, 60);
      const ty = targetY !== undefined ? targetY : rand(height * 0.12, height * 0.44);
      const dx = tx - startX;
      const dy = ty - startY;
      const dist = Math.hypot(dx, dy) || 1;
      const speed = rand(6.8, 9.6);
      rockets.push({
        x: startX,
        y: startY,
        vx: (dx / dist) * speed,
        vy: (dy / dist) * speed,
        targetY: ty,
        trail: [],
        color: pick(GOLD_PALETTE),
        kind: Math.random() < 0.34 ? 'willow' : Math.random() < 0.55 ? 'double' : 'chrysanthemum'
      });
    }

    function explode(x, y, kind) {
      const isWillow = kind === 'willow';
      const isDoubleRing = kind === 'double';
      const count = isWillow ? 84 : isDoubleRing ? 72 : Math.floor(rand(62, 92));
      const baseColor = pick(['#F5D77A', '#FFE7A3', '#D4AF37', '#FFF4CE', '#FFD86B']);
      const accentColor = '#FFFFFF';

      // Center luminous burst glow
      sparks.push({
        x,
        y,
        vx: 0,
        vy: 0,
        r: isWillow ? 58 : 74,
        alpha: 0.72,
        decay: 0.068,
        color: '#FFF4C4',
        isFlash: true
      });

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + rand(-0.06, 0.06);
        const speed = isWillow ? rand(1.3, 4.9) : rand(1.8, 6.2);
        const ringFactor = isDoubleRing ? (i % 2 === 0 ? 1 : 0.56) : i % 3 === 0 ? 0.62 : 1;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed * ringFactor,
          vy: Math.sin(angle) * speed * ringFactor,
          prevX: x,
          prevY: y,
          drag: isWillow ? 0.968 : 0.958,
          gravity: isWillow ? 0.072 : 0.048,
          alpha: 1,
          decay: isWillow ? rand(0.0075, 0.0135) : rand(0.0105, 0.019),
          size: rand(1.35, 2.8),
          color: Math.random() < 0.26 ? accentColor : Math.random() < 0.58 ? baseColor : pick(GOLD_PALETTE),
          flicker: Math.random() < 0.48
        });
      }

      // Inner champagne shimmer core
      if (isDoubleRing || Math.random() < 0.5) {
        for (let j = 0; j < 18; j++) {
          const a2 = (Math.PI * 2 * j) / 18 + rand(-0.1, 0.1);
          const sp = rand(0.8, 2.1);
          sparks.push({
            x,
            y,
            vx: Math.cos(a2) * sp,
            vy: Math.sin(a2) * sp,
            prevX: x,
            prevY: y,
            drag: 0.95,
            gravity: 0.035,
            alpha: 0.95,
            decay: rand(0.015, 0.025),
            size: rand(1.4, 2.4),
            color: '#FFF9DE',
            flicker: true
          });
        }
      }
    }

    function launchGrandFinale() {
      const bursts = 9;
      for (let i = 0; i < bursts; i++) {
        setTimeout(() => {
          const tx = rand(width * 0.1, width * 0.9);
          const ty = rand(height * 0.12, height * 0.42);
          createRocket(tx, ty);
        }, i * 210);
      }
      if (!running) {
        running = true;
        updateToggleUI();
        loop();
      }
    }

    function updateToggleUI() {
      if (!toggleBtn || !pauseIcon || !playIcon) return;
      pauseIcon.classList.toggle('hidden', !running);
      playIcon.classList.toggle('hidden', running);
      toggleBtn.setAttribute('aria-label', running ? 'Pause fireworks animation' : 'Resume fireworks animation');
    }

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);

      // Falling Golden Particles (subtle champagne bokeh + crisp gold dust)
      for (let i = 0; i < goldDust.length; i++) {
        const p = goldDust[i];
        p.sway += p.swaySpeed;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.sway) * 0.3;
        p.alpha += Math.sin(p.sway * 2.2) * p.twinkle;

        if (p.y > height + 12) {
          p.y = -12;
          p.x = rand(0, width);
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const maxA = p.isBokeh ? 0.3 : 0.95;
        const a = Math.max(0.08, Math.min(maxA, p.alpha));
        ctx.save();
        ctx.globalAlpha = a;
        if (p.isBokeh) {
          const bGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          bGrad.addColorStop(0, p.color);
          bGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
          ctx.fillStyle = bGrad;
        } else {
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#F5D77A';
          ctx.shadowBlur = p.r > 2 ? 14 : 7;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Auto fireworks launch (livelier celebration cadence)
      autoLaunchTimer++;
      if (autoLaunchTimer >= nextLaunchDelay && rockets.length < 5) {
        createRocket();
        if (Math.random() < 0.45) {
          setTimeout(() => createRocket(), 220);
        }
        autoLaunchTimer = 0;
        nextLaunchDelay = rand(46, 95);
      }

      // Additive glow for fireworks
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Rockets ascending
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 12) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.045;

        // Draw golden comet trail
        if (r.trail.length > 1) {
          for (let j = 1; j < r.trail.length; j++) {
            const alpha = (j / r.trail.length) * 0.7;
            ctx.strokeStyle = `rgba(245, 215, 122, ${alpha})`;
            ctx.lineWidth = (j / r.trail.length) * 2.5;
            ctx.beginPath();
            ctx.moveTo(r.trail[j - 1].x, r.trail[j - 1].y);
            ctx.lineTo(r.trail[j].x, r.trail[j].y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = '#FFF6D6';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.4) {
          explode(r.x, r.y, r.kind);
          rockets.splice(i, 1);
        }
      }

      // Firework sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        if (s.isFlash) {
          const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
          grad.addColorStop(0, `rgba(255, 244, 198, ${s.alpha})`);
          grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
          s.alpha -= s.decay;
          s.r *= 1.06;
          if (s.alpha <= 0) sparks.splice(i, 1);
          continue;
        }

        s.prevX = s.x;
        s.prevY = s.y;
        s.vx *= s.drag;
        s.vy *= s.drag;
        s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flickerAlpha = s.flicker && Math.random() < 0.25 ? s.alpha * 0.35 : s.alpha;
        ctx.globalAlpha = Math.max(0, flickerAlpha);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.prevX, s.prevY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.fillStyle = '#FFF9DF';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function loop() {
      if (!running || !isHeroVisible) {
        rafId = null;
        return;
      }
      renderFrame();
      rafId = requestAnimationFrame(loop);
    }

    // Initialize
    resizeHeroCanvas();
    window.addEventListener('resize', resizeHeroCanvas, { passive: true });

    // Kick off welcoming 5-burst golden salute right after preloader
    if (running) {
      setTimeout(() => {
        createRocket(width * 0.18, height * 0.28);
        setTimeout(() => createRocket(width * 0.82, height * 0.26), 210);
        setTimeout(() => createRocket(width * 0.36, height * 0.18), 440);
        setTimeout(() => createRocket(width * 0.64, height * 0.19), 660);
        setTimeout(() => createRocket(width * 0.5, height * 0.15), 880);
      }, 780);
      loop();
    } else {
      updateToggleUI();
      // Draw static elegant golden dust frame for reduced-motion preference
      renderFrame();
    }

    // Observe visibility to save CPU when scrolled away
    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible && running && !rafId) {
            loop();
          }
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroSection);
    }

    // Interactive click-to-fireworks on hero background
    heroSection.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      const rect = heroSection.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      explode(x, y, Math.random() < 0.4 ? 'willow' : 'chrysanthemum');
      if (!running) {
        running = true;
        updateToggleUI();
        loop();
      }
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        running = !running;
        updateToggleUI();
        if (running && isHeroVisible && !rafId) {
          loop();
        }
      });
    }

    if (finaleBtn) {
      finaleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        launchGrandFinale();
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. SUBTLE SPARKLE DUST FOR GREETING & SECTION 6 ROYAL GOLD BAND
  ------------------------------------------------------------------------ */
  function attachAmbientSparkles(canvasId, fillRgba, maxCount, vyMin, vyMax) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || prefersReduced) return;
    const cCtx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    let cw = 0;
    let ch = 0;
    const specks = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = parent.clientWidth;
      ch = parent.clientHeight;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      specks.length = 0;
      const count = Math.min(maxCount, Math.max(18, Math.floor(cw / 26)));
      for (let i = 0; i < count; i++) {
        specks.push({
          x: rand(0, cw),
          y: rand(0, ch),
          r: rand(1.1, 3.3),
          vy: rand(vyMin, vyMax),
          phase: rand(0, Math.PI * 2)
        });
      }
    }

    let visible = false;
    function draw() {
      if (!visible) return;
      cCtx.clearRect(0, 0, cw, ch);
      for (const s of specks) {
        s.y += s.vy;
        s.phase += 0.028;
        if (s.y < -10) {
          s.y = ch + 10;
          s.x = rand(0, cw);
        }
        const a = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(s.phase));
        cCtx.fillStyle = fillRgba(a);
        cCtx.beginPath();
        cCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        cCtx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        const nowVis = entries[0].isIntersecting;
        if (nowVis && !visible) {
          visible = true;
          draw();
        } else {
          visible = nowVis;
        }
      }).observe(parent);
    }
  }

  attachAmbientSparkles(
    'greetingSparklesCanvas',
    (a) => `rgba(245, 215, 122, ${a})`,
    52,
    -0.38,
    -0.12
  );
  attachAmbientSparkles(
    'goldSparklesCanvas',
    (a) => `rgba(255, 252, 236, ${a})`,
    54,
    -0.45,
    -0.15
  );

  /* ------------------------------------------------------------------------
     3. GLOBAL CELEBRATION CONFETTI SHOWER (Triggered from Greeting Card)
  ------------------------------------------------------------------------ */
  const celCanvas = document.getElementById('celebrationCanvas');
  window.triggerGoldenCelebration = function () {
    if (!celCanvas) return;
    const cCtx = celCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    celCanvas.width = Math.floor(cw * dpr);
    celCanvas.height = Math.floor(ch * dpr);
    cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const confetti = [];
    const total = 115;
    for (let i = 0; i < total; i++) {
      confetti.push({
        x: rand(cw * 0.1, cw * 0.9),
        y: rand(-60, ch * 0.15),
        w: rand(5, 11),
        h: rand(3, 6),
        vx: rand(-2.8, 2.8),
        vy: rand(2.2, 6.2),
        rot: rand(0, Math.PI * 2),
        vRot: rand(-0.14, 0.14),
        color: pick(['#D4AF37', '#F5D77A', '#FFF4C8', '#FFFFFF', '#E8D5B0', '#B88A1F']),
        alpha: 1
      });
    }

    let frame = 0;
    function step() {
      frame++;
      cCtx.clearRect(0, 0, cw, ch);
      let alive = 0;
      for (const p of confetti) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.vx *= 0.992;
        p.rot += p.vRot;
        if (frame > 95) p.alpha -= 0.018;
        if (p.alpha > 0.02 && p.y < ch + 40) {
          alive++;
          cCtx.save();
          cCtx.translate(p.x, p.y);
          cCtx.rotate(p.rot);
          cCtx.globalAlpha = Math.max(0, p.alpha);
          cCtx.fillStyle = p.color;
          cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          cCtx.restore();
        }
      }
      if (alive > 0) {
        requestAnimationFrame(step);
      } else {
        cCtx.clearRect(0, 0, cw, ch);
      }
    }
    requestAnimationFrame(step);
  };
})();
