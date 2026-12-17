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
      thumb: '../assets/thumbs/ai03_3d_nutrition.jpg',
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
      thumb: '../assets/thumbs/ai04_thyroid_vsl.jpg',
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
      thumb: '../assets/thumbs/ad01_ctr26.jpg',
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
      thumb: '../assets/thumbs/ai05_hook_business.jpg',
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
      thumb: '../assets/thumbs/ai06_avatar_business.jpg',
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
      thumb: '../assets/thumbs/ad02_hookb.jpg',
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
      thumb: '../assets/thumbs/ad03_funnel.jpg',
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
      thumb: '../assets/thumbs/ad04_talking.jpg',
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
      thumb: '../assets/thumbs/ai01_eterea.jpg',
      driveId: '1Uuk5skJmE6qpPf_vGxVXgsMjLzuoLMej',
      desc: 'Comercial vertical producido con flujos de IA generativa y dirección de arte comercial sin costos de rodaje tradicional.'
    }
  ];

  const SHOWREEL = {
    title: 'Showreel Senior Producer',
    metric: 'Showreel · 16:9',
    ratio: '16:9',
    nativeVideo: '../assets/reel-full.mp4',
    driveId: '1nJNnDVssA6hAzgfqTjINELxVhNsHaRDD',
    desc: 'Compilación de 60 segundos con dirección audiovisual, campañas digitales, comerciales y postproducción.'
  };

  // Theme Switcher (Light default per user preference, instant Dark toggle per UX video research)
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  themeBtn.addEventListener('click', () => {
    const isDark = htmlEl.getAttribute('data-theme') === 'dark';
    htmlEl.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeIcon.textContent = isDark ? '🌙' : '☀️';
    themeLabel.textContent = isDark ? 'Oscuro' : 'Claro';
  });

  // Render 9:16 Reels Feed
  const feed = document.getElementById('reelsFeed');
  REELS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'reel-item';
    btn.dataset.category = item.category;
    btn.innerHTML = `
      <div class="reel-item__phone">
        <div class="reel-item__screen">
          <img src="${item.thumb}" alt="${item.title}" loading="lazy" />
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

  // Filters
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

  // Case study play buttons
  document.querySelectorAll('[data-play-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = REELS.find((r) => r.id === btn.dataset.playId);
      if (found) openModal(found);
    });
  });

  // Modal
  const modal = document.getElementById('videoModal');
  const modalBox = document.getElementById('modalBox');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalPlayer = document.getElementById('modalPlayer');
  const modalDrive = document.getElementById('modalDrive');
  const heroVideo = document.getElementById('heroPhoneVideo');

  function openModal(item) {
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
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { modalPlayer.innerHTML = ''; }, 250);
    if (heroVideo) heroVideo.play().catch(() => {});
  }

  const phonePlayFull = document.getElementById('phonePlayFull');
  if (phonePlayFull) {
    phonePlayFull.addEventListener('click', () => {
      const heroItem = REELS.find((r) => r.id === 'ai-04') || REELS[0];
      openModal(heroItem);
    });
  }
  document.getElementById('openShowreelBtn').addEventListener('click', () => openModal(SHOWREEL));
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalBg').addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Smart WhatsApp Intent Selector (CRO)
  const intents = document.querySelectorAll('.intent');
  const waBtn = document.getElementById('waSmartBtn');
  intents.forEach((btn) => {
    btn.addEventListener('click', () => {
      intents.forEach((x) => x.classList.toggle('is-active', x === btn));
      waBtn.href = `https://wa.me/573057635072?text=${encodeURIComponent(btn.dataset.msg)}`;
    });
  });

  // Copy email
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('visualvalencia@gmail.com'); } catch (_) {}
    copyBtn.textContent = '¡Correo copiado!';
    copyBtn.classList.add('is-copied');
    setTimeout(() => {
      copyBtn.textContent = 'Copiar visualvalencia@gmail.com';
      copyBtn.classList.remove('is-copied');
    }, 2200);
  });
})();
