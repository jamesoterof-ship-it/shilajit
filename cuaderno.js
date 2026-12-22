/* ============================================================
   CUADERNO MÁGICO REUTILIZABLE · Chile · Dropi 27301 (Zaga) · v1 21-12-2026
   Plano de la skill ui-ux-pro-max del 21-12 (design-system/cuaderno-m-gico/pages/cuaderno.md), aprobado por James
   ("Sí, dale con eso, créalo con eso y lo vamos revisando"):
     patrón #21 Antes y después · estilo Spatial UI (vidrio translúcido, profundidad suave) ·
     celeste #0284C7 / #0891B2, botón rojo #DC2626, fondo #F0F9FF · letra Atkinson Hyperlegible.
   Orden de las secciones propias (cada una con su data-sec del plano):
     0 · héroe titular-gigante: el título enorme en letras; el kit aparece al bajar (sin foto arriba)
     1 · la transformación (antes-despues): la misma hoja, letra torcida y letra en el surco
     2 · cómo funciona (linea-tiempo): tres hitos sobre una línea vertical
     3 · resultados (cifras): fila de números grandes con su rótulo
     4 · cierre (cierre-cta): titular, precio y botón
   Después sigue la ficha común de la tienda, con su estilo de siempre (James 11-12).
   Zaga NO da el tiempo en que se borra la tinta ni cuántos repuestos trae: no se dice ninguno de los dos.
   ============================================================ */
(function () {
  'use strict';

  function slug() {
    try { return window.__P || new URLSearchParams(location.search).get('p') || ''; } catch (e) { return ''; }
  }
  if (slug() !== 'cuaderno') return;

  var QUIETO = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-CL'); }
  function producto() {
    try { return (window.PRODUCTOS || []).filter(function (x) { return x.id === 'cuaderno'; })[0] || null; } catch (e) { return null; }
  }

  var ICO = {
    efectivo: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 4.5h13v11h-13z"/><path d="M14.5 8.5h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    abajo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>',
    carro: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1l1.7-6.8H6.3"/></svg>',
    equis: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>'
  };

  /* ---------- 0 · héroe: titular gigante (las letras se "trazan" como en el surco) ---------- */
  function heroe(p) {
    var res = p.resenasReales || [];
    /* 22-12 James: el número de arriba y el de abajo tienen que ser el MISMO → el total de resenasResumen, igual que la sección de reseñas */
    var total = p.resenasResumen ? p.resenasResumen.total : res.length;
    /* 22-12: la nota es la de TODAS las calificaciones (resenasResumen), no el promedio de las que se muestran */
    var nota = p.resenasResumen ? p.resenasResumen.nota.toFixed(1).replace('.', ',') : (total ? (res.reduce(function (a, r) { return a + (+r.estrellas || 5); }, 0) / total).toFixed(1).replace('.', ',') : '');
    var uno = p.packs[0].precio;
    /* 21-12 James: "te hace falta la imagen del héroe" → héroe partido: título grande + el kit solo y grande (en celular, uno sobre otro) */
    return '<section class="cm-heroe" data-sec="heroe:partido" aria-labelledby="cm-h1">' +
      '<div class="cm-heroe__fondo" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="cm-heroe__in">' +
        '<figure class="cm-heroe__foto"><img src="img/cua-heroe.webp?v=2" alt="Kit del cuaderno mágico: 4 cuadernos con espiral, el lápiz mágico y los repuestos de tinta" width="1024" height="1536" fetchpriority="high"></figure>' +
        (total ? '<a class="cm-nota" href="#resenas"><span class="cm-estr" aria-hidden="true">' + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + '</span>' +
          '<b>' + nota + '</b>&nbsp;· ' + total + (p.resenasResumen ? ' calificaciones' : ' opiniones') + '</a>' : '') +
        '<p class="cm-kicker">Kit de 4 cuadernos · desde los 3 años</p>' +
        '<h1 class="cm-h1" id="cm-h1">' +
          '<span class="cm-traza" data-t="Escribe.">Escribe.</span> ' +
          '<span class="cm-traza" data-t="Se borra.">Se borra.</span> ' +
          '<span class="cm-traza cm-traza--color" data-t="Otra vez.">Otra vez.</span>' +
        '</h1>' +
        '<p class="cm-heroe__sub">Las letras y los números vienen hundidos en el papel: el lápiz entra en el surco y la mano del niño no se sale. La tinta desaparece sola a los minutos y la página queda lista para practicar de nuevo.</p>' +
        '<div class="cm-heroe__accion">' +
          '<a class="cm-btn cm-btn--prim" href="#pedir">' + ICO.carro + 'Lo quiero · desde ' + pesos(uno) + '</a>' +
          '<a class="cm-btn cm-btn--sec" href="#cm-transformacion">Ver cómo funciona' + ICO.abajo + '</a>' +
        '</div>' +
        '<ul class="cm-datos">' +
          '<li>' + ICO.efectivo + '<span><b>Pagas al recibir</b><small>En efectivo, cuando te llega</small></span></li>' +
          '<li>' + ICO.camion + '<span><b>Envío gratis</b><small>A todo Chile</small></span></li>' +
          '<li>' + ICO.reloj + '<span><b>2 a 4 días hábiles</b><small>Te llega a la puerta</small></span></li>' +
        '</ul>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 1 · la transformación: la misma hoja partida en dos ---------- */
  function transformacion() {
    return '<section class="cm-sec cm-ad" id="cm-transformacion" data-sec="transformacion:antes-despues" aria-labelledby="cm-h2a">' +
      '<div class="cm-in">' +
        '<p class="cm-rot"><b aria-hidden="true">01</b>La diferencia</p>' +
        '<h2 class="cm-h2" id="cm-h2a">La misma letra, en la hoja de siempre y en el surco.</h2>' +
        '<figure class="cm-ad__marco">' +
          '<img src="img/cua-ba.webp?v=1" alt="A la izquierda, letras A B C torcidas en una hoja blanca; a la derecha, las mismas letras parejas trazadas en los surcos del cuaderno mágico" width="1400" height="933" loading="eager">' +
          '<span class="cm-chip cm-chip--antes">Antes</span>' +
          '<span class="cm-chip cm-chip--despues">Con el cuaderno</span>' +
        '</figure>' +
        '<div class="cm-ad__lados">' +
          '<ul class="cm-lista cm-lista--mal"><li>' + ICO.equis + '<span>En una hoja blanca la letra se tuerce y se sale de la línea.</span></li>' +
            '<li>' + ICO.equis + '<span>Se borra con goma, se rompe la hoja y hay que comprar otro cuaderno.</span></li></ul>' +
          '<ul class="cm-lista cm-lista--bien"><li>' + ICO.check + '<span>El surco guía el lápiz: la letra sale pareja.</span></li>' +
            '<li>' + ICO.check + '<span>La tinta desaparece sola y el mismo cuaderno se usa otra vez.</span></li></ul>' +
        '</div>' +
        '<p class="cm-nota-img">Imagen ilustrativa.</p>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 2 · cómo funciona: hitos sobre una línea vertical ---------- */
  var HITOS = [
    { n: '1', tit: 'Pasa el lápiz por el surco', txt: 'Las letras y los números vienen hundidos en el papel. El lápiz entra en la ranura y la mano sigue el camino.', img: 'img/cua-paso1.webp?v=1', alt: 'Mano de un niño trazando el número 2 dentro del surco del cuaderno con el lápiz mágico' },
    { n: '2', tit: 'La tinta desaparece sola', txt: 'A los minutos ya no queda nada escrito: la página vuelve a quedar limpia, sin goma y sin romper la hoja.', img: 'img/cua-paso2.webp?v=1', alt: 'Una fila de letras a trazadas en tinta que se van borrando hasta quedar solo el surco' },
    { n: '3', tit: 'Vuelve a practicar', txt: 'El mismo cuaderno sirve una y otra vez. Cuatro cuadernos para caligrafía, números y trazos.', img: 'img/cua-escena.webp?v=1', alt: 'Un niño escribe en el cuaderno mágico en la mesa de la cocina mientras su mamá lo mira' }
  ];
  function comoFunciona() {
    return '<section class="cm-sec cm-linea" id="cm-como" data-sec="como-funciona:linea-tiempo" aria-labelledby="cm-h2b">' +
      '<div class="cm-in">' +
        '<p class="cm-rot"><b aria-hidden="true">02</b>Cómo funciona</p>' +
        '<h2 class="cm-h2" id="cm-h2b">Tres pasos, y vuelta a empezar.</h2>' +
        /* James 21-12: "¿dónde está el video de la página?" — video REAL de TikTok (7693676261876485396): una mano repasando
           el alfabeto, los números y las formas con el lápiz negro, sin agarre ni letreros; 20 s, sin audio, sin marca de agua */
        '<figure class="cm-video">' +
          '<video autoplay muted loop playsinline preload="metadata" poster="img/cua-poster.webp?v=1" width="540" height="960" aria-label="Video real: la tinta entra en el surco de las letras y los números">' +
            '<source src="img/cuaderno-ficha.mp4?v=1" type="video/mp4"></video>' +
          '<figcaption>Video real de un cuaderno mágico</figcaption>' +
        '</figure>' +
        '<ol class="cm-hitos">' +
          '<li class="cm-hitos__eje" aria-hidden="true"><i></i></li>' +
          HITOS.map(function (h) {
            return '<li class="cm-hito">' +
              '<span class="cm-hito__n" aria-hidden="true">' + h.n + '</span>' +
              '<div class="cm-hito__carta">' +
                '<img src="' + h.img + '" alt="' + esc(h.alt) + '" loading="lazy" width="900" height="900">' +
                '<div class="cm-hito__txt"><h3>' + esc(h.tit) + '</h3><p>' + esc(h.txt) + '</p></div>' +
              '</div>' +
            '</li>';
          }).join('') +
        '</ol>' +
        '<div class="cm-centro"><a class="cm-btn cm-btn--prim" href="#pedir">' + ICO.carro + 'Pedir el mío · pago al recibir</a></div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 3 · resultados: números grandes con su rótulo ---------- */
  function cifras(p) {
    var total = p.resenasResumen ? p.resenasResumen.total : (p.resenasReales || []).length;
    var C = [
      ['4', 'cuadernos en el kit', 'caligrafía, números y trazos'],
      ['3+', 'años', 'desde preescolar'],
      ['0', 'pantallas', 'papel y lápiz de verdad'],
      [String(total), 'calificaciones', 'reales, de compradores']
    ];
    return '<section class="cm-sec cm-cifras" id="cm-cifras" data-sec="resultados:cifras" aria-labelledby="cm-h2c">' +
      '<div class="cm-in">' +
        '<p class="cm-rot"><b aria-hidden="true">03</b>En números</p>' +
        '<h2 class="cm-h2" id="cm-h2c">Lo que trae, en cuatro números.</h2>' +
        '<dl class="cm-fila">' +
          C.map(function (c) {
            return '<div class="cm-cifra"><dt><span class="cm-cifra__n" data-n="' + esc(c[0]) + '">' + esc(c[0]) + '</span><span class="cm-cifra__r">' + esc(c[1]) + '</span></dt><dd>' + esc(c[2]) + '</dd></div>';
          }).join('') +
        '</dl>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 4 · cierre: titular, precio y botón (sin tarjetas de precios: James 17-12 "pones 2 secciones de promoción") ---------- */
  function cierre(p) {
    var dos = p.packs[1];
    return '<section class="cm-sec cm-cierre" id="cm-cierre" data-sec="cierre:cierre-cta" aria-labelledby="cm-h2d">' +
      '<div class="cm-in cm-cierre__in">' +
        '<figure class="cm-cierre__foto"><img src="img/cua-promo.webp?v=1" alt="Dos hermanos practican cada uno en su cuaderno mágico en la mesa del living" loading="lazy" width="1000" height="1000"></figure>' +
        '<div class="cm-cierre__txt">' +
          '<p class="cm-rot"><b aria-hidden="true">04</b>Para cada hijo</p>' +
          '<h2 class="cm-h2" id="cm-h2d">Lleva 2 kits: uno para cada niño.</h2>' +
          '<p class="cm-p">Cada uno con sus 4 cuadernos y su lápiz mágico. Pagas en efectivo cuando te llega y el envío es gratis a todo Chile.</p>' +
          (dos ? '<p class="cm-cierre__precio"><span>2 kits</span><b>' + pesos(dos.precio) + '</b></p>' : '') +
          '<a class="cm-btn cm-btn--prim" href="#pedir">' + ICO.carro + 'Pedir ahora · pago al recibir</a>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function montar() {
    var cont = document.getElementById('prod');
    if (!cont) return false;
    var arriba = cont.querySelector('.arriba2');
    if (!arriba || !cont.querySelector('#pedir')) return false;
    if (cont.querySelector('.cm-heroe')) return true;
    var p = producto();
    if (!p || !p.packs) return false;

    if (!document.getElementById('cm-fuente')) {
      var l = document.createElement('link');
      l.id = 'cm-fuente'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap';
      document.head.appendChild(l);
    }
    arriba.insertAdjacentHTML('beforebegin', heroe(p) + transformacion() + comoFunciona() + cifras(p) + cierre(p));
    /* como en las fichas con diseño propio: la galería de arriba se reemplaza por el héroe y las secciones propias */
    var fuera = [].slice.call(cont.querySelectorAll('.vid-wrap, .arriba2'));
    var bA = cont.querySelector('#btnArriba'); if (bA && bA.closest('section') && !bA.closest('section').querySelector('#pedir')) fuera.push(bA.closest('section'));
    fuera.forEach(function (v) { v.style.display = 'none'; v.setAttribute('aria-hidden', 'true'); });

    document.body.classList.add('p-cuaderno');
    return true;
  }

  /* ---------- efectos (el plano: profundidad suave, nada brusco; si GSAP no carga o se pidió menos movimiento, todo se ve quieto) ---------- */
  function animar() {
    var g = window.gsap;
    if (!g || QUIETO) { document.body.classList.add('cm-listo'); return; }
    var ST = window.ScrollTrigger;
    if (ST) g.registerPlugin(ST);
    var C = 'opacity,transform';

    /* héroe: cada palabra se "traza" (el color entra de izquierda a derecha, como la tinta en el surco) */
    document.body.classList.add('cm-listo');
    /* el texto, los botones y los datos se ven desde el primer instante: solo el título se "traza" (1,5 s en total) */
    g.fromTo('.cm-traza', { '--cm-tinta': '0%' }, { '--cm-tinta': '100%', duration: 0.6, stagger: 0.35, delay: 0.1, ease: 'power1.inOut' });
    /* seguro: si el navegador frena la animación (pestaña en segundo plano), a los 2,5 s el título queda lleno igual */
    setTimeout(function () { [].forEach.call(document.querySelectorAll('.cm-traza'), function (t) { t.style.setProperty('--cm-tinta', '100%'); }); }, 2500);
    if (ST) {
      g.to('.cm-heroe__fondo i', { yPercent: function (i) { return [30, -20, 45][i] || 20; }, ease: 'none', scrollTrigger: { trigger: '.cm-heroe', start: 'top top', end: 'bottom top', scrub: 0.6 } });
      g.to('.cm-hitos__eje i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.cm-hitos', start: 'top 65%', end: 'bottom 65%', scrub: 0.4 } });
      g.fromTo('.cm-ad__marco', { rotateX: 8, scale: 0.96, transformPerspective: 1200 }, { rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.cm-ad__marco', start: 'top bottom', end: 'center 60%', scrub: 0.6 } });
    }
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.getBoundingClientRect().top < window.innerHeight * 0.6) return;
        var s = e.target, q = function (x) { return s.querySelectorAll(x); };
        g.from(q('.cm-rot, .cm-h2'), { opacity: 0, y: 24, duration: 0.45, stagger: 0.08, ease: 'power3.out', clearProps: C });
        g.from(q('.cm-chip'), { opacity: 0, scale: 0.7, duration: 0.4, stagger: 0.15, delay: 0.4, ease: 'back.out(2)', clearProps: C });
        g.from(q('.cm-lista li'), { opacity: 0, x: -24, duration: 0.4, stagger: 0.1, delay: 0.3, ease: 'power2.out', clearProps: C });
        g.from(q('.cm-hito'), { opacity: 0, y: 50, duration: 0.5, stagger: 0.15, delay: 0.2, ease: 'power3.out', clearProps: C });
        g.from(q('.cm-cifra'), { opacity: 0, y: 30, scale: 0.95, duration: 0.45, stagger: 0.1, delay: 0.2, ease: 'power3.out', clearProps: C });
        g.from(q('.cm-cierre__foto'), { opacity: 0, x: -40, duration: 0.5, ease: 'power3.out', clearProps: C });
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    [].forEach.call(document.querySelectorAll('.cm-sec'), function (s) { io.observe(s); });
  }

  var intentos = 0;
  var reloj = setInterval(function () {
    if (montar() || ++intentos > 160) {
      clearInterval(reloj);
      if (document.querySelector('.cm-heroe')) setTimeout(animar, 120);
    }
  }, 50);
})();
