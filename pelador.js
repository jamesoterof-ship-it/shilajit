/* ============================================================
   PELADOR MULTIUSO 3 EN 1 (pack x2) · Dropi 200489 · v3 11-12-2026
   James 11-12: "siempre estás haciendo la misma página repetitiva, dame
   otro diseño". Plano NUEVO de ui-ux-pro-max, corrida 247 (variance 10 /
   motion 8), aprobado por James ("publícalo"):
     · patrón "Immersive/Interactive Experience": pantalla completa con el
       video > recorrido guiado de lado, como historias (4 pantallas con
       barra de avance) > beneficios que se revelan > oferta al terminar,
       con botón para saltar directo a los precios
     · estilo Micro-interactions: toques con respuesta, vibración, gestos
     · colores y letras de la corrida 247 (ver pelador.css)
   James 11-12: "no me puedes cambiar el estilo de la reseña ni nada de
   eso" → reseñas, garantía, preguntas, despacho y formulario quedan con
   el estilo de siempre de la ficha. Este archivo NO los toca.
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

  var ICO = {
    efectivo: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 4.5h13v11h-13z"/><path d="M14.5 8.5h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    der: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    izq: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    abajo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>',
    si: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  /* ---------- 1 · pantalla completa con el video ---------- */
  function intro(p) {
    var res = p.resenasResumen || null;
    return '<section class="pl-intro" aria-labelledby="pl-h1">' +
      '<video class="pl-intro__vid" autoplay muted loop playsinline preload="metadata" poster="img/pel-mano.webp?v=1"' +
        ' aria-label="Una clienta pelando una manzana con el pelador de mango oscuro">' +
        '<source src="img/pelador-ficha.mp4?v=1" type="video/mp4"></video>' +
      '<div class="pl-intro__velo" aria-hidden="true"></div>' +
      '<div class="pl-intro__txt">' +
        (res ? '<a class="pl-nota" href="#resenas"><span class="pl-estr" aria-hidden="true">' + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + '</span>' +
          '<b>' + String(res.nota).replace('.', ',') + '</b>&nbsp;· ' + res.total + ' opiniones</a>' : '') +
        '<span class="pl-chip">Pack de 2 peladores · video real</span>' +
        '<h1 class="pl-h1" id="pl-h1">Pelador 3 en 1:<br><span>pela, saca tiritas y destapa.</span></h1>' +
        '<ul class="pl-datos">' +
          '<li>' + ICO.efectivo + 'Pagas al recibir</li>' +
          '<li>' + ICO.camion + 'Envío gratis</li>' +
          '<li>' + ICO.reloj + '2 a 4 días hábiles</li>' +
        '</ul>' +
        '<div class="pl-intro__btns">' +
          '<a class="pl-btn" href="#pl-oferta">Ver precios · desde ' + pesos(p.packs[0].precio) + '</a>' +
          '<a class="pl-btn pl-btn--linea" href="#pl-recorrido">Ver cómo funciona ' + ICO.abajo + '</a>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 2 · recorrido guiado, de lado, como historias ---------- */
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
  function recorrido() {
    var n = PANTALLAS.length;
    return '<section class="pl-rec" id="pl-recorrido" aria-roledescription="carrusel" aria-label="Cómo funciona el pelador, en ' + n + ' pantallas">' +
      '<div class="pl-rec__barras" aria-hidden="true">' + PANTALLAS.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
      '<div class="pl-rec__pista" tabindex="0">' +
        PANTALLAS.map(function (s, i) {
          return '<article class="pl-hist" aria-roledescription="pantalla" aria-label="' + (i + 1) + ' de ' + n + '">' +
            '<img src="' + s.img + '" alt="' + esc(s.alt) + '" loading="lazy" width="1000" height="1000">' +
            '<div class="pl-hist__txt">' +
              '<span class="pl-hist__num">' + (i + 1) + '/' + n + ' · ' + esc(s.rot) + '</span>' +
              '<h2 class="pl-h2">' + esc(s.tit) + '</h2>' +
              '<p>' + esc(s.txt) + '</p>' +
              (s.regla ? '<div class="pl-regla" aria-hidden="true"><i></i><span>0</span><span>10</span><span>20 cm</span></div>' : '') +
              (i === n - 1 ? '<a class="pl-btn" href="#pl-oferta">Ya lo vi: ver precios</a>' : '') +
            '</div>' +
          '</article>';
        }).join('') +
      '</div>' +
      '<div class="pl-rec__ctrl">' +
        '<button type="button" class="pl-flecha" data-dir="-1" aria-label="Pantalla anterior">' + ICO.izq + '</button>' +
        '<span class="pl-rec__ayuda">Desliza para seguir</span>' +
        '<button type="button" class="pl-flecha" data-dir="1" aria-label="Pantalla siguiente">' + ICO.der + '</button>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 3 · beneficios que se revelan ---------- */
  function beneficios() {
    var items = [
      ['No se bota nada de la papa', 'a cuchillo se va la mitad con la cáscara'],
      ['Tiritas parejas sin picar', 'pasas el peine y listo'],
      ['El destapador siempre a mano', 'viene en la hoja de los dos'],
    ];
    return '<section class="pl-ben" aria-labelledby="pl-h2ben">' +
      '<h2 class="pl-h2" id="pl-h2ben">Lo que cambia en tu cocina</h2>' +
      '<figure class="pl-ba pl-rev"><img src="img/pel-ba.webp?v=1" alt="Antes: pelando una papa a cuchillo, con la cáscara gruesa. Después: con el pelador, con la cáscara finita" loading="lazy" width="900" height="1350">' +
        '<span class="pl-ba__et pl-ba__et--a">Antes</span><span class="pl-ba__et pl-ba__et--d">Después</span>' +
        '<figcaption>A cuchillo y con el pelador. Imagen ilustrativa.</figcaption></figure>' +
      '<ul class="pl-ben__lista">' + items.map(function (it) {
        return '<li class="pl-rev">' + ICO.si + '<div><b>' + esc(it[0]) + '</b><span>' + esc(it[1]) + '</span></div></li>';
      }).join('') + '</ul>' +
    '</section>';
  }

  /* ---------- 4 · la oferta (precios de productos.js, nunca a mano) ---------- */
  function oferta(p) {
    var tarjetas = p.packs.map(function (k, i) {
      var pop = i === p.popular;
      var cada = Math.round(k.precio / (k.cant * 2));
      var tarjeta = Math.floor(k.precio * 0.9 / 100) * 100;   /* mismo cálculo que la ficha (−10 %, hacia abajo a la centena) */
      return '<button type="button" class="pl-pack pl-rev' + (pop ? ' pl-pack--pop' : '') + '" data-i="' + i + '">' +
        (pop ? '<span class="pl-pack__cinta">La mejor cuenta</span>' : '') +
        '<span class="pl-pack__cant"><b>' + (k.cant * 2) + '</b>peladores</span>' +
        '<span class="pl-pack__info"><span class="pl-pack__nom">' + esc(k.texto) + '</span>' +
          '<span class="pl-pack__cada">' + pesos(cada) + ' cada uno</span>' +
          '<span class="pl-pack__cada">o ' + pesos(tarjeta) + ' con tarjeta</span></span>' +
        '<span class="pl-pack__pr">' + pesos(k.precio) + (k.antes ? '<s>' + pesos(k.antes) + '</s>' : '') + '</span>' +
      '</button>';
    }).join('');
    return '<section class="pl-oferta" id="pl-oferta" aria-labelledby="pl-h2of">' +
      '<span class="pl-chip">Envío gratis en todos</span>' +
      '<h2 class="pl-h2" id="pl-h2of">Elige tu pack y pagas al recibir</h2>' +
      '<div class="pl-oferta__grid">' + tarjetas + '</div>' +
      '<p class="pl-oferta__nota">Pagas en efectivo al repartidor, o con tarjeta ahora y te sale 10&nbsp;% más barato.</p>' +
    '</section>';
  }

  /* lo que de la ficha común se reemplaza por lo de arriba: se esconde (sigue en la página, la lógica del pedido no cambia).
     Reseñas, garantía, preguntas, despacho y formulario NO se tocan. */
  var FUERA = ['.arriba2', 'section.promo-sec', 'section.pagoAnt', 'section.desc', '.zon-sec', '.vid-wrap', '.form-sec', '.med-sec', '.res-sec', '.cmp-sec', '.ba-sec', '.esc-sec'];
  function esconder(cont) {
    FUERA.forEach(function (s) { [].forEach.call(cont.querySelectorAll(s), function (el) { el.classList.add('pl-fuera'); }); });
    var b = cont.querySelector('#btnArriba'); if (b && b.closest('section')) b.closest('section').classList.add('pl-fuera');
    var o = cont.querySelector('.otros'); if (o && o.closest('section')) o.closest('section').classList.add('pl-fuera');
  }

  /* historias: barra de avance, flechas, teclado y vibración al cambiar de pantalla */
  function historias(cont) {
    var pista = cont.querySelector('.pl-rec__pista');
    var barras = cont.querySelectorAll('.pl-rec__barras i');
    var hist = cont.querySelectorAll('.pl-hist');
    if (!pista || !hist.length) return;
    var actual = -1;
    function ir(i) {
      i = Math.max(0, Math.min(hist.length - 1, i));
      pista.scrollTo({ left: i * pista.clientWidth, behavior: QUIETO ? 'auto' : 'smooth' });
    }
    function marcar() {
      var i = Math.max(0, Math.min(hist.length - 1, Math.round(pista.scrollLeft / (pista.clientWidth || 1))));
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

  /* aparecer al bajar (sin librerías). Sin IntersectionObserver o con reducir movimiento: todo visible. */
  function revelar(cont) {
    if (QUIETO || !('IntersectionObserver' in window)) return;
    document.body.classList.add('pl-anima');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('pl-visto'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    [].forEach.call(cont.querySelectorAll('.pl-rev'), function (el, i) {
      el.style.transitionDelay = (i % 3) * 90 + 'ms';
      io.observe(el);
    });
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
    arriba.insertAdjacentHTML('beforebegin', intro(p) + recorrido() + beneficios() + oferta(p));
    esconder(cont);
    document.body.classList.add('p-pelador');

    /* tocar un pack: lo deja elegido en el formulario (el mismo botón de la ficha) y baja al pedido */
    [].forEach.call(cont.querySelectorAll('.pl-pack'), function (b) {
      b.addEventListener('click', function () {
        var f = cont.querySelector('#packsForm .pack[data-i="' + b.getAttribute('data-i') + '"]');
        if (f) f.click();
        [].forEach.call(cont.querySelectorAll('.pl-pack'), function (x) { x.classList.toggle('pl-pack--sel', x === b); });
        vibrar();
        var ped = document.getElementById('pedir');
        if (ped) ped.scrollIntoView({ behavior: QUIETO ? 'auto' : 'smooth' });
      });
    });
    historias(cont);
    revelar(cont);
    return true;
  }

  var intentos = 0;
  var reloj = setInterval(function () {
    if (montar() || ++intentos > 160) clearInterval(reloj);
  }, 50);
})();
