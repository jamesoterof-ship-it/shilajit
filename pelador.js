/* ============================================================
   PELADOR MULTIUSO 3 EN 1 (pack x2) · Dropi 200489 · v4 11-12-2026
   Corrida 247 de ui-ux-pro-max (Immersive/Interactive + Micro-interactions,
   motion 8), aprobada por James 11-12 ("publícalo").
   v4 (James 11-12: "faltan secciones muchas", "el héroe sale el video
   pequeño", "imágenes desproporcionadas", "sin efecto nada"):
     · TODAS las secciones de la ficha vuelven, con su estilo de siempre
       (James: "no me puedes cambiar el estilo de la reseña ni nada de eso").
       Este archivo NO esconde ni re-estiliza ninguna; solo las anima.
     · arriba, lo propio: héroe con el video vertical COMPLETO (9:16, sin
       recorte) y el recorrido de 4 pantallas con las fotos cuadradas sin
       recortar.
     · efectos de la skill con GSAP + ScrollTrigger en toda la página:
       titular palabra por palabra, video que entra, tarjetas en cascada,
       profundidad en las fotos, cada sección de la ficha aparece al bajar,
       barra de avance de lectura y brillo en el botón principal.
       Si GSAP no carga o el cliente pidió "reducir movimiento": todo
       queda visible y quieto (se anima con gsap.from, nada nace oculto).
   Candado de siempre: si este archivo falla, la ficha común se ve entera.
   ============================================================ */
(function () {
  'use strict';

  function slug() {
    try { return window.__P || new URLSearchParams(location.search).get('p') || ''; } catch (e) { return ''; }
  }
  if (slug() !== 'pelador') return;

  var QUIETO = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-CL'); }
  function producto() {
    try { return (window.PRODUCTOS || []).filter(function (x) { return x.id === 'pelador'; })[0] || null; } catch (e) { return null; }
  }
  function vibrar() { if (!QUIETO && navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} } }
  function palabras(txt) {
    return txt.split(' ').map(function (w) { return '<span class="pl-w"><span>' + esc(w) + '</span></span>'; }).join(' ');
  }
  /* titular del héroe letra por letra (James 12-12: "más efecto a las letras del héroe") */
  function letras(txt) {
    return '<span aria-hidden="true">' + txt.split(' ').map(function (w) {
      return '<span class="pl-pal">' + w.split('').map(function (c) { return '<span class="pl-l">' + esc(c) + '</span>'; }).join('') + '</span>';
    }).join(' ') + '</span>';
  }

  var ICO = {
    efectivo: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 4.5h13v11h-13z"/><path d="M14.5 8.5h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    der: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    izq: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    abajo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>'
  };

  /* ---------- 1 · héroe: el video vertical completo ---------- */
  function intro(p) {
    var res = p.resenasResumen || null;
    return '<section class="pl-intro" aria-labelledby="pl-h1">' +
      '<div class="pl-intro__in">' +
        '<div class="pl-intro__media">' +
          '<div class="pl-marco">' +
            '<video class="pl-intro__vid" autoplay muted loop playsinline preload="metadata" poster="img/pel-mano.webp?v=1" width="540" height="960"' +
              ' aria-label="Una clienta pelando una manzana con el pelador de mango oscuro">' +
              '<source src="img/pelador-ficha.mp4?v=1" type="video/mp4"></video>' +
            '<span class="pl-sello" aria-hidden="true"><b>2</b>por<br>pack</span>' +
            '<span class="pl-real">Video real de una clienta</span>' +
          '</div>' +
        '</div>' +
        '<div class="pl-intro__txt">' +
          (res ? '<a class="pl-nota" href="#resenas"><span class="pl-estr" aria-hidden="true">' + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + '</span>' +
            '<b>' + String(res.nota).replace('.', ',') + '</b>&nbsp;· ' + res.total + ' opiniones</a>' : '') +
          '<h1 class="pl-h1" id="pl-h1" aria-label="Pelador 3 en 1: pela, saca tiritas y destapa.">' + letras('Pelador 3 en 1:') + '<br><span class="pl-h1__sub" aria-hidden="true">' + palabras('pela, saca tiritas y destapa.') + '</span></h1>' +
          '<ul class="pl-datos">' +
            '<li>' + ICO.efectivo + 'Pagas al recibir</li>' +
            '<li>' + ICO.camion + 'Envío gratis</li>' +
            '<li>' + ICO.reloj + '2 a 4 días hábiles</li>' +
          '</ul>' +
          '<div class="pl-intro__btns">' +
            '<a class="pl-btn pl-btn--brilla" href="#pedir">Lo quiero · desde ' + pesos(p.packs[0].precio) + '</a>' +
            '<a class="pl-btn pl-btn--linea" href="#pl-recorrido">Ver cómo funciona ' + ICO.abajo + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 2 · recorrido de lado: fotos cuadradas completas, texto debajo ---------- */
  var PANTALLAS = [
    { img: 'img/pel-papa.webp?v=1', alt: 'Unas manos pelando una papa con el pelador de hoja lisa: sale una cáscara larga y finita',
      rot: 'El pelador liso', tit: 'Pela la papa sin botar la mitad.', txt: 'La hoja lisa saca solo la cáscara, en una tira larga y finita.' },
    { img: 'img/pel-tiritas.webp?v=1', alt: 'El pelador con peine pasando por un pepino: caen tiritas parejas junto a tiritas de zanahoria',
      rot: 'El pelador con peine', tit: 'Tiritas para la ensalada en segundos.', txt: 'Lo pasas por el pepino o la zanahoria y caen tiritas parejas. Sin tabla.' },
    { img: 'img/pel-destapa.webp?v=1', alt: 'Una mano destapando una botella de vidrio con el abrebotellas del pelador',
      rot: 'Los dos', tit: 'Y destapan la bebida.', txt: 'Cada pelador trae el abrebotellas en la hoja.' },
    { img: 'img/pel-mano.webp?v=1', alt: 'Los dos peladores en la palma de una mano, para ver el tamaño',
      rot: 'Tamaño real', tit: 'Miden unos 20 cm.', txt: 'Mango de madera y hoja de acero inoxidable. Vienen 2 en cada pack.', regla: true }
  ];
  /* James 11-12: "nada de carrusel, haz una sección de varias fotos" → cuadrícula fija: 2 por fila en celular,
     4 en computador, todas a la vista sin deslizar. */
  function recorrido() {
    var n = PANTALLAS.length;
    return '<section class="pl-rec" id="pl-recorrido" aria-labelledby="pl-h2rec">' +
      '<div class="pl-rec__in">' +
        '<h2 class="pl-rec__tit" id="pl-h2rec">' + palabras('Así funciona, en 4 pasos') + '</h2>' +
        '<div class="pl-rec__grid">' +
          PANTALLAS.map(function (s, i) {
            return '<article class="pl-hist">' +
              '<div class="pl-hist__foto"><img src="' + s.img + '" alt="' + esc(s.alt) + '" loading="lazy" width="1000" height="1000">' +
                '<span class="pl-hist__num">' + (i + 1) + '</span></div>' +
              '<div class="pl-hist__txt">' +
                '<h3 class="pl-h3">' + esc(s.tit) + '</h3>' +
                '<p>' + esc(s.txt) + '</p>' +
                (s.regla ? '<div class="pl-regla" aria-hidden="true"><i></i><span>0</span><span>20 cm</span></div>' : '') +
              '</div>' +
            '</article>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* historias: barra de avance, flechas, teclado y vibración al cambiar */
  function historias(cont) {
    var pista = cont.querySelector('.pl-rec__pista');
    var barras = cont.querySelectorAll('.pl-rec__barras i');
    var hist = cont.querySelectorAll('.pl-hist');
    if (!pista || !hist.length) return;
    var actual = -1;
    function paso() { return hist.length > 1 ? hist[1].offsetLeft - hist[0].offsetLeft : pista.clientWidth; }
    function ir(i) {
      i = Math.max(0, Math.min(hist.length - 1, i));
      pista.scrollTo({ left: i * paso(), behavior: QUIETO ? 'auto' : 'smooth' });
    }
    function marcar() {
      var max = pista.scrollWidth - pista.clientWidth;
      var i = max > 2 && pista.scrollLeft >= max - 2 ? hist.length - 1 : Math.round(pista.scrollLeft / (paso() || 1));
      i = Math.max(0, Math.min(hist.length - 1, i));
      [].forEach.call(barras, function (b, j) { b.classList.toggle('pl-lleno', j <= i); });
      if (i !== actual) {
        if (actual !== -1) vibrar();
        actual = i;
        [].forEach.call(hist, function (h, j) { h.classList.toggle('pl-hist--ahora', j === i); });
      }
    }
    pista.addEventListener('scroll', function () { window.requestAnimationFrame(marcar); }, { passive: true });
    [].forEach.call(cont.querySelectorAll('.pl-flecha'), function (f) {
      f.addEventListener('click', function () { ir(actual + (+f.getAttribute('data-dir'))); });
    });
    pista.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      ir(actual + (e.key === 'ArrowRight' ? 1 : -1));
    });
    marcar();
  }

  function montar() {
    var cont = document.getElementById('prod');
    if (!cont) return false;
    var arriba = cont.querySelector('.arriba2');
    if (!arriba || !cont.querySelector('#pedir')) return false;
    if (cont.querySelector('.pl-intro')) return true;
    var p = producto();
    if (!p || !p.packs) return false;

    if (!document.getElementById('pl-fuente')) {
      var l = document.createElement('link');
      l.id = 'pl-fuente'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=Russo+One&display=swap';
      document.head.appendChild(l);
    }
    arriba.insertAdjacentHTML('beforebegin', intro(p) + recorrido());
    /* James 11-12: "cómo vas a poner un video de héroe y después lo repites de nuevo abajo" → el video de la
       ficha es el mismo del héroe: se quita el de abajo. Es lo ÚNICO que se quita de la ficha. */
    /* James 11-12: "para qué esta sección si ya tienes el héroe principal" (la galería con foto grande, nombre y
       precio de la ficha) → se quita también, con su botón de abajo. Precios y pago siguen en promoción y formulario. */
    var fuera = [].slice.call(cont.querySelectorAll('.vid-wrap, .arriba2'));
    var bA = cont.querySelector('#btnArriba'); if (bA && bA.closest('section') && !bA.closest('section').querySelector('#pedir')) fuera.push(bA.closest('section'));
    fuera.forEach(function (v) { v.style.display = 'none'; v.setAttribute('aria-hidden', 'true'); });
    /* James 12-12: "yo añadiría también una imagen en la promoción" → la foto de los packs dentro de la caja,
       entre el letrero y el precio. El resto de la caja no cambia. */
    var pc = cont.querySelector('.promo-sec .promo-card');
    if (pc && !pc.querySelector('.pl-promo-foto')) {
      var ban = pc.querySelector('.promo-banner');
      /* 2 packs = 4 peladores: 2 lisos y 2 con peine (la foto de todos los packs mostraba 12 y el grupo del medio 3+1) */
      var foto = '<div class="pl-promo-foto"><img src="img/pel-promo4.webp?v=1" alt="2 packs: 4 peladores con mango de madera, 2 de hoja lisa y 2 con peine" loading="lazy" width="633" height="760"></div>';
      if (ban) ban.insertAdjacentHTML('afterend', foto); else pc.insertAdjacentHTML('afterbegin', foto);
    }
    document.body.classList.add('p-pelador');
    if (!document.querySelector('.pl-avance')) document.body.insertAdjacentHTML('beforeend', '<div class="pl-avance" aria-hidden="true"><i></i></div>');
    return true;
  }

  /* ---------- efectos: GSAP + ScrollTrigger (todo con from: si no carga, la página queda entera) ---------- */
  function cargar(src, listo) {
    var s = document.createElement('script'); s.src = src; s.async = true;
    s.onload = listo; s.onerror = function () {}; document.head.appendChild(s);
  }
  function efectos() {
    if (QUIETO) return;
    cargar('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js', function () {
      cargar('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js', animar);
    });
  }
  function animar() {
    var g = window.gsap, ST = window.ScrollTrigger;
    if (!g || !ST) return;
    g.registerPlugin(ST);
    var prod = document.getElementById('prod');

    /* barra de avance de lectura, arriba */
    g.to('.pl-avance i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });

    /* héroe: el video entra girando apenas, el titular sube palabra por palabra, los datos en cascada */
    g.from('.pl-marco', { opacity: 0, scale: 0.9, rotate: -3, duration: 0.9, ease: 'expo.out' });
    g.from('.pl-sello', { scale: 0, rotate: -60, duration: 0.7, delay: 0.6, ease: 'back.out(2.2)' });
    /* titular: cada letra cae girando en 3D, una tras otra; después una ola dorada la recorre cada pocos segundos */
    g.from('.pl-intro .pl-l', { yPercent: -120, rotateX: -100, opacity: 0, duration: 0.8, stagger: 0.035, delay: 0.15, ease: 'back.out(1.8)', transformPerspective: 500 });
    g.from('.pl-intro .pl-w > span', { yPercent: 115, duration: 0.7, stagger: 0.06, delay: 0.75, ease: 'power3.out' });
    g.timeline({ repeat: -1, repeatDelay: 3.2, delay: 2.4 })
      .to('.pl-intro .pl-l', { y: -10, color: '#A16207', duration: 0.22, stagger: 0.04, ease: 'power2.out' })
      .to('.pl-intro .pl-l', { y: 0, color: '#FFFFFF', duration: 0.32, stagger: 0.04, ease: 'bounce.out' }, 0.22);
    g.from('.pl-nota, .pl-datos li, .pl-intro__btns .pl-btn', { opacity: 0, y: 18, duration: 0.5, stagger: 0.08, delay: 0.45, ease: 'power2.out' });
    /* el video se queda quieto mientras el texto sigue (profundidad) */
    if (window.innerWidth >= 900) {
      g.to('.pl-marco', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.pl-intro', start: 'top top', end: 'bottom top', scrub: 0.4 } });
    }

    /* recorrido: titular por palabras, tarjetas entran de la derecha en cascada, la foto respira */
    var rec = document.querySelector('.pl-rec');
    if (rec && 'IntersectionObserver' in window) {
      var ioRec = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        ioRec.disconnect();
        if (rec.getBoundingClientRect().top < window.innerHeight * 0.7) return;
        g.from('.pl-rec__tit .pl-w > span', { yPercent: 115, duration: 0.6, stagger: 0.06, ease: 'power3.out' });
        g.from('.pl-hist', { opacity: 0, y: 50, scale: 0.94, duration: 0.65, stagger: 0.12, delay: 0.15, ease: 'power3.out', clearProps: 'opacity,transform' });
        g.from('.pl-regla i', { scaleX: 0, transformOrigin: 'left center', duration: 1.1, delay: 0.9, ease: 'power2.out', clearProps: 'transform' });
      }, { rootMargin: '0px 0px 12% 0px' });
      ioRec.observe(rec);
    }

    /* secciones de la ficha: su contenido entra en cascada al bajar (no se cambia su estilo, solo se anima).
       Se dispara con IntersectionObserver un poco ANTES de que la sección asome: nada queda escondido
       esperando un cálculo de posición viejo (pasó con ScrollTrigger: el formulario quedaba en blanco).
       El formulario de pedido NO se anima nunca: tiene que verse siempre. */
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var r = e.target.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.7) return;             /* ya está a la vista: no se esconde para animarlo */
        var hijos = [].filter.call(e.target.querySelectorAll(':scope > *, :scope > * > *'), function (el) { return el.offsetHeight > 0; }).slice(0, 14);
        g.from(hijos.length > 1 ? hijos : e.target, { opacity: 0, y: 28, duration: 0.55, stagger: 0.06, ease: 'power2.out', clearProps: 'opacity,transform' });
      });
    }, { rootMargin: '0px 0px 12% 0px' });
    [].forEach.call(prod.children, function (sec) {
      if (sec.classList.contains('pl-intro') || sec.classList.contains('pl-rec')) return;
      if (sec.id === 'pedir' || sec.querySelector('#pedir') || sec.querySelector('form, input, select')) return;
      io.observe(sec);
    });
  }

  var intentos = 0;
  var reloj = setInterval(function () {
    if (montar() || ++intentos > 160) {
      clearInterval(reloj);
      if (document.querySelector('.pl-intro')) setTimeout(efectos, 150);
    }
  }, 50);
})();
