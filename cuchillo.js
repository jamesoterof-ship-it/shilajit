/* ============================================================
   CUCHILLO DE CHEF FINO · Dropi 111820 · v1 17-12-2026
   Plano del script ui-ux-pro-max, corrida 250 (James 17-12: "¿para qué tienes el script ese?"):
     Soft UI Evolution · Scroll-Triggered Storytelling · Abril Fatface / Merriweather.
     Orden del plano: gancho > capítulo 1 (el problema) > capítulo 2 (cómo es) > capítulo 3 (el resultado)
     > cierre con botón. Botón chico al final de cada capítulo e indicador de avance.
   Igual que el pelador: las secciones de la ficha (reseñas, promoción, garantía, preguntas, formulario)
   quedan con su estilo de siempre; solo se quitan el video repetido y la galería de arriba.
   Efectos con gsap.from + IntersectionObserver: si GSAP no carga o el cliente pidió reducir movimiento,
   todo queda visible y quieto. El formulario no se anima nunca.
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

  function mini(txt) {
    return '<a class="cf-mini" href="#pedir"><i aria-hidden="true"></i>' + esc(txt) + '</a>';
  }
  function rot(n, txt) {
    return '<p class="cf-rot"><b aria-hidden="true">' + n + '</b>' + esc(txt) + '</p>';
  }

  /* ---------- 0 · gancho ---------- */
  function intro(p) {
    var res = p.resenasResumen || null;
    var nota = res ? String(res.nota).replace('.', ',') : '4,9';
    var total = res ? res.total : (p.resenasReales || []).length;
    return '<section class="cf-intro cf-grano" id="cf-gancho" aria-labelledby="cf-h1">' +
      '<div class="cf-intro__in">' +
        '<div class="cf-intro__media">' +
          '<div class="cf-marco">' +
            '<video class="cf-intro__vid" autoplay muted loop playsinline preload="metadata" poster="img/cu-poster.webp?v=1" width="540" height="960"' +
              ' aria-label="Una clienta cortando papas y limones en láminas finas con el cuchillo">' +
              '<source src="img/cuchillo-ficha.mp4?v=1" type="video/mp4"></video>' +
            '<span class="cf-sello" aria-hidden="true"><span><b>2x</b>cocina<br>y asado</span></span>' +
            '<span class="cf-real">Video real de una clienta</span>' +
          '</div>' +
        '</div>' +
        '<div class="cf-intro__txt">' +
          (total ? '<a class="cf-nota" href="#resenas"><span class="cf-estr" aria-hidden="true">' + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + ICO.estrella + '</span>' +
            '<b>' + nota + '</b>&nbsp;· ' + total + ' opiniones</a>' : '') +
          '<h1 class="cf-h1" id="cf-h1">' + palabras('Corta fino.') + ' <em>' + palabras('Se guarda en su tubo.') + '</em></h1>' +
          '<p class="cf-intro__sub">Hoja de acero delgada, con grabado. Láminas parejas de tomate, papa o asado, y cuando terminas, la hoja se guarda dentro de su tubo de metal.</p>' +
          '<ul class="cf-datos">' +
            '<li>' + ICO.efectivo + 'Pagas al recibir</li>' +
            '<li>' + ICO.camion + 'Envío gratis</li>' +
            '<li>' + ICO.reloj + '2 a 4 días hábiles</li>' +
          '</ul>' +
          '<div class="cf-intro__btns">' +
            '<a class="cf-btn cf-btn--prim" href="#pedir">' + ICO.carro + 'Lo quiero · desde ' + pesos(p.packs[0].precio) + '</a>' +
            '<a class="cf-btn cf-btn--sec" href="#cf-cap1">Ver la historia ' + ICO.abajo + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 1 · el problema ---------- */
  function cap1() {
    return '<section class="cf-sec cf-c1 cf-grano cf-cap" id="cf-cap1" aria-labelledby="cf-h2a">' +
      '<div class="cf-in cf-c1__grid">' +
        '<figure class="cf-foto"><img src="img/cu-problema.webp?v=1" alt="Un cuchillo sin filo aplastando un tomate sobre la tabla: el jugo se sale" loading="lazy" width="1024" height="1536"></figure>' +
        '<div>' +
          rot(1, 'El problema') +
          '<h2 class="cf-h2" id="cf-h2a">' + palabras('El tomate se aplasta antes de cortarse.') + '</h2>' +
          '<ul class="cf-dolor">' +
            '<li>' + ICO.equis + 'El cuchillo sin filo aprieta en vez de cortar: el tomate se revienta y bota el jugo.</li>' +
            '<li>' + ICO.equis + 'Las láminas salen gruesas y disparejas.</li>' +
            '<li>' + ICO.equis + 'En el asado, la carne se desgarra en vez de salir en tajadas.</li>' +
          '</ul>' +
          mini('Quiero cortar parejo') +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 2 · cómo es (cuadros reales de clientas y fotos del proveedor) ---------- */
  var PASOS = [
    { img: 'img/prod-cuchillo-3.webp?v=1', alt: 'El cuchillo cerrado: un tubo de metal sobre una mesa de madera', tit: 'Cerrado es un tubo', txt: 'La hoja queda guardada dentro de su tubo de metal.' },
    { img: 'img/cu-ev5.webp?v=1', alt: 'Una mano desenroscando la tapa del tubo del cuchillo', tit: 'Desenroscas', txt: 'Giras el tubo y sale la hoja.' },
    { img: 'img/cu-ev7.webp?v=1', alt: 'La hoja fina con grabado, ya fuera de su tubo', tit: 'Hoja fina con grabado', txt: 'Acero delgado con un grabado a lo largo de la hoja.' },
    { img: 'img/cu-mc8.webp?v=1', alt: 'El cuchillo junto a láminas finas de papa y tomatillo sobre una tabla', tit: 'Corta parejo', txt: 'Papas, tomates, limones: láminas finas en un solo pase.' }
  ];
  function cap2() {
    return '<section class="cf-sec cf-c2 cf-grano cf-cap" id="cf-cap2" aria-labelledby="cf-h2b">' +
      '<div class="cf-in">' +
        rot(2, 'Cómo es') +
        '<h2 class="cf-h2" id="cf-h2b">' + palabras('Un tubo que se abre en un cuchillo.') + '</h2>' +
        '<p class="cf-p">Fotos reales del cuchillo y de clientas usándolo en su cocina.</p>' +
        '<div class="cf-c2__pasos">' +
          PASOS.map(function (s, i) {
            return '<article class="cf-paso">' +
              '<div class="cf-paso__foto"><img src="' + s.img + '" alt="' + esc(s.alt) + '" loading="lazy" width="600" height="800">' +
                '<span class="cf-paso__num" aria-hidden="true">' + (i + 1) + '</span></div>' +
              '<div class="cf-paso__txt"><h3 class="cf-h3">' + esc(s.tit) + '</h3><p>' + esc(s.txt) + '</p></div>' +
            '</article>';
          }).join('') +
        '</div>' +
        mini('Lo quiero, pago al recibir') +
      '</div>' +
    '</section>';
  }

  /* ---------- 3 · el resultado ---------- */
  function cap3() {
    return '<section class="cf-sec cf-c3 cf-grano cf-cap" id="cf-cap3" aria-labelledby="cf-h2c">' +
      '<div class="cf-in">' +
        rot(3, 'El resultado') +
        '<h2 class="cf-h2" id="cf-h2c">' + palabras('Láminas finas, sin aplastar.') + '</h2>' +
        '<div class="cf-c3__grid">' +
          /* el antes y después va en su sección de siempre de la ficha (James 17-12); aquí, un cuadro real de una clienta */
          '<figure class="cf-foto cf-c3__ba"><img src="img/cu-mc26.webp?v=1" alt="Una clienta cortando limones en trozos parejos con el cuchillo" loading="lazy" width="600" height="800">' +
            '<figcaption>Foto real de una clienta.</figcaption></figure>' +
          '<div class="cf-c3__lado">' +
            '<figure class="cf-foto"><img src="img/cu-asado.webp?v=1" alt="Una mano cortando carne asada en tajadas finas con el cuchillo" loading="lazy" width="1024" height="1024"></figure>' +
            '<ul class="cf-pros">' +
              '<li>' + ICO.check + '<span><b>Corta, no aprieta.</b> El tomate sale en láminas y no se revienta.</span></li>' +
              '<li>' + ICO.check + '<span><b>De la cocina al asado.</b> Verduras, frutas y carne en tajadas parejas.</span></li>' +
              '<li>' + ICO.check + '<span><b>Filo guardado.</b> Cerrado, la hoja queda dentro de su tubo.</span></li>' +
            '</ul>' +
            mini('Pedir el mío') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 4 · cierre con botón ---------- */
  function cierre(p) {
    var top = p.popular != null ? p.popular : 1;
    return '<section class="cf-sec cf-cierre cf-grano cf-cap" id="cf-cierre" aria-labelledby="cf-h2d">' +
      '<div class="cf-in">' +
        rot(4, 'La oferta') +
        '<h2 class="cf-h2" id="cf-h2d">' + palabras('Lleva 2: uno para la cocina y otro para el asado.') + '</h2>' +
        '<p class="cf-p">Pagas en efectivo cuando te llega. El envío es gratis a todo Chile.</p>' +
        '<div class="cf-cierre__grid">' +
          '<figure class="cf-foto"><img src="img/cu-promo.webp?v=1" alt="Dos cuchillos con sus tubos sobre una tabla de asado" loading="lazy" width="1024" height="1024"></figure>' +
          '<div>' +
            '<ul class="cf-packs">' +
              p.packs.map(function (k, i) {
                return '<li' + (i === top ? ' class="cf-top"' : '') + '><span>' + esc(k.texto) +
                  (i === top ? '<span class="cf-etq">El más pedido</span>' : '') +
                  (k.cant > 1 ? '<small>' + pesos(k.precio / k.cant) + ' cada uno</small>' : '<small>Envío gratis</small>') + '</span>' +
                  '<span class="cf-precio">' + pesos(k.precio) + '</span></li>';
              }).join('') +
            '</ul>' +
            '<a class="cf-btn cf-btn--prim" href="#pedir">' + ICO.carro + 'Pedir ahora · pago al recibir</a>' +
          '</div>' +
        '</div>' +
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
      l.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Merriweather:wght@300;400;700&display=swap';
      document.head.appendChild(l);
    }
    arriba.insertAdjacentHTML('beforebegin', intro(p) + cap1() + cap2() + cap3() + cierre(p));
    /* como en el pelador (James 11-12): el video de la ficha ya está en el héroe y la galería de arriba repite el héroe */
    var fuera = [].slice.call(cont.querySelectorAll('.vid-wrap, .arriba2'));
    var bA = cont.querySelector('#btnArriba'); if (bA && bA.closest('section') && !bA.closest('section').querySelector('#pedir')) fuera.push(bA.closest('section'));
    fuera.forEach(function (v) { v.style.display = 'none'; v.setAttribute('aria-hidden', 'true'); });

    document.body.classList.add('p-cuchillo');
    if (!document.querySelector('.cf-avance')) {
      document.body.insertAdjacentHTML('beforeend', '<div class="cf-avance" aria-hidden="true"><i></i></div>' +
        '<nav class="cf-caps" aria-label="Capítulos">' +
          '<a href="#cf-gancho" aria-label="Inicio"></a><a href="#cf-cap1" aria-label="Capítulo 1: el problema"></a>' +
          '<a href="#cf-cap2" aria-label="Capítulo 2: cómo es"></a><a href="#cf-cap3" aria-label="Capítulo 3: el resultado"></a>' +
          '<a href="#cf-cierre" aria-label="La oferta"></a></nav>');
    }
    avance();
    return true;
  }

  /* indicador de avance: barra arriba + punto del capítulo actual (funciona sin GSAP) */
  function avance() {
    var barra = document.querySelector('.cf-avance i');
    function pintar() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (barra) barra.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    }
    window.addEventListener('scroll', function () { window.requestAnimationFrame(pintar); }, { passive: true });
    pintar();
    if (!('IntersectionObserver' in window)) return;
    var puntos = document.querySelectorAll('.cf-caps a');
    var ids = ['cf-gancho', 'cf-cap1', 'cf-cap2', 'cf-cap3', 'cf-cierre'];
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = ids.indexOf(e.target.id);
        [].forEach.call(puntos, function (a, j) { a.classList.toggle('cf-ahora', j === i); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- efectos (300-500 ms, nada rápido: "fast animations" está prohibido en el plano) ---------- */
  function animar() {
    var g = window.gsap;
    if (!g || QUIETO) return;
    var prod = document.getElementById('prod');

    /* clearProps en todo: los botones tienen transición CSS y sin esto quedaban con opacidad 0 al terminar */
    g.from('.cf-marco', { opacity: 0, y: 30, rotateY: -12, transformPerspective: 900, duration: 0.5, ease: 'power2.out', clearProps: 'opacity,transform' });
    g.from('.cf-sello', { opacity: 0, scale: 0.6, duration: 0.45, delay: 0.35, ease: 'back.out(1.6)', clearProps: 'opacity,transform' });
    g.from('.cf-h1 .cf-w > span', { yPercent: 110, duration: 0.5, stagger: 0.06, delay: 0.1, ease: 'power3.out', clearProps: 'transform' });
    g.from('.cf-nota, .cf-intro__sub, .cf-datos li, .cf-intro__btns .cf-btn', { opacity: 0, y: 16, duration: 0.45, stagger: 0.07, delay: 0.35, ease: 'power2.out', clearProps: 'opacity,transform' });

    if (!('IntersectionObserver' in window)) return;
    /* cada capítulo cuenta su parte al entrar: titular por palabras, foto con profundidad, lista en cascada */
    var ioCap = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        ioCap.unobserve(e.target);
        if (e.target.getBoundingClientRect().top < window.innerHeight * 0.7) return;
        var s = e.target;
        g.from(s.querySelectorAll('.cf-rot'), { opacity: 0, x: -16, duration: 0.4, ease: 'power2.out' });
        g.from(s.querySelectorAll('.cf-h2 .cf-w > span'), { yPercent: 110, duration: 0.5, stagger: 0.05, delay: 0.08, ease: 'power3.out' });
        g.from(s.querySelectorAll('.cf-foto'), { opacity: 0, y: 40, rotateX: 8, transformPerspective: 900, duration: 0.5, stagger: 0.12, delay: 0.12, ease: 'power2.out', clearProps: 'opacity,transform' });
        g.from(s.querySelectorAll('.cf-paso, .cf-dolor li, .cf-pros li, .cf-packs li, .cf-p'), { opacity: 0, y: 24, duration: 0.45, stagger: 0.08, delay: 0.2, ease: 'power2.out', clearProps: 'opacity,transform' });
        g.from(s.querySelectorAll('.cf-mini, .cf-cierre .cf-btn'), { opacity: 0, y: 12, duration: 0.4, delay: 0.5, ease: 'power2.out', clearProps: 'opacity,transform' });
      });
    }, { rootMargin: '0px 0px 12% 0px' });
    [].forEach.call(document.querySelectorAll('.cf-cap'), function (s) { ioCap.observe(s); });

    /* secciones de la ficha: solo se animan (su estilo no cambia); el formulario nunca */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.getBoundingClientRect().top < window.innerHeight * 0.7) return;
        var hijos = [].filter.call(e.target.querySelectorAll(':scope > *, :scope > * > *'), function (el) { return el.offsetHeight > 0; }).slice(0, 14);
        g.from(hijos.length > 1 ? hijos : e.target, { opacity: 0, y: 24, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'opacity,transform' });
      });
    }, { rootMargin: '0px 0px 12% 0px' });
    [].forEach.call(prod.children, function (sec) {
      if (sec.classList.contains('cf-intro') || sec.classList.contains('cf-cap')) return;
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
