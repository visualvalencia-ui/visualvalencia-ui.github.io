(function () {
  'use strict';

  const WORK = [
    {
      category: 'ai',
      title: 'Animación 3D IA · Nutrición',
      pill: 'IA Storytelling · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ai03_3d_nutrition.jpg',
      driveId: '17qiywooiJqYNCsMuyZ2sBTWkybVB1lFG',
      desc: 'Anuncio vertical con personajes 3D generados con IA, lip-sync y narrativa de respuesta directa para detener el scroll en 3 segundos.'
    },
    {
      category: 'ai',
      title: 'VSL Salud IA · Tiroides',
      pill: 'Direct Response IA · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ai04_thyroid_vsl.jpg',
      driveId: '1hJ4KUQ99OMBT19NSrh4reRqQ4Acm3yUe',
      desc: 'Micro-VSL de salud producido con IA generativa para explicar síntomas complejos de forma visual y orientada a conversión.'
    },
    {
      category: 'ads',
      title: 'Direct Response · Ad A',
      pill: '2.6% CTR · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ad01_ctr26.jpg',
      driveId: '1EQXWrW9kNY6tHh8uBmkXWmuh8S0Affd8',
      desc: 'Anuncio de respuesta directa para infoproducto con hook POV en los primeros 3 segundos, ritmo ágil y cierre orientado a clics.'
    },
    {
      category: 'ai',
      title: 'Hook Dramático IA · Negocios',
      pill: 'Thumbstop IA · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ai05_hook_business.jpg',
      driveId: '1IPYlwXvq1nf0H4AKXg5AQFWi1wee3eur',
      desc: 'Anuncio B2B/negocios con gancho cinematográfico generado con IA para romper el patrón visual del feed.'
    },
    {
      category: 'ai',
      title: 'Avatar & Compuesto IA · Ads',
      pill: 'Escala IA · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ai06_avatar_business.jpg',
      driveId: '1G5GcU3wEOlxcoM3nubTZ_0un3rV92ZqR',
      desc: 'Composición híbrida con avatar y escenarios IA para producir variantes de anuncios de negocios sin rodaje físico.'
    },
    {
      category: 'ads',
      title: 'Hook Test · Variante B',
      pill: 'Test A/B · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ad02_hookb.jpg',
      driveId: '13ii6_VAXSlfhBx64SqKtf-P0rJhT4eTb',
      desc: 'Variación de apertura con pregunta orgánica de audiencia para testear retención y reducir costo por lead en Paid Media.'
    },
    {
      category: 'ads',
      title: 'Funnel de Registro',
      pill: 'Lanzamiento · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ad03_funnel.jpg',
      driveId: '1n70bsdgA02-53PMZZWCDgoPci5_LyDc5',
      desc: 'Anuncio vertical de captación para evento de lanzamiento con plano visual llamativo y estructura clara hacia el registro.'
    },
    {
      category: 'ads',
      title: 'Talking Head · Retención',
      pill: 'Short-Form · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ad04_talking.jpg',
      driveId: '1yeuY6xCOrvwM7oS592cooSObhMmFvn2L',
      desc: 'Edición vertical para marca personal con motion graphics, cortes de retención y subtítulos de lectura inmediata.'
    },
    {
      category: 'ai',
      title: 'Comercial IA · Etérea',
      pill: 'IA Generativa · 9:16',
      ratio: '9:16',
      thumb: '../assets/thumbs/ai01_eterea.jpg',
      driveId: '1Uuk5skJmE6qpPf_vGxVXgsMjLzuoLMej',
      desc: 'Pieza publicitaria producida con flujos de video generativo (Runway, Kling, Veo) y dirección de arte comercial.'
    }
  ];

  const EXTRAS = [
    {
      title: 'Showreel Senior Producer',
      meta: '16:9 · 60 segundos',
      pill: 'Showreel · 16:9',
      ratio: '16:9',
      thumb: '../assets/thumbs/showreel.jpg',
      nativeVideo: '../assets/reel-full.mp4',
      driveId: '1nJNnDVssA6hAzgfqTjINELxVhNsHaRDD',
      desc: 'Compilación de dirección audiovisual, comerciales y postproducción.'
    },
    {
      title: 'Teaser EdTech · EANX',
      meta: '16:9 · E-Learning',
      pill: 'EdTech · 16:9',
      ratio: '16:9',
      thumb: '../assets/thumbs/ed02_eanx.jpg',
      driveId: '1ayzWxjCuXG8JphSf2fFPijTTn2OoIvB1',
      desc: 'Teaser promocional para lanzamiento educativo digital.'
    },
    {
      title: 'Producto Comercial · BMW',
      meta: '16:9 · Marca',
      pill: 'Comercial · 16:9',
      ratio: '16:9',
      thumb: '../assets/thumbs/cm01_bmw.jpg',
      driveId: '12b6DswFVcpYRuL8Ihj0xZ7EAYWU2Ih09',
      desc: 'Pieza comercial de producto con ritmo cinematográfico.'
    }
  ];

  // Mobile menu
  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
  }));

  // Render work grid
  const workGrid = document.getElementById('workGrid');
  WORK.forEach((item) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'work-card';
    card.dataset.category = item.category;
    card.innerHTML = `
      <div class="work-card__media">
        <img src="${item.thumb}" alt="${item.title}" loading="lazy" />
        <span class="work-card__pill">${item.pill}</span>
        <span class="work-card__play" aria-hidden="true"></span>
      </div>
      <div class="work-card__body">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <span class="work-card__cta">Ver video →</span>
      </div>
    `;
    card.addEventListener('click', () => openModal(item));
    workGrid.appendChild(card);
  });

  // Tabs filter
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.filter;
      tabs.forEach((t) => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      workGrid.querySelectorAll('.work-card').forEach((c) => {
        c.classList.toggle('is-hidden', cat !== 'all' && c.dataset.category !== cat);
      });
    });
  });

  // Extras
  const extraGrid = document.getElementById('extraGrid');
  EXTRAS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'extra-card';
    btn.innerHTML = `
      <img src="${item.thumb}" alt="${item.title}" loading="lazy" />
      <div>
        <strong>${item.title}</strong>
        <span>${item.meta}</span>
      </div>
    `;
    btn.addEventListener('click', () => openModal(item));
    extraGrid.appendChild(btn);
  });

  // Modal
  const modal = document.getElementById('videoModal');
  const modalBox = document.getElementById('modalBox');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalPlayer = document.getElementById('modalPlayer');
  const modalDrive = document.getElementById('modalDrive');

  function openModal(item) {
    modalBox.classList.toggle('is-vertical', item.ratio === '9:16');
    modalTag.textContent = item.pill;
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

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { modalPlayer.innerHTML = ''; }, 250);
  }

  document.getElementById('openReelBtn').addEventListener('click', () => openModal(EXTRAS[0]));
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalBg').addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Copy email
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('visualvalencia@gmail.com'); } catch (_) {}
    copyBtn.textContent = '¡Correo copiado!';
    copyBtn.classList.add('is-copied');
    setTimeout(() => {
      copyBtn.textContent = 'Copiar correo';
      copyBtn.classList.remove('is-copied');
    }, 2200);
  });
})();
