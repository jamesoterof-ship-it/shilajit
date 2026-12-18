/* ============================================================
   CUCHILLO DE CHEF FINO · Dropi 111820 · v4 17-12-2026
   Plano del script ui-ux-pro-max, corrida 250: Soft UI Evolution · Scroll-Triggered Storytelling ·
   Abril Fatface / Merriweather.
   v4 (James 17-12: "todo el fondo oscuro", "hiciste la misma página del pelador, es repetitivo",
       "ponle efecto a esas secciones"). Estructura propia del patrón del script:
     0 · gancho: título enorme arriba, video al centro, datos a un lado y precio al otro
     1-3 · la historia: una ESCENA FIJA (sticky) que cambia de foto mientras pasan los capítulos
           (el problema > cómo es > el resultado), con línea de avance y botón chico al final de cada capítulo
     4 · cierre: la oferta en tres tarjetas y el botón grande
   La ficha de siempre sigue abajo (reseñas, promoción, garantía, preguntas, formulario) con su estructura;
   solo se oscurece en el CSS. Se quitan, como en todas, el video repetido y la galería de arriba.
   Efectos con GSAP: gsap.from + IntersectionObserver para lo que entra (clearProps siempre) y ScrollTrigger
   con scrub SOLO para mover. Si GSAP no carga o el cliente pidió reducir movimiento, todo queda visible.
   ============================================================ */
(function () {
  'use strict';

  function slug() {
    try { return window.__P || new URLSearchParams(location.search).get('p') || ''; } catch (e) { return ''; }
  }
  if (slug() !== 'cuchillo') return;

  var QUIETO = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-CL'); }
  function producto() {
    try { return (window.PRODUCTOS || []).filter(function (x) { return x.id === 'cuchillo'; })[0] || null; } catch (e) { return null; }
  }
  function palabras(txt) {
    return txt.split(' ').map(function (w) { return '<span class="cf-w"><span>' + esc(w) + '</span></span>'; }).join(' ');
  }
  function letras(txt) {
    return txt.split(' ').map(function (w) {
      return '<span class="cf-pal">' + w.split('').map(function (c) { return '<span class="cf-l">' + esc(c) + '</span>'; }).join('') + '</span>';
    }).join(' ');
  }

  var ICO = {
    efectivo: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    camion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 4.5h13v11h-13z"/><path d="M14.5 8.5h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    abajo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>',
    equis: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>',
    carro: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h3l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1l1.7-6.8H6.3"/></svg>'
  };
  function mini(txt) { return '<a class="cf-mini" href="#pedir"><i aria-hidden="true"></i>' + esc(txt) + '</a>'; }

  /* ---------- 0 · gancho ---------- */
  function intro(p) {
    var res = p.resenasResumen || null;
    var nota = res ? String(res.nota).replace('.', ',') : '4,9';
    var total = res ? res.total : (p.resenasReales || []).length;
    var uno = p.packs[0].precio, pre = Math.floor(uno * 0.9 / 100) * 100;
    return '<section class="cf-intro cf-grano" id="cf-gancho" aria-labelledby="cf-h1">' +
      '<div class="cf-intro__halo" aria-hidden="true"></div>' +
      /* James 17-12: "baja las letras y pon el video primero, es lo primero que se tiene que ver" */
      '<div class="cf-intro__escena">' +
        '<div class="cf-marco">' +
          '<video class="cf-intro__vid" autoplay muted loop playsinline preload="metadata" poster="img/cu-poster.webp?v=1" width="540" height="960"' +
            ' aria-label="Una clienta cortando papas y limones en láminas finas con el cuchillo">' +
            '<source src="img/cuchillo-ficha.mp4?v=1" type="video/mp4"></video>' +
          '<span class="cf-sello" aria-hidden="true"><span><b>2x</b>cocina<br>y asado</span></span>' +
          '<span class="cf-real">Video real de una clienta</span>' +
        '</div>' +
        '<div class="cf-intro__txt">' +
          (total ? '<a class="cf-nota" href="#resenas"><span class="cf-estr" aria-hidden="true">' + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + '</span>' +
            '<b>' + nota + '</b>&nbsp;· ' + total + ' opiniones</a>' : '') +
          '<h1 class="cf-h1" id="cf-h1" aria-label="Corta fino. Se guarda en su tubo."><span aria-hidden="true">' + letras('Corta fino.') + ' <em>' + letras('Se guarda en su tubo.') + '</em></span></h1>' +
          '<p class="cf-intro__sub">Hoja de acero delgada, con grabado. Láminas parejas de tomate, papa o asado, y cuando terminas, la hoja se guarda dentro de su tubo de metal.</p>' +
          '<div class="cf-precio">' +
            '<div class="cf-precio__desde">Desde</div>' +
            '<div class="cf-precio__n">' + pesos(uno) + '</div>' +
            '<div class="cf-precio__pp">o <b>' + pesos(pre) + '</b> pagando ahora con tarjeta</div>' +
            '<a class="cf-btn cf-btn--prim" href="#pedir">' + ICO.carro + 'Lo quiero</a>' +
            '<a class="cf-btn cf-btn--sec" href="#cf-historia">Ver la historia</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cf-lado">' +
        '<div class="cf-dato">' + ICO.efectivo + '<span><b>Pagas al recibir</b><small>En efectivo, cuando te llega</small></span></div>' +
        '<div class="cf-dato">' + ICO.camion + '<span><b>Envío gratis</b><small>A todo Chile</small></span></div>' +
        '<div class="cf-dato">' + ICO.reloj + '<span><b>2 a 4 días hábiles</b><small>Te llega a la puerta</small></span></div>' +
      '</div>' +
      '<a class="cf-bajar" href="#cf-historia">Baja y mira cómo funciona' + ICO.abajo + '</a>' +
    '</section>';
  }

  /* ---------- 1-3 · la historia: cada paso cambia la foto de la escena fija ---------- */
  var PASOS = [
    { id: 'cf-cap1', cap: 'Capítulo 1 · El problema', n: 1, img: 'img/cu-problema.webp?v=1', alt: 'Un cuchillo sin filo aplastando un tomate sobre la tabla: el jugo se sale',
      tit: 'El tomate se aplasta antes de cortarse.', txt: 'Con un cuchillo sin filo pasa todos los días:',
      lista: ['mal', ['El cuchillo aprieta en vez de cortar: el tomate se revienta y bota el jugo.', 'Las láminas salen gruesas y disparejas.', 'En el asado, la carne se desgarra en vez de salir en tajadas.']],
      mini: 'Quiero cortar parejo' },
    { id: 'cf-cap2', cap: 'Capítulo 2 · Cómo es', n: 2, img: 'img/prod-cuchillo-3.webp?v=1', contiene: true, alt: 'El cuchillo cerrado: un tubo de metal sobre una mesa de madera',
      tit: 'Cerrado, es un tubo de metal.', txt: 'La hoja queda guardada adentro de su tubo. Así se guarda en el cajón o se lleva al asado.' },
    { cap: 'Capítulo 2 · Cómo es', img: 'img/cu-ev5.webp?v=1', alt: 'Una mano desenroscando la tapa del tubo del cuchillo',
      tit: 'Desenroscas el tubo.', txt: 'Giras la tapa y sale la hoja. El mismo tubo es el mango cuando cortas.', uno: true },
    { cap: 'Capítulo 2 · Cómo es', img: 'img/cu-ev7.webp?v=1', alt: 'La hoja fina con grabado, ya fuera de su tubo',
      tit: 'Hoja fina, con grabado.', txt: 'Acero delgado con un grabado a lo largo de la hoja.', uno: true, mini: 'Lo quiero, pago al recibir' },
    { id: 'cf-cap3', cap: 'Capítulo 3 · El resultado', n: 3, img: 'img/cu-mc8.webp?v=1', alt: 'El cuchillo junto a láminas finas de papa y tomatillo sobre una tabla',
      tit: 'Láminas finas, sin aplastar.', txt: 'Papas, tomates, limones: cortes parejos en un solo pase. Foto real de una clienta.' },
    { cap: 'Capítulo 3 · El resultado', img: 'img/cu-asado.webp?v=1', alt: 'Una mano cortando carne asada en tajadas finas con el cuchillo',
      tit: 'Y en el asado, tajadas parejas.', txt: 'De la cocina a la parrilla con el mismo cuchillo.', uno: true,
      lista: ['bien', ['<b>Corta, no aprieta.</b> El tomate sale en láminas.', '<b>Cocina y asado.</b> Verduras, frutas y carne.', '<b>Filo guardado.</b> Cerrado, la hoja queda en su tubo.']],
      mini: 'Pedir el mío' }
  ];
  function historia() {
    return '<section class="cf-hist cf-grano" id="cf-historia" aria-label="Cómo funciona el cuchillo, en tres capítulos">' +
      '<div class="cf-hist__in">' +
        '<figure class="cf-escena" aria-hidden="true"><div class="cf-escena__caja">' +
          PASOS.map(function (s, i) {
            return '<img src="' + s.img + '" alt="" loading="' + (i < 2 ? 'eager' : 'lazy') + '" class="' + (i === 0 ? 'cf-on' : '') + (s.contiene ? ' cf-contiene' : '') + '" width="800" height="1000">';
          }).join('') +
          '<span class="cf-escena__cap">' + esc(PASOS[0].cap.split(' · ')[1]) + '</span>' +
          '<span class="cf-escena__cont"><b>01</b> / 0' + PASOS.length + '</span>' +
        '</div></figure>' +
        '<div class="cf-pasos">' +
          '<div class="cf-pasos__linea" aria-hidden="true"><i></i></div>' +
          PASOS.map(function (s, i) {
            var lista = s.lista ? '<ul class="cf-lista cf-lista--' + s.lista[0] + '">' + s.lista[1].map(function (t) {
              return '<li>' + (s.lista[0] === 'mal' ? ICO.equis : ICO.check) + '<span>' + (s.lista[0] === 'bien' ? t : esc(t)) + '</span></li>';
            }).join('') + '</ul>' : '';
            return '<article class="cf-paso' + (s.uno ? ' cf-paso--uno' : '') + (i === 0 ? ' cf-ahora' : '') + '"' + (s.id ? ' id="' + s.id + '"' : '') + ' data-i="' + i + '">' +
              (s.n ? '<p class="cf-rot"><b aria-hidden="true">0' + s.n + '</b>' + esc(s.cap.split(' · ')[1]) + '</p>' : '') +
              '<h2 class="cf-h2">' + palabras(s.tit) + '</h2>' +
              '<p class="cf-p">' + esc(s.txt) + '</p>' +
              lista +
              (s.mini ? '<div>' + mini(s.mini) + '</div>' : '') +
            '</article>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 4 · cierre ---------- */
  function cierre(p) {
    var top = p.popular != null ? p.popular : 1;
    return '<section class="cf-cierre cf-grano" id="cf-cierre" aria-labelledby="cf-h2d">' +
      '<div class="cf-cierre__in">' +
        '<p class="cf-rot"><b aria-hidden="true">04</b>La oferta</p>' +
        '<h2 class="cf-h2" id="cf-h2d">' + palabras('Lleva 2: uno para la cocina y otro para el asado.') + '</h2>' +
        '<p class="cf-p">Pagas en efectivo cuando te llega. El envío es gratis a todo Chile.</p>' +
        '<figure class="cf-cierre__foto"><img src="img/cu-promo.webp?v=1" alt="Dos cuchillos con sus tubos sobre una tabla de asado" loading="lazy" width="900" height="900"></figure>' +
        '<ul class="cf-packs">' +
          p.packs.map(function (k, i) {
            return '<li class="cf-pack' + (i === top ? ' cf-pack--top' : '') + '">' +
              (i === top ? '<span class="cf-etq">El más pedido</span>' : '') +
              '<span class="cf-pack__n">' + esc(k.texto) + '</span>' +
              '<span class="cf-pack__precio">' + pesos(k.precio) + '</span>' +
              '<small>' + (k.cant > 1 ? pesos(k.precio / k.cant) + ' cada uno' : 'Envío gratis') + '</small>' +
            '</li>';
          }).join('') +
        '</ul>' +
        '<a class="cf-btn cf-btn--prim" href="#pedir">' + ICO.carro + 'Pedir ahora · pago al recibir</a>' +
      '</div>' +
    '</section>';
  }

  function montar() {
    var cont = document.getElementById('prod');
    if (!cont) return false;
    var arriba = cont.querySelector('.arriba2');
    if (!arriba || !cont.querySelector('#pedir')) return false;
    if (cont.querySelector('.cf-intro')) return true;
    var p = producto();
    if (!p || !p.packs) return false;

    if (!document.getElementById('cf-fuente')) {
      var l = document.createElement('link');
      l.id = 'cf-fuente'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap';
      document.head.appendChild(l);
    }
    arriba.insertAdjacentHTML('beforebegin', intro(p) + historia() + cierre(p));
    /* como en todas las fichas con diseño propio: el video ya está en el gancho y la galería de arriba lo repite */
    var fuera = [].slice.call(cont.querySelectorAll('.vid-wrap, .arriba2'));
    var bA = cont.querySelector('#btnArriba'); if (bA && bA.closest('section') && !bA.closest('section').querySelector('#pedir')) fuera.push(bA.closest('section'));
    fuera.forEach(function (v) { v.style.display = 'none'; v.setAttribute('aria-hidden', 'true'); });

    document.body.classList.add('p-cuchillo');
    if (!document.querySelector('.cf-avance')) document.body.insertAdjacentHTML('beforeend', '<div class="cf-avance" aria-hidden="true"><i></i></div>');
    escena();
    return true;
  }

  /* escena fija: el paso que está a media pantalla manda la foto (funciona sin GSAP) */
  function escena() {
    var barra = document.querySelector('.cf-avance i');
    function pintar() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (barra) barra.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    }
    window.addEventListener('scroll', function () { window.requestAnimationFrame(pintar); }, { passive: true });
    pintar();
    var fotos = document.querySelectorAll('.cf-escena img');
    var pasos = document.querySelectorAll('.cf-paso');
    var cont = document.querySelector('.cf-escena__cont b');
    var cap = document.querySelector('.cf-escena__cap');
    if (!('IntersectionObserver' in window) || !fotos.length) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = +e.target.getAttribute('data-i');
        [].forEach.call(fotos, function (f, j) { f.classList.toggle('cf-on', j === i); });
        [].forEach.call(pasos, function (s, j) { s.classList.toggle('cf-ahora', j === i); });
        if (cont) cont.textContent = '0' + (i + 1);
        if (cap) cap.textContent = PASOS[i].cap.split(' · ')[1];
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    [].forEach.call(pasos, function (s) { io.observe(s); });
  }

  /* ---------- efectos (300-500 ms; el plano prohíbe las animaciones rápidas) ---------- */
  function animar() {
    var g = window.gsap;
    if (!g || QUIETO) return;
    var ST = window.ScrollTrigger;
    if (ST) g.registerPlugin(ST);
    var PC = window.innerWidth >= 900;
    var C = 'opacity,transform';
    var prod = document.getElementById('prod');

    /* gancho: las letras caen en 3D, el video sube girando, los datos entran por los lados */
    g.from('.cf-h1 .cf-l', { yPercent: -130, rotateX: -100, opacity: 0, transformPerspective: 500, duration: 0.5, stagger: 0.03, delay: 0.1, ease: 'back.out(1.8)', clearProps: C });
    g.timeline({ repeat: -1, repeatDelay: 3.4, delay: 2.6 })
      .to('.cf-h1 .cf-l', { y: -10, duration: 0.25, stagger: 0.03, ease: 'power2.out' })
      .to('.cf-h1 .cf-l', { y: 0, duration: 0.4, stagger: 0.03, ease: 'bounce.out' }, 0.25);
    g.from('.cf-nota, .cf-intro__sub', { opacity: 0, y: 20, duration: 0.45, stagger: 0.1, delay: 0.5, ease: 'power2.out', clearProps: C });
    /* el video se ve de inmediato: solo un leve giro de entrada, sin esperar ni esconderse */
    g.from('.cf-marco', { y: 24, rotateX: 10, scale: 0.97, transformPerspective: 1000, duration: 0.45, ease: 'power3.out', clearProps: 'transform' });
    g.from('.cf-sello', { opacity: 0, scale: 0, rotate: -140, duration: 0.6, delay: 1, ease: 'back.out(1.9)', clearProps: C });
    g.to('.cf-sello', { y: -8, duration: 1.6, delay: 1.7, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    g.from('.cf-lado .cf-dato', { opacity: 0, y: 30, duration: 0.5, stagger: 0.12, delay: 0.75, ease: 'power3.out', clearProps: C });
    g.from('.cf-precio', { opacity: 0, x: PC ? 60 : 0, y: PC ? 0 : 30, duration: 0.5, delay: 0.95, ease: 'power3.out', clearProps: C });
    g.from('.cf-intro__halo', { opacity: 0, scale: 0.6, duration: 1.2, ease: 'power2.out', clearProps: C });

    /* en computador el video sigue al mouse */
    var marco = document.querySelector('.cf-marco'), intro = document.querySelector('.cf-intro');
    if (PC && marco && intro && g.quickTo) {
      var rx = g.quickTo(marco, 'rotationX', { duration: 0.5, ease: 'power2.out' });
      var ry = g.quickTo(marco, 'rotationY', { duration: 0.5, ease: 'power2.out' });
      intro.addEventListener('mousemove', function (ev) {
        var r = intro.getBoundingClientRect();
        g.set(marco, { transformPerspective: 1000 });
        ry(((ev.clientX - r.left) / r.width - 0.5) * 16);
        rx(-((ev.clientY - r.top) / r.height - 0.5) * 10);
      });
      intro.addEventListener('mouseleave', function () { rx(0); ry(0); });
    }

    /* scroll: el halo y el video se quedan atrás (profundidad); la línea de la historia se llena */
    if (ST) {
      g.to('.cf-intro__halo', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.cf-intro', start: 'top top', end: 'bottom top', scrub: 0.5 } });
      g.to('.cf-pasos__linea i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.cf-pasos', start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
      g.fromTo('.cf-escena__caja', { rotateX: 6, transformPerspective: 1200 }, { rotateX: -6, ease: 'none', scrollTrigger: { trigger: '.cf-hist', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      g.fromTo('.cf-cierre__foto img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cf-cierre__foto', start: 'top bottom', end: 'bottom 40%', scrub: 0.6 } });
    }

    if (!('IntersectionObserver' in window)) return;
    /* cada paso de la historia y el cierre entran con su propio movimiento */
    var ioPaso = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        ioPaso.unobserve(e.target);
        if (e.target.getBoundingClientRect().top < window.innerHeight * 0.6) return;
        var s = e.target, q = function (x) { return s.querySelectorAll(x); };
        g.from(q('.cf-rot b'), { opacity: 0, scale: 2.2, duration: 0.5, ease: 'power3.out', clearProps: C });
        g.from(q('.cf-rot'), { opacity: 0, x: -30, duration: 0.45, ease: 'power3.out', clearProps: C });
        g.from(q('.cf-h2 .cf-w > span'), { yPercent: 115, rotate: 6, duration: 0.5, stagger: 0.06, delay: 0.08, ease: 'power3.out', clearProps: 'transform' });
        g.from(q('.cf-p'), { opacity: 0, y: 20, duration: 0.45, delay: 0.25, ease: 'power2.out', clearProps: C });
        g.from(q('.cf-lista li'), { opacity: 0, x: -50, rotateY: -25, transformPerspective: 800, duration: 0.45, stagger: 0.13, delay: 0.35, ease: 'power3.out', clearProps: C });
        g.from(q('.cf-lista svg'), { scale: 0, rotate: -180, duration: 0.45, stagger: 0.13, delay: 0.5, ease: 'back.out(2.2)', clearProps: C });
        g.from(q('.cf-mini'), { opacity: 0, scale: 0.8, duration: 0.45, delay: 0.6, ease: 'back.out(2)', clearProps: C });
        g.from(q('.cf-pack'), { opacity: 0, y: 60, rotateX: -35, transformPerspective: 900, duration: 0.5, stagger: 0.12, delay: 0.3, ease: 'power3.out', clearProps: C });
        g.from(q('.cf-cierre__in > .cf-btn'), { opacity: 0, scale: 0.85, duration: 0.45, delay: 0.7, ease: 'back.out(2)', clearProps: C });
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    [].forEach.call(document.querySelectorAll('.cf-paso, .cf-cierre'), function (s) { ioPaso.observe(s); });

    /* la ficha de siempre: su estructura no cambia, solo entra con profundidad; el formulario nunca */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.getBoundingClientRect().top < window.innerHeight * 0.7) return;
        var hijos = [].filter.call(e.target.querySelectorAll(':scope > *, :scope > * > *'), function (el) { return el.offsetHeight > 0; }).slice(0, 14);
        g.from(hijos.length > 1 ? hijos : e.target, { opacity: 0, y: 40, rotateX: -12, transformPerspective: 900, duration: 0.5, stagger: 0.07, ease: 'power3.out', clearProps: C });
      });
    }, { rootMargin: '0px 0px 12% 0px' });
    [].forEach.call(prod.children, function (sec) {
      if (/cf-intro|cf-hist|cf-cierre/.test(sec.className)) return;
      if (sec.id === 'pedir' || sec.querySelector('#pedir') || sec.querySelector('form, input, select')) return;
      io.observe(sec);
    });
  }

  var intentos = 0;
  var reloj = setInterval(function () {
    if (montar() || ++intentos > 160) {
      clearInterval(reloj);
      if (document.querySelector('.cf-intro')) setTimeout(animar, 150);
    }
  }, 50);
})();
