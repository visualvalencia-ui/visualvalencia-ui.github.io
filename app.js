(function () {
  'use strict';

  const REELS = [
    {
      id: 'ai-03',
      category: 'ai',
      title: 'Animación 3D IA · Nutrición',
      metric: 'IA Storytelling',
      hookNote: 'Personajes 3D + lip-sync (0–3s)',
      ratio: '9:16',
      thumb: '/assets/thumbs/ai03_3d_nutrition.jpg',
      webp: '/assets/thumbs/ai03_3d_nutrition.webp',
      width: 560,
      height: 996,
      driveId: '17qiywooiJqYNCsMuyZ2sBTWkybVB1lFG',
      desc: 'Anuncio vertical con personajes 3D generados con IA, lip-sync y narrativa de respuesta directa para detener el scroll en 3 segundos.'
    },
    {
      id: 'ai-04',
      category: 'ai',
      title: 'VSL Salud IA · Tiroides',
      metric: 'Direct Response IA',
      hookNote: 'Storytelling médico visual',
      ratio: '9:16',
      thumb: '/assets/thumbs/ai04_thyroid_vsl.jpg',
      webp: '/assets/thumbs/ai04_thyroid_vsl.webp',
      width: 560,
      height: 996,
      driveId: '1hJ4KUQ99OMBT19NSrh4reRqQ4Acm3yUe',
      desc: 'Micro-VSL de salud producido con IA generativa para explicar síntomas complejos de forma visual, empática y orientada a conversión.'
    },
    {
      id: 'ad-01',
      category: 'paid',
      title: 'Direct Response · Ad A',
      metric: '2.6% CTR',
      hookNote: 'Hook POV Split-Screen (0–3s)',
      ratio: '9:16',
      thumb: '/assets/thumbs/ad01_ctr26.jpg',
      webp: '/assets/thumbs/ad01_ctr26.webp',
      width: 560,
      height: 996,
      driveId: '1EQXWrW9kNY6tHh8uBmkXWmuh8S0Affd8',
      desc: 'Anuncio de respuesta directa para infoproducto (María Montemayor) con hook visual en 3 segundos y CTA directo a registro.'
    },
    {
      id: 'ai-05',
      category: 'ai',
      title: 'Hook Dramático IA · Negocios',
      metric: 'Thumbstop IA',
      hookNote: 'Apertura cinematográfica IA',
      ratio: '9:16',
      thumb: '/assets/thumbs/ai05_hook_business.jpg',
      webp: '/assets/thumbs/ai05_hook_business.webp',
      width: 560,
      height: 996,
      driveId: '1IPYlwXvq1nf0H4AKXg5AQFWi1wee3eur',
      desc: 'Anuncio B2B/negocios con gancho cinematográfico generado con IA para romper el patrón visual del feed y llevar al CTA.'
    },
    {
      id: 'ai-06',
      category: 'ai',
      title: 'Avatar & Compuesto IA · Ads',
      metric: 'Escala IA',
      hookNote: 'Avatar + escenarios generativos',
      ratio: '9:16',
      thumb: '/assets/thumbs/ai06_avatar_business.jpg',
      webp: '/assets/thumbs/ai06_avatar_business.webp',
      width: 560,
      height: 747,
      driveId: '1G5GcU3wEOlxcoM3nubTZ_0un3rV92ZqR',
      desc: 'Composición híbrida con avatar y escenarios IA para producir variantes de anuncios de negocios sin depender de rodajes físicos.'
    },
    {
      id: 'ad-02',
      category: 'paid',
      title: 'Hook Test · Variante B',
      metric: 'Test A/B',
      hookNote: 'Objeción real en sticker nativo',
      ratio: '9:16',
      thumb: '/assets/thumbs/ad02_hookb.jpg',
      webp: '/assets/thumbs/ad02_hookb.webp',
      width: 560,
      height: 996,
      driveId: '13ii6_VAXSlfhBx64SqKtf-P0rJhT4eTb',
      desc: 'Variación de gancho inicial diseñada para reducir fatiga publicitaria y optimizar costo por registro frente a la pieza control.'
    },
    {
      id: 'ad-03',
      category: 'paid',
      title: 'Funnel de Registro',
      metric: 'Leads · Meta Ads',
      hookNote: 'Plano disruptivo + invitación',
      ratio: '9:16',
      thumb: '/assets/thumbs/ad03_funnel.jpg',
      webp: '/assets/thumbs/ad03_funnel.webp',
      width: 560,
      height: 996,
      driveId: '1n70bsdgA02-53PMZZWCDgoPci5_LyDc5',
      desc: 'Pieza vertical de captación para lanzamiento digital combinando encuadre llamativo, prueba social y llamado claro.'
    },
    {
      id: 'ad-04',
      category: 'organic',
      title: 'Talking Head · Retención',
      metric: 'Short-Form',
      hookNote: 'Motion graphics + subtítulos',
      ratio: '9:16',
      thumb: '/assets/thumbs/ad04_talking.jpg',
      webp: '/assets/thumbs/ad04_talking.webp',
      width: 560,
      height: 996,
      driveId: '1yeuY6xCOrvwM7oS592cooSObhMmFvn2L',
      desc: 'Edición vertical para creador tech con apoyo gráfico dinámico, micro-cortes y lectura veloz en feed.'
    },
    {
      id: 'ai-01',
      category: 'ai',
      title: 'Comercial IA · Etérea',
      metric: 'IA Generativa',
      hookNote: 'Runway · Kling · Veo',
      ratio: '9:16',
      thumb: '/assets/thumbs/ai01_eterea.jpg',
      webp: '/assets/thumbs/ai01_eterea.webp',
      width: 560,
      height: 996,
      driveId: '1Uuk5skJmE6qpPf_vGxVXgsMjLzuoLMej',
      desc: 'Comercial vertical producido con flujos de IA generativa y dirección de arte comercial sin costos de rodaje tradicional.'
    }
  ];

  const HORIZONTAL_SAMPLES = {
    showreel: {
      id: 'showreel',
      title: 'Showreel Senior Producer',
      metric: 'Showreel · 16:9',
      ratio: '16:9',
      nativeVideo: '/assets/reel-full.mp4',
      driveId: '1nJNnDVssA6hAzgfqTjINELxVhNsHaRDD',
      desc: 'Compilación de 60 segundos con dirección audiovisual, campañas digitales, comerciales y postproducción.'
    },
    eanx: {
      id: 'eanx',
      title: 'Teaser EdTech · Universidad EAN (EANX)',
      metric: 'E-Learning · 16:9',
      ratio: '16:9',
      driveId: '1ayzWxjCuXG8JphSf2fFPijTTn2OoIvB1',
      desc: 'Producción y montaje promocional para plataforma educativa digital con ritmo ágil orientado a inscripción y claridad pedagógica.'
    },
    bmw: {
      id: 'bmw',
      title: 'Producción Comercial · BMW',
      metric: 'Realización · 16:9',
      ratio: '16:9',
      driveId: '12b6DswFVcpYRuL8Ihj0xZ7EAYWU2Ih09',
      desc: 'Dirección de fotografía, detalle visual y postproducción de alto estándar para marca corporativa.'
    }
  };

  const pageKey = window.location.pathname.includes('/cursos') ? 'cursos' : 'home';

  function trackEvent(name, data) {
    try {
      if (typeof window.va === 'function') {
        window.va('event', { name, data });
      }
    } catch (_) {}
  }

  function getActiveIntentKey() {
    const active = document.querySelector('.intent.is-active');
    if (active && active.dataset.intentKey) return active.dataset.intentKey;
    return pageKey === 'cursos' ? 'grabar_bogota' : 'video_ads_paid';
  }

  // Dark-only mode
  document.documentElement.setAttribute('data-theme', 'dark');

  // Render 9:16 Reels Feed (when present on /)
  const feed = document.getElementById('reelsFeed');
  if (feed) {
    REELS.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'reel-item';
      btn.dataset.category = item.category;
      btn.innerHTML = `
        <div class="reel-item__phone">
          <div class="reel-item__screen">
            <picture>
              <source srcset="${item.webp}" type="image/webp" />
              <img src="${item.thumb}" alt="${item.title}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" />
            </picture>
            <div class="reel-item__grad" aria-hidden="true"></div>
            <span class="reel-item__metric">${item.metric}</span>
            <span class="reel-item__play" aria-hidden="true"></span>
            <span class="reel-item__overlay-title">${item.hookNote}</span>
          </div>
        </div>
        <div class="reel-item__meta">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      `;
      btn.addEventListener('click', () => openModal(item));
      feed.appendChild(btn);
    });

    const fBtns = document.querySelectorAll('.f-btn');
    fBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const cat = b.dataset.filter;
        fBtns.forEach((x) => {
          x.classList.toggle('is-active', x === b);
          x.setAttribute('aria-selected', String(x === b));
        });
        feed.querySelectorAll('.reel-item').forEach((card) => {
          card.classList.toggle('is-hidden', cat !== 'all' && card.dataset.category !== cat);
        });
      });
    });
  }

  // Modal Engine (shared across / and /cursos/)
  const modal = document.getElementById('videoModal');
  const modalBox = document.getElementById('modalBox');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalPlayer = document.getElementById('modalPlayer');
  const modalDrive = document.getElementById('modalDrive');
  const heroVideo = document.getElementById('heroPhoneVideo');

  function openModal(item) {
    if (!modal || !item) return;
    trackEvent('video_open', {
      page: pageKey,
      video_id: item.id || 'video',
      ratio: item.ratio || '16:9'
    });
    modalBox.classList.toggle('is-vertical', item.ratio === '9:16');
    modalTag.textContent = `${item.metric} · ${item.ratio}`;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalDrive.href = `https://drive.google.com/file/d/${item.driveId}/view`;
    modalPlayer.innerHTML = '';

    if (item.nativeVideo) {
      const v = document.createElement('video');
      v.src = item.nativeVideo;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      modalPlayer.appendChild(v);
    } else {
      const ifr = document.createElement('iframe');
      ifr.src = `https://drive.google.com/file/d/${item.driveId}/preview`;
      ifr.allow = 'autoplay; fullscreen; encrypted-media';
      ifr.allowFullscreen = true;
      modalPlayer.appendChild(ifr);
    }

    if (heroVideo && !heroVideo.paused) heroVideo.pause();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { modalPlayer.innerHTML = ''; }, 250);
    if (heroVideo) heroVideo.play().catch(() => {});
  }

  // Play triggers for both vertical (REELS) and horizontal (HORIZONTAL_SAMPLES)
  document.querySelectorAll('[data-play-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.playId;
      const found = REELS.find((r) => r.id === id) || HORIZONTAL_SAMPLES[id];
      if (found) openModal(found);
    });
  });

  const openShowreelBtn = document.getElementById('openShowreelBtn');
  if (openShowreelBtn) openShowreelBtn.addEventListener('click', () => openModal(HORIZONTAL_SAMPLES.showreel));
  const modalClose = document.getElementById('modalClose');
  const modalBg = document.getElementById('modalBg');
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBg) modalBg.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Smart WhatsApp & Email Intent Selector (CRO)
  const intents = document.querySelectorAll('.intent');
  const waBtn = document.getElementById('waSmartBtn');
  const emailBtn = document.getElementById('emailSmartBtn');

  function syncSmartCtas(btn) {
    if (!btn) return;
    const msg = btn.dataset.msg || '';
    const subject = btn.dataset.emailSubject || (
      pageKey === 'cursos'
        ? 'Cotización Grabación y Producción de Curso Online — visualvalencia.com/cursos/'
        : 'Cotización Video Ads con IA — visualvalencia.com'
    );
    if (waBtn && msg) {
      waBtn.href = `https://wa.me/573057635072?text=${encodeURIComponent(msg)}`;
    }
    if (emailBtn && msg) {
      emailBtn.href = `mailto:visualvalencia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    }
  }

  if (intents.length) {
    const initialActive = document.querySelector('.intent.is-active') || intents[0];
    syncSmartCtas(initialActive);

    intents.forEach((btn) => {
      btn.addEventListener('click', () => {
        intents.forEach((x) => {
          const isSelected = x === btn;
          x.classList.toggle('is-active', isSelected);
          if (x.getAttribute('role') === 'radio') {
            x.setAttribute('aria-checked', String(isSelected));
          }
        });
        syncSmartCtas(btn);
        trackEvent('intent_select', {
          page: pageKey,
          intent: btn.dataset.intentKey || 'unknown'
        });
      });
    });
  }

  // Differentiated WhatsApp click tracking (non-blocking)
  document.querySelectorAll('[data-track="whatsapp_hero"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('whatsapp_click', {
        page: pageKey,
        placement: 'hero',
        intent: pageKey === 'cursos' ? 'curso_hero' : 'video_ads_hero'
      });
    });
  });

  if (waBtn) {
    waBtn.addEventListener('click', () => {
      trackEvent('whatsapp_click', {
        page: pageKey,
        placement: 'intake',
        intent: getActiveIntentKey()
      });
    });
  }

  // Prefilled mailto & Copy email tracking (non-blocking)
  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      trackEvent('email_action', {
        page: pageKey,
        method: 'mailto',
        placement: 'intake',
        intent: getActiveIntentKey()
      });
    });
  }

  document.querySelectorAll('footer a[href^="mailto:"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('email_action', {
        page: pageKey,
        method: 'mailto',
        placement: 'footer',
        intent: pageKey === 'cursos' ? 'cursos_footer' : 'video_ads_footer'
      });
    });
  });

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      trackEvent('email_action', {
        page: pageKey,
        method: 'copy',
        placement: 'intake',
        intent: getActiveIntentKey()
      });
      try { await navigator.clipboard.writeText('visualvalencia@gmail.com'); } catch (_) {}
      copyBtn.textContent = '¡Correo copiado!';
      copyBtn.classList.add('is-copied');
      setTimeout(() => {
        copyBtn.textContent = 'Copiar visualvalencia@gmail.com';
        copyBtn.classList.remove('is-copied');
      }, 2200);
    });
  }

  // CV Download tracking (non-blocking)
  document.querySelectorAll('a[download]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('cv_download', {
        page: pageKey,
        placement: link.dataset.placement || 'bio'
      });
    });
  });

  // Cross-route navigation tracking (/ <-> /cursos/, non-blocking)
  document.querySelectorAll('a[href="/cursos/"], a[href="/"]').forEach((link) => {
    const targetHref = link.getAttribute('href');
    const targetRoute = targetHref === '/cursos/' ? 'cursos' : 'home';
    if (targetRoute !== pageKey) {
      link.addEventListener('click', () => {
        trackEvent('route_switch', {
          from: pageKey,
          to: targetRoute
        });
      });
    }
  });

  // Full-Page Interactive 9:16 Kinetic Sprite Ripple (Dark-Mode Only, pure black at rest)
  const fxCanvas = document.getElementById('heroFx');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (fxCanvas && !reduceMotion) {
    const ctx = fxCanvas.getContext('2d');
    const STEP = 26;
    const RADIUS = 235;
    let cw = 0;
    let ch = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cells = [];
    let trail = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let rafId = null;

    function buildGrid() {
      cw = Math.max(1, window.innerWidth);
      ch = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCanvas.width = cw * dpr;
      fxCanvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cells = [];
      const cols = Math.ceil(cw / STEP) + 1;
      const rows = Math.ceil(ch / STEP) + 1;
      const offX = (cw - (cols - 1) * STEP) * 0.5;
      const offY = (ch - (rows - 1) * STEP) * 0.5;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          cells.push({ x: offX + c * STEP, y: offY + r * STEP, energy: 0, angle: 0 });
        }
      }
      drawFrame();
    }

    function drawRoundBar(x, y, w, h, rad, angle) {
      ctx.save();
      ctx.translate(x, y);
      if (angle) ctx.rotate(angle);
      ctx.beginPath();
      ctx.roundRect(-w * 0.5, -h * 0.5, w, h, rad);
      ctx.fill();
      ctx.restore();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, cw, ch);
      let anyEnergy = false;

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.028;
        trail[i].r += 2.5;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        let target = 0;
        let targetAngle = 0;

        if (pointer.active) {
          const dx = cell.x - pointer.x;
          const dy = cell.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS) {
            const norm = dist / RADIUS;
            const ring = Math.sin(norm * Math.PI);
            const core = (1 - norm) * 0.45;
            target = Math.max(target, Math.min(1, ring * 0.95 + core));
            targetAngle = Math.atan2(dy, dx) * 0.22 * (1 - norm);
          }
        }

        for (let t = 0; t < trail.length; t++) {
          const tr = trail[t];
          const dist = Math.hypot(cell.x - tr.x, cell.y - tr.y);
          const band = Math.abs(dist - tr.r);
          if (band < 72) {
            const wave = (1 - band / 72) * tr.life * 0.85;
            if (wave > target) target = wave;
          }
        }

        cell.energy += (target - cell.energy) * (target > cell.energy ? 0.22 : 0.085);
        cell.angle += (targetAngle - cell.angle) * 0.14;

        if (cell.energy < 0.004) cell.energy = 0;
        if (cell.energy > 0) anyEnergy = true;

        const e = cell.energy;
        if (e <= 0.008) continue;

        const barW = 2.0 + e * 4.4;
        const barH = 4.6 + e * 15.4;
        const alpha = e * 0.42;

        if (e > 0.14) {
          const mix = Math.min(1, (e - 0.14) * 1.35);
          const r = Math.round(215 - 156 * mix);
          const g = Math.round(220 + 14 * mix);
          const b = Math.round(230 - 108 * mix);
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
        }

        drawRoundBar(cell.x, cell.y, barW, barH, barW * 0.5, cell.angle);
      }

      if (anyEnergy || pointer.active || trail.length > 0) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
      }
    }

    function ensureLoop() {
      if (!rafId) rafId = requestAnimationFrame(drawFrame);
    }

    let lastTrailTime = 0;
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      const now = performance.now();
      if (now - lastTrailTime > 52) {
        trail.push({ x: pointer.x, y: pointer.y, r: 22, life: 0.76 });
        if (trail.length > 10) trail.shift();
        lastTrailTime = now;
      }
      ensureLoop();
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      pointer.active = false;
      ensureLoop();
    });

    window.addEventListener('resize', buildGrid);
    buildGrid();
  }
})();
