/* ============================================================
   HIDROLAVADORA INALÁMBRICA · Chile · Dropi 186596 (CompraFacil) · v1 22-12-2026
   Plano de la skill ui-ux-pro-max del 22-12 (design-system/hidrolavadora/pages/hidrolavadora.md), aprobado por James ("dale"):
     patrón #9 Video-First Hero · Glassmorphism · azul #1E40AF, botón verde #16A34A · Abril Fatface / Merriweather.
   Secciones propias, en el orden del plano:
     0 · héroe video-fondo: la foto sale primero y el video real arranca en ese mismo cuadro, con el titular encima
     1 · beneficios sobre el video (cifras)  2 · beneficios (tarjetas)  3 · cierre (cierre-cta)
   Ángulo A (James 22-12): lavar el auto en la casa, sin enchufe y con un balde de agua.
   2 baterías: confirmado por James. Maletín, minutos de batería y presión: NO confirmados → no se dicen.
   Video: metraje real de TikTok (7250370089457945858 y 7702922344263732502), sin letreros ni marcas de otros vendedores.
   ============================================================ */
(function () {
  'use strict';

  function pagina() {
    try { return window.__P || new URLSearchParams(location.search).get('p') || ''; } catch (e) { return ''; }
  }
  if (pagina() !== 'hidrolavadora') return;

  var MENOS = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var plata = function (n) { return '$' + Math.round(n).toLocaleString('es-CL'); };
  var svg = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; };
  var ESTRELLA = svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>');
  var FLECHA = svg('<path d="M5 12h14M13 6l6 6-6 6"/>');

  function datos() {
    return (window.PRODUCTOS || []).filter(function (x) { return x.id === 'hidrolavadora'; })[0] || null;
  }

  /* ---------- 0 · héroe ---------- */
  function heroe(p) {
    var r = p.resenasResumen;
    return '<section class="hl-heroe" data-sec="heroe:video-fondo" aria-labelledby="hl-h1">' +
      '<a class="hl-nota" href="#resenas"><span class="hl-estr" aria-hidden="true">' + ESTRELLA + ESTRELLA + ESTRELLA + ESTRELLA + ESTRELLA + '</span>' +
        '<span><b>' + r.nota.toFixed(1).replace('.', ',') + '</b> · ' + r.total + ' calificaciones<small>en publicaciones con 4,8 o más</small></span></a>' +
      '<div class="hl-cine">' +
        '<figure class="hl-cine__cuadro">' +
          '<img src="img/hid-heroe.webp?v=1" alt="Un hombre lava su auto en la entrada de la casa con la hidrolavadora inalámbrica y un balde de agua" width="1024" height="1536" fetchpriority="high">' +
          '<video muted loop playsinline preload="none" width="576" height="1024" data-src="img/hidrolavadora-ficha.mp4?v=1" aria-label="Video real: una hidrolavadora inalámbrica saca el agua de un balde y lava un auto"></video>' +
        '</figure>' +
        '<div class="hl-cine__sombra" aria-hidden="true"></div>' +
        '<button type="button" class="hl-pausa" aria-pressed="false" aria-label="Pausar el video" hidden>' +
          '<svg class="hl-stop" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>' +
          '<svg class="hl-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>' +
        '<div class="hl-cine__panel hl-vidrio">' +
          '<h1 class="hl-h1" id="hl-h1"><span><i>Lava tu auto en casa</i></span> <span><i>con un balde de agua.</i></span></h1>' +
          '<a class="hl-btn" href="#pedir">La quiero · ' + plata(p.packs[0].precio) + FLECHA + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="hl-bajada">' +
        '<p>Sin enchufe y sin buscar una llave de agua: pones la manguera en el balde, aprietas el gatillo y sale el chorro. Trae 2 baterías.</p>' +
        '<ul class="hl-datos">' +
          '<li>' + svg('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>') + 'Pagas al recibir</li>' +
          '<li>' + svg('<path d="M1.5 5h13v11h-13zM14.5 9h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>') + 'Envío gratis</li>' +
          '<li>' + svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>') + '2 a 4 días hábiles</li>' +
        '</ul>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 1 · números grandes ---------- */
  var NUMEROS = [
    ['2', 'baterías recargables', 'Se acaba una, pones la otra y sigues lavando.'],
    ['1', 'balde de agua', 'La manguera saca el agua del balde o de un bidón.'],
    ['0', 'enchufes al lavar', 'La usas en el pasaje, el patio o el estacionamiento.']
  ];
  function numeros() {
    return '<section class="hl-sec hl-cifras" data-sec="beneficios-video:cifras" aria-labelledby="hl-h2a">' +
      '<div class="hl-cifras__fondo" aria-hidden="true"></div>' +
      '<div class="hl-in"><h2 class="hl-h2" id="hl-h2a">Todo lo que necesitas para partir.</h2>' +
      '<dl class="hl-fila">' + NUMEROS.map(function (n) {
        return '<div class="hl-cifra hl-vidrio"><dt><span class="hl-cifra__n">' + n[0] + '</span><span class="hl-cifra__r">' + n[1] + '</span></dt><dd>' + n[2] + '</dd></div>';
      }).join('') + '</dl></div></section>';
  }

  /* ---------- 2 · tarjetas ---------- */
  var USOS = [
    ['hid-auto', 'El auto', 'Las ruedas con barro, la pintura con polvo y los vidrios, sin moverlo de tu casa.', 'Una mano apunta el chorro de agua a la rueda embarrada de un auto blanco'],
    ['hid-patio', 'La terraza', 'Baldosas, reja y muebles de afuera. El chorro empuja la tierra mientras tú caminas.', 'Una mujer lava el piso de baldosas de su terraza'],
    ['hid-bici', 'La bici y la moto', 'Entra entre los rayos y la cadena, donde el paño no llega.', 'Un joven lava una bicicleta de montaña con barro'],
    ['prod-hidrolavadora', 'El kit', 'Pistola, 2 baterías, cargador, manguera con filtro, boquillas y botella para espuma.', 'Pistola hidrolavadora con sus 2 baterías, cargador, manguera, boquillas y botella para espuma']
  ];
  function usos() {
    return '<section class="hl-sec hl-tarjetas" data-sec="beneficios:tarjetas" aria-labelledby="hl-h2b">' +
      '<div class="hl-in"><h2 class="hl-h2" id="hl-h2b">Una pistola para todo lo que se ensucia afuera.</h2>' +
      '<ul class="hl-grilla">' + USOS.map(function (u) {
        return '<li class="hl-tarjeta"><div class="hl-foto"><img src="img/' + u[0] + '.webp?v=1" alt="' + u[3] + '" width="900" height="900" loading="lazy"></div>' +
          '<div class="hl-tarjeta__txt"><h3 class="hl-h3">' + u[1] + '</h3><p>' + u[2] + '</p></div></li>';
      }).join('') + '</ul></div></section>';
  }

  /* ---------- 3 · cierre ---------- */
  function cierre(p) {
    var uno = p.packs[0], dos = p.packs[1];
    return '<section class="hl-sec hl-cierre" data-sec="cierre:cierre-cta" aria-labelledby="hl-h2c">' +
      '<figure class="hl-cierre__foto"><img src="img/hid-promo.webp?v=1" alt="Padre e hijo lavan juntos el auto, cada uno con su hidrolavadora" width="1024" height="1024" loading="lazy"></figure>' +
      '<div class="hl-cierre__panel hl-vidrio">' +
        '<h2 class="hl-h2" id="hl-h2c">Lleva 2: una para ti y otra para regalar.</h2>' +
        '<p>Pagas ' + plata(uno.precio * 2 - dos.precio) + ' menos que comprándolas por separado. El envío es gratis y pagas cuando te llegan.</p>' +
        '<p class="hl-cierre__precio"><b>' + plata(dos.precio) + '</b><span>las 2 hidrolavadoras</span></p>' +
        '<a class="hl-btn" href="#pedir">Pedir ahora' + FLECHA + '</a>' +
      '</div></section>';
  }

  function montar() {
    var cont = document.getElementById('prod');
    var arriba = cont && cont.querySelector('.arriba2');
    if (!arriba || !cont.querySelector('#pedir')) return false;
    if (cont.querySelector('.hl-heroe')) return true;
    var p = datos();
    if (!p) return false;

    var f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Merriweather:wght@400;700&display=swap';
    document.head.appendChild(f);

    arriba.insertAdjacentHTML('beforebegin', heroe(p) + numeros() + usos() + cierre(p));
    /* la galería común la reemplaza el héroe */
    var fuera = [].slice.call(cont.querySelectorAll('.vid-wrap, .arriba2'));
    var b = cont.querySelector('#btnArriba'), s = b && b.closest('section');
    if (s && !s.querySelector('#pedir')) fuera.push(s);
    fuera.forEach(function (x) { x.style.display = 'none'; x.setAttribute('aria-hidden', 'true'); });
    document.body.classList.add('p-hidrolavadora');
    return true;
  }

  /* ---------- video: no compite con la foto; se puede pausar y se detiene fuera de pantalla ---------- */
  function video() {
    var v = document.querySelector('.hl-cine video'), b = document.querySelector('.hl-pausa');
    if (!v || !b) return;
    var quiso = !MENOS;   /* lo que quiere la persona; con "menos movimiento" queda la foto y arranca solo si aprieta play */
    b.hidden = false;
    function pinta() {
      b.setAttribute('aria-pressed', String(!quiso));
      b.setAttribute('aria-label', quiso ? 'Pausar el video' : 'Ver el video');
    }
    function correr() {
      if (!v.src) v.src = v.getAttribute('data-src');
      var x = v.play();
      if (x && x.catch) x.catch(function () { quiso = false; pinta(); });
    }
    function visible() { var c = v.getBoundingClientRect(); return c.bottom > 60 && c.top < innerHeight && !document.hidden; }
    function ajustar() { if (quiso && visible()) { if (v.paused) correr(); } else if (!v.paused) v.pause(); }
    v.addEventListener('playing', function () { v.classList.add('hl-corre'); });
    b.addEventListener('click', function () { quiso = !quiso; pinta(); ajustar(); });
    pinta();
    var arrancar = function () { setTimeout(ajustar, 1500); };
    if (document.readyState === 'complete') arrancar(); else addEventListener('load', arrancar);
    var espera = 0;
    addEventListener('scroll', function () { if (!espera) espera = setTimeout(function () { espera = 0; ajustar(); }, 200); }, { passive: true });
    document.addEventListener('visibilitychange', ajustar);
  }

  /* ---------- efectos: si GSAP no está o se pidió menos movimiento, todo queda quieto y visible ---------- */
  function efectos() {
    document.body.classList.add('hl-listo');
    var g = window.gsap;
    if (!g || MENOS) return;
    /* cada efecto trae su seguro por tiempo: en un celular lento nunca queda un texto cortado ni una foto con el velo puesto */
    var seguro = function (t, fin) { setTimeout(function () { t.kill(); fin(); }, 2200); };
    var letras = document.querySelectorAll('.hl-h1 i');
    seguro(g.from(letras, { y: 14, duration: 0.6, stagger: 0.12, ease: 'power3.out' }), function () { [].forEach.call(letras, function (x) { x.style.transform = ''; }); });

    var cola = [];
    var poner = function (lista, antes, fn) {
      [].forEach.call(document.querySelectorAll(lista), function (x) {
        if (x.getBoundingClientRect().top < innerHeight) return;   /* lo que ya se ve no se toca */
        if (antes) antes(x);
        cola.push([x, fn]);
      });
    };
    var suelta = function (x) { return function () { x.style.transform = ''; }; };
    poner('.hl-cifra', null, function (c) { seguro(g.from(c, { y: 34, scale: 0.94, duration: 0.6, ease: 'back.out(1.6)' }), suelta(c)); });
    poner('.hl-foto', function (c) { c.style.setProperty('--hl-lava', '0%'); }, function (c) {
      seguro(g.to(c, { '--hl-lava': '101%', duration: 1.3, delay: 0.15, ease: 'power2.inOut' }), function () { c.style.setProperty('--hl-lava', '101%'); });
    });
    poner('.hl-cierre__panel', null, function (c) { seguro(g.from(c, { x: -30, duration: 0.6, ease: 'power3.out' }), suelta(c)); });
    var mirar = function () {
      cola = cola.filter(function (q) {
        if (q[0].getBoundingClientRect().top > innerHeight * 0.88) return true;
        q[1](q[0]); return false;
      });
      if (!cola.length) removeEventListener('scroll', mirar);
    };
    addEventListener('scroll', mirar, { passive: true });
  }

  var vueltas = 0;
  var reloj = setInterval(function () {
    var ok = montar();
    if (!ok && ++vueltas < 160) return;
    clearInterval(reloj);
    if (ok) { video(); setTimeout(efectos, 60); }
  }, 50);
})();
