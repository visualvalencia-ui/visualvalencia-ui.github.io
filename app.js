/* ==========================================================================
   Camilo Valencia — Interactive Portfolio Engine
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Portfolio Catalog (100% Real Drive Assets) ---------- */
  const VERTICAL_ADS = [
    {
      id: 'ai-03',
      category: 'ai',
      title: 'Animación 3D IA · Nutrición',
      badge: 'IA Storytelling',
      ratio: '9:16',
      thumb: 'assets/thumbs/ai03_3d_nutrition.jpg',
      driveId: '17qiywooiJqYNCsMuyZ2sBTWkybVB1lFG',
      desc: 'Anuncio vertical con personajes 3D generados con IA, lip-sync y narrativa de respuesta directa para detener el scroll en los primeros 3 segundos.'
    },
    {
      id: 'ai-04',
      category: 'ai',
      title: 'VSL Salud IA · Tiroides',
      badge: 'Direct Response IA',
      ratio: '9:16',
      thumb: 'assets/thumbs/ai04_thyroid_vsl.jpg',
      driveId: '1hJ4KUQ99OMBT19NSrh4reRqQ4Acm3yUe',
      desc: 'Micro-VSL de salud producido con IA generativa para explicar síntomas complejos de forma visual, empática y orientada a conversión.'
    },
    {
      id: 'ad-01',
      category: 'ads',
      title: 'Direct Response · Ad A',
      badge: '2.6% CTR',
      ratio: '9:16',
      thumb: 'assets/thumbs/ad01_ctr26.jpg',
      driveId: '1EQXWrW9kNY6tHh8uBmkXWmuh8S0Affd8',
      desc: 'Anuncio de respuesta directa para infoproducto con gancho visual en los primeros 3 segundos, subtítulos de lectura ágil y CTA orientado a conversión.'
    },
    {
      id: 'ai-05',
      category: 'ai',
      title: 'Hook Dramático IA · Negocios',
      badge: 'Thumbstop IA',
      ratio: '9:16',
      thumb: 'assets/thumbs/ai05_hook_business.jpg',
      driveId: '1IPYlwXvq1nf0H4AKXg5AQFWi1wee3eur',
      desc: 'Anuncio B2B/negocios con gancho cinematográfico generado con IA para romper el patrón visual del feed y llevar al llamado a la acción.'
    },
    {
      id: 'ai-06',
      category: 'ai',
      title: 'Avatar & Compuesto IA · Ads',
      badge: 'Escala IA',
      ratio: '9:16',
      thumb: 'assets/thumbs/ai06_avatar_business.jpg',
      driveId: '1G5GcU3wEOlxcoM3nubTZ_0un3rV92ZqR',
      desc: 'Composición híbrida con avatar y escenarios IA para producir variantes de anuncios de negocios sin depender de rodajes físicos.'
    },
    {
      id: 'ad-02',
      category: 'ads',
      title: 'Hook Test · Variante B',
      badge: 'Test A/B',
      ratio: '9:16',
      thumb: 'assets/thumbs/ad02_hookb.jpg',
      driveId: '13ii6_VAXSlfhBx64SqKtf-P0rJhT4eTb',
      desc: 'Variación de gancho inicial diseñada para testear retención y optimizar el costo por registro frente a la pieza control en Paid Media.'
    },
    {
      id: 'ad-03',
      category: 'ads',
      title: 'Funnel de Registro',
      badge: 'Leads',
      ratio: '9:16',
      thumb: 'assets/thumbs/ad03_funnel.jpg',
      driveId: '1n70bsdgA02-53PMZZWCDgoPci5_LyDc5',
      desc: 'Pieza vertical de captación de registros para lanzamiento digital, equilibrando prueba social, ritmo sostenido y llamado a la acción directo.'
    },
    {
      id: 'ad-04',
      category: 'ads',
      title: 'Talking Head · Retención',
      badge: 'Short-Form',
      ratio: '9:16',
      thumb: 'assets/thumbs/ad04_talking.jpg',
      driveId: '1yeuY6xCOrvwM7oS592cooSObhMmFvn2L',
      desc: 'Edición vertical para marca personal con cortes dinámicos, b-roll contextual y jerarquía tipográfica para maximizar retención en Reels y Shorts.'
    },
    {
      id: 'ai-01',
      category: 'ai',
      title: 'Comercial IA · Etérea',
      badge: 'IA Generativa',
      ratio: '9:16',
      thumb: 'assets/thumbs/ai01_eterea.jpg',
      driveId: '1Uuk5skJmE6qpPf_vGxVXgsMjLzuoLMej',
      desc: 'Pieza publicitaria producida con flujos de video generativo (Runway, Kling, Veo) y dirección de arte comercial orientada a campañas digitales.'
    }
  ];

  const HORIZONTAL_EXTRAS = [
    {
      id: 'ex-reel',
      title: 'Showreel Senior Producer',
      meta: '16:9 · Dirección & Postproducción',
      badge: 'Showreel',
      ratio: '16:9',
      thumb: 'assets/thumbs/showreel.jpg',
      nativeVideo: 'assets/reel-full.mp4',
      driveId: '1nJNnDVssA6hAzgfqTjINELxVhNsHaRDD',
      desc: 'Compilación de dirección audiovisual, piezas comerciales, campañas digitales y postproducción de alto impacto.'
    },
    {
      id: 'ex-eanx',
      title: 'Teaser EdTech · EANX',
      meta: '16:9 · E-Learning & Lanzamiento',
      badge: 'EdTech',
      ratio: '16:9',
      thumb: 'assets/thumbs/ed02_eanx.jpg',
      driveId: '1ayzWxjCuXG8JphSf2fFPijTTn2OoIvB1',
      desc: 'Teaser promocional para producto educativo digital con narrativa ágil orientada a inscripción y posicionamiento.'
    },
    {
      id: 'ex-bmw',
      title: 'Comercial de Producto · BMW',
      meta: '16:9 · Marca & Storytelling',
      badge: 'Comercial',
      ratio: '16:9',
      thumb: 'assets/thumbs/cm01_bmw.jpg',
      driveId: '12b6DswFVcpYRuL8Ihj0xZ7EAYWU2Ih09',
      desc: 'Producción y montaje comercial destacando diseño, detalle visual y ritmo cinematográfico.'
    }
  ];

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Sticky Navbar & Mobile Drawer ---------- */
  const nav = document.querySelector('.nav');
  const burger = document.getElementById('navBurger');
  const drawer = document.getElementById('mobileDrawer');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 36);
  }, { passive: true });

  function toggleDrawer(force) {
    const open = typeof force === 'boolean' ? force : !drawer.classList.contains('is-open');
    drawer.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burger.addEventListener('click', () => toggleDrawer());
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleDrawer(false)));

  /* ---------- 2. Kinetic Hero Name (Variable Font Proximity) ---------- */
  const nameEl = document.getElementById('kineticName');
  const fullName = 'CAMILO VALENCIA';
  fullName.split('').forEach((ch, idx) => {
    const s = document.createElement('span');
    if (ch === ' ') {
      s.className = 'gap';
      s.textContent = ' ';
    } else {
      s.textContent = ch;
    }
    s.style.animationDelay = `${idx * 38}ms`;
    nameEl.appendChild(s);
  });

  const nameLetters = Array.from(nameEl.querySelectorAll('span:not(.gap)'));
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;

  if (finePointer && !reduceMotion) {
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    }, { passive: true });

    let rafId = null;
    const heroEl = document.querySelector('.hero');

    function animateLetters() {
      const rect = heroEl.getBoundingClientRect();
      if (rect.bottom > 0) {
        nameLetters.forEach((letter) => {
          const r = letter.getBoundingClientRect();
          const dist = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
          const k = Math.max(0, 1 - dist / 300);
          const wdth = (66 + 56 * k).toFixed(1);
          const wght = (260 + 420 * k).toFixed(0);
          letter.style.fontVariationSettings = `'wdth' ${wdth}, 'wght' ${wght}`;
        });
      }
      rafId = requestAnimationFrame(animateLetters);
    }
    rafId = requestAnimationFrame(animateLetters);
  }

  /* ---------- 3. Render 9:16 Video Ads Grid & Filters ---------- */
  const adsGrid = document.getElementById('adsGrid');

  VERTICAL_ADS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ad-card reveal';
    btn.dataset.category = item.category;
    btn.dataset.cursor = 'Play';
    btn.innerHTML = `
      <div class="ad-card__media">
        <img src="${item.thumb}" alt="${item.title}" loading="lazy" />
        <div class="ad-card__scrim" aria-hidden="true"></div>
        <span class="ad-card__badge lab">${item.badge}</span>
        <span class="ad-card__ratio lab">${item.ratio}</span>
        <span class="ad-card__play" aria-hidden="true"></span>
      </div>
      <div class="ad-card__meta">
        <div class="ad-card__head">
          <h3>${item.title}</h3>
        </div>
        <p>${item.desc}</p>
      </div>
    `;
    btn.addEventListener('click', () => openModal(item));
    adsGrid.appendChild(btn);
  });

  const filterButtons = document.querySelectorAll('.filter');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      adsGrid.querySelectorAll('.ad-card').forEach((card) => {
        const show = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-in');
      });
    });
  });

  /* ---------- 4. Render Secondary 16:9 Index + Hover Preview ---------- */
  const extraIndex = document.getElementById('extraIndex');
  const peekBox = document.getElementById('peekBox');
  const peekImg = document.getElementById('peekImg');

  HORIZONTAL_EXTRAS.forEach((item) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'index__row';
    row.dataset.cursor = 'Ver';
    row.innerHTML = `
      <span class="index__title">${item.title}</span>
      <span class="index__meta lab">
        <span>${item.meta}</span>
        <span aria-hidden="true">→</span>
      </span>
    `;
    row.addEventListener('click', () => openModal(item));

    if (finePointer && !reduceMotion) {
      row.addEventListener('mouseenter', () => {
        peekImg.src = item.thumb;
        peekBox.classList.add('is-on');
      });
      row.addEventListener('mousemove', (e) => {
        const x = Math.min(e.clientX + 24, window.innerWidth - 300);
        const y = Math.max(20, Math.min(e.clientY - 85, window.innerHeight - 190));
        peekBox.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      row.addEventListener('mouseleave', () => {
        peekBox.classList.remove('is-on');
      });
    }

    extraIndex.appendChild(row);
  });

  /* ---------- 5. Cinema Video Modal ---------- */
  const modal = document.getElementById('videoModal');
  const modalShell = document.getElementById('modalShell');
  const modalTitle = document.getElementById('modalTitle');
  const modalBadge = document.getElementById('modalBadge');
  const modalDesc = document.getElementById('modalDesc');
  const modalPlayer = document.getElementById('modalPlayer');
  const modalLoader = document.getElementById('modalLoader');
  const modalDriveLink = document.getElementById('modalDriveLink');
  const heroBgVideo = document.getElementById('heroBgVideo');

  function openModal(item) {
    const isVertical = item.ratio === '9:16';
    modalShell.classList.toggle('is-vertical', isVertical);
    modalTitle.textContent = item.title;
    modalBadge.textContent = `${item.badge} · ${item.ratio}`;
    modalDesc.textContent = item.desc;
    modalDriveLink.href = `https://drive.google.com/file/d/${item.driveId}/view`;

    modalPlayer.innerHTML = '';
    modalLoader.style.display = 'grid';

    if (item.nativeVideo) {
      const video = document.createElement('video');
      video.src = item.nativeVideo;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.addEventListener('loadeddata', () => {
        modalLoader.style.display = 'none';
      });
      modalPlayer.appendChild(video);
    } else {
      const iframe = document.createElement('iframe');
      iframe.src = `https://drive.google.com/file/d/${item.driveId}/preview`;
      iframe.allow = 'autoplay; fullscreen; encrypted-media';
      iframe.allowFullscreen = true;
      iframe.title = item.title;
      iframe.addEventListener('load', () => {
        modalLoader.style.display = 'none';
      });
      modalPlayer.appendChild(iframe);
    }

    if (heroBgVideo && !heroBgVideo.paused) {
      heroBgVideo.pause();
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      modalPlayer.innerHTML = '';
    }, 280);
    if (heroBgVideo) {
      heroBgVideo.play().catch(() => {});
    }
  }

  document.getElementById('openReelBtn').addEventListener('click', () => openModal(HORIZONTAL_EXTRAS[0]));
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      toggleDrawer(false);
    }
  });

  /* ---------- 6. Copy Email Button + Live Bogotá Clock ---------- */
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn.addEventListener('click', async () => {
    const email = 'visualvalencia@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copyBtn.textContent = '¡Correo copiado!';
    copyBtn.classList.add('is-copied');
    setTimeout(() => {
      copyBtn.textContent = 'Copiar correo';
      copyBtn.classList.remove('is-copied');
    }, 2200);
  });

  const clockEl = document.getElementById('bogotaClock');
  function updateClock() {
    try {
      const fmt = new Intl.DateTimeFormat('es-CO', {
        timeZone: 'America/Bogota',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      clockEl.textContent = fmt.format(new Date());
    } catch (_) {
      clockEl.textContent = 'UTC-5';
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ---------- 7. Scroll Reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- 8. Magnetic Buttons + Smart Editorial Cursor (Desktop Only) ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.mag').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });

    const cursor = document.createElement('div');
    cursor.className = 'cv-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<div class="cv-cursor__dot"></div>';
    document.body.appendChild(cursor);
    const dot = cursor.querySelector('.cv-cursor__dot');

    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;

    window.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add('is-visible');

      const target = e.target.closest('[data-cursor]');
      if (target) {
        dot.textContent = target.getAttribute('data-cursor');
        cursor.classList.add('has-label');
      } else {
        dot.textContent = '';
        cursor.classList.remove('has-label');
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));

    function tickCursor() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);
  }
})();
