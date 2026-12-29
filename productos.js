/* ============================================================
   CATALOGO DE LA TIENDA · JAYE GROUP CHILE

   Los precios son la escalera aprobada, la misma que usa Camila.
   Las descripciones NO son inventadas: salen de la ficha que Camila ya le
   da a los clientes por WhatsApp (prompt del Bot Chile), asi la pagina y el
   bot dicen lo mismo.
   Las preguntas frecuentes salen de lo que los clientes preguntan de verdad
   en las conversaciones (medido sobre 7 dias).

   Para agregar un producto nuevo: se copia un bloque y listo.
   La tienda y las campañas apuntan aca — no hay que tocar nada mas.

   fotos: la primera es la de la tarjeta en la tienda; las demas arman la
   galeria de la ficha. Si un archivo no existe, la galeria lo salta sola.
   ============================================================ */
/* ============================================================
   REGLA FIJA · ESTA ESTRUCTURA NO SE CAMBIA

   Todos los productos usan el MISMO molde de pagina. Lo unico que se puede
   cambiar por producto son los COLORES (de botones y secciones) y el
   contenido de aca abajo. La estructura, el orden de las secciones y el
   formulario se quedan igual para todos.

   Orden de la ficha, para cualquier producto:
     galeria · estrellas · precio y nombre · boton
     que incluye · el cambio · resultados · que lo hace diferente
     descripcion · resenas · garantia 30 dias · preguntas
     con quien se despacha · tambien te puede interesar · formulario
     + boton flotante y WhatsApp

   Para agregar un producto nuevo: se copia un bloque de abajo y se cambian
   sus datos. Hereda toda la pagina solo.

   Campos por producto:
     id, nombre, sub, categoria, foto, fotos[]      lo basico
     acento                                          su color
     desc, puntos[]                                  descripcion
     formulaRotulo, formulaTitulo, formulaSub, formula[]
     comparaTitulo, compara[]                        la tabla
     fotosResenas[]                                  fotos de clientes
     packs[], popular                                precios
   ============================================================ */
window.PRODUCTOS = [
  /* ============================================================
     BÁLSAMO DE COLÁGENO · CHILE · 29-09-2026 · copia idéntica de la ficha de España
     ============================================================ */
  {
    id: 'balsamo', unidad: 'uno', promo: 2,

    /* Dropi CHILE: id 91556 · Importadora Oferfly · costo $3.200 (alterno 154619, Esteban, $3.100).
       Copia IDÉNTICA de la ficha de España (James, 29-09): mismo hero, mismas fotos,
       mismo video y mismos textos; solo cambia lo que era de España. */
    dropiId: 91556,

    nombre: 'Bálsamo de Colágeno Rosetimes',
    sub: 'Stick hidratante multizona · 8 g',
    categoria: 'Belleza',
    etiqueta: 'Nuevo en Chile',
    etiquetaOro: true,

    /* 'foto' es la MINIATURA (tarjeta y packs). 'fotos' es la GALERÍA.
       Las tres las hizo James el 25-09. Se quitó la del catálogo del proveedor:
       era un collage con los rótulos FOREHEAD / FACE / LIPS / BODY en INGLÉS
       encima, y esto se vende en España.
       El hero NO se repite aquí: se veía dos veces en la misma pantalla. */
    foto: 'img/balsamo-mano.webp?v=1',
    fotos: [
      'img/balsamo-uso.webp?v=1',    // aplicándoselo en el pómulo: se entiende el gesto de un vistazo
      'img/balsamo-mano.webp?v=1',   // sosteniéndolo: se lee la etiqueta y el tamaño real
      'img/balsamo-bolso.webp?v=1',  // junto al bolso: los 8 g que caben en cualquier parte
    ],

    /* ---- VÍDEO DE LA FICHA ----
       Sale del vídeo del propio vendedor del producto (720x1280, sin marca de
       agua de ningún creador). Se mapeó a 2 fotogramas por segundo para
       localizar los rótulos en inglés y se cortaron SOLO los tramos limpios:
       quedan 7,2 s con cinco planos, sin una sola letra y SIN AUDIO (James:
       "nada de texto ni audio"). Los textos estaban en 4,0-5,3 · 7,0-7,3 ·
       10,5-11,3 y esos segundos no entran. */
    /* 28-09: re-cortado. El video anterior dejaba un cuadro con el nombre de OTRA marca
       ("Wrinkle Bounce Multi Balm", seg. 3,3), el antes/despues de las munecas (4,2-4,6) y un
       texto en ingles (5,9). En la UE y en Meta el antes/despues en cosmetica esta prohibido. */
    video: 'img/balsamo-ficha.mp4?v=2',

    /* ---- HERO ----
       La foto vertical 1024x1536 que hizo James: el bálsamo en primer plano y
       la modelo detrás, desenfocada. El producto manda.
       En 'titulo' se permite <b> para el trozo en dorado; el resto se escapa.
       OJO CON EL TITULAR: nada de "elimina arrugas" ni "rejuvenece". Solo se
       puede hablar de APARIENCIA (Reglamento UE 655/2013), y además Meta
       rechaza las promesas médicas en cosmética. */
    hero: {
      img: 'img/hero-balsamo.webp?v=1',
      kicker: 'Nuevo en Chile',
      titulo: 'Dos segundos,<br>y la piel<br><b>deja de tirar.</b>',   /* con coma y punto, como el titular de la máscara: la cursiva sin puntuación queda coja */
      sub: 'Bálsamo de colágeno en stick. Se desliza y listo: rostro, contorno, labios, cuello y escote.',
      datos: [
        ['envio', 'Envío gratis'],
        ['reloj', 'En 2 a 4 días'],
        ['pago', 'Pagas al recibir'],
      ],
    },
    /* Rosa de acento. Era #B76E79 y daba 3,8:1 tanto en blanco sobre él (la
       cinta de la promo, el -32%, el contador) como al revés (el botón
       secundario). Pide 4,5. Este da 5,3:1 y sigue siendo el rosa del envase,
       solo un punto más cerrado. Regla: ux/contraste. */
    acento: '#A8505F',   /* oro rosa: cosmetica, y distinto del oro de la marca */

    /* ---- Escasez: SOLO datos reales del Radar. En España inventar urgencia
       es practica desleal (art. 5 y 7 Ley 3/1991). Estas cifras salen de
       radar_stock, pais='España', id 2287. ---- */
    escasez: { hoy: 179, mejorDia: 229, quedan: 924,
      nota: 'Se despacha por orden de pedido y pagas recién cuando lo tienes en la mano.' },

    desc: 'El Bálsamo Rosetimes es un hidratante en formato stick con colágeno, vitamina E y ceramida. Se gira la base, se desliza sobre la piel y listo: no hay que untarse las manos ni calcular cantidad. Al hidratar, la piel se ve más suave y las líneas de expresión se marcan menos. Sirve en rostro, frente, contorno de ojos, labios, cuello y escote, y se puede usar antes del maquillaje o por encima, para retocar durante el día. Son 8 g que caben en cualquier bolso.',

    puntos: [
      'Colágeno, vitamina E y ceramida',
      'Ayuda a suavizar la apariencia de las líneas de expresión',
      'Aporta hidratación a la piel seca y tirante',
      'Se aplica directo, sin ensuciarte las manos',
      'Rostro, contorno, labios, cuello y escote',
    ],

    formulaRotulo: 'La fórmula',
    formulaTitulo: 'Cinco activos y un formato que no ensucia.',
    formulaSub: 'Hidratación de verdad, en un gesto de dos segundos.',
    formula: [
      ['fibra', 'Colágeno', 'Acompaña la elasticidad y la firmeza de la piel.'],
      ['pluma', 'Vitamina E', 'Antioxidante: protege del desgaste diario.'],
      ['agua', 'Glicerina vegetal', 'Retiene el agua en la capa superficial: la piel deja de sentirse tirante.'],
      ['ojo', 'Ceramida', 'Refuerza la barrera de la piel y mejora la textura.'],
      ['llave', 'Stick giratorio', 'Giras la base y aplicas. Sin manos, sin derrames y sin gastar de más.'],
      ['casa', '8 g que caben en el bolso', 'Para retocar donde estés, antes o después del maquillaje.'],
    ],

    /* ---- Linea de tiempo: la seccion que mejor funciona en las paginas
       españolas que ya venden este producto. Sin porcentajes inventados. ---- */
    medida: {
      titulo: '¿Cuándo se nota?',
      filas: [['Día 1', 'la piel deja de tirar'], ['Día 7', 'se ve más hidratada'], ['Día 21', 'las líneas finas se marcan menos']],
      texto: 'Es un cosmético, no un tratamiento médico: trabaja sobre la apariencia de la piel. La hidratación se nota desde los primeros días. Para que las líneas finas se vean menos marcadas hay que usarlo a diario durante unas tres semanas, y el resultado depende de tu tipo de piel y de la constancia.',
      boton: 'Lo quiero, pago al recibir',
    },

    comparaTitulo: '¿Qué lo hace diferente?',
    compara: [
      'Se aplica directo sobre la piel: no hay que untarse las manos ni medir cantidad.',
      'Formato sólido: no se derrama en el bolso ni se reseca como una crema abierta.',
      'Un solo producto para rostro, labios, cuello y escote.',
      'Se puede usar antes del maquillaje o por encima, para retocar a media tarde.',
    ],

    /* ---- Preguntas del producto. Las de envio y pago van detras, iguales
       para todos los productos de la tienda. ---- */
    preguntas: [
      { q: '¿Dónde me lo puedo aplicar?', a: 'En rostro, frente, contorno de ojos, labios, cuello y escote. Evita el interior del ojo y las heridas abiertas.' },
      { q: '¿Se puede usar con maquillaje?', a: 'Sí. Antes, como base hidratante, o por encima para retocar durante el día. Al ser un stick no arrastra el maquillaje.' },
      { q: '¿Cuántas veces al día?', a: 'Las que necesites. Lo habitual es por la mañana y por la noche, y un retoque en las zonas que notes secas.' },
      { q: '¿Quita las arrugas?', a: 'No, y quien se lo diga le está engañando. Es un cosmético hidratante: cuando la piel está bien hidratada las líneas se marcan menos y se ven más suaves. No elimina arrugas ni sustituye ningún tratamiento médico.' },
      { q: '¿Cuánto me dura?', a: 'Trae 8 g. Lo que dure depende de cuántas zonas te apliques y con qué frecuencia.' },
      { q: '¿Sirve para piel sensible?', a: 'Es un cosmético de uso externo. Como con cualquier producto nuevo, conviene probarlo primero en una zona pequeña. Si tienes la piel reactiva o alguna afección dermatológica, consúltalo antes con tu dermatólogo.' },
    ],

    /* ---- Fotos de clientes: VACIO. No tenemos clientes en España todavia y
       en la UE no se pueden mostrar testimonios que no sean reales
       (Directiva UE 2019/2161). Se llena cuando haya pedidos entregados. ---- */
    fotosResenas: ['img/rev/r01.webp','img/rev/r04.webp','img/rev/r07.webp','img/rev/r09.webp','img/rev/r10.webp','img/rev/r12.webp','img/rev/r17.webp','img/rev/r24.webp','img/rev/r33.webp','img/rev/r35.webp','img/rev/r37.webp','img/rev/r38.webp','img/rev/r40.webp','img/rev/r45.webp','img/rev/r55.webp'],
    antesDespues: '',

    /* ---- PRECIOS aprobados por James el 29-09-2026 (Chile): 20.500 / 27.500 / 36.500.
       El «antes» del 1 es un 30 % sobre el precio; los de 2 y 3, lo que costaría comprarlos sueltos. ---- */
    packs: [
      { cant: 1, precio: 20500, antes: 26900, texto: '1 unidad' },
      { cant: 2, precio: 27500, antes: 41000, texto: '2 unidades' },
      { cant: 3, precio: 36500, antes: 61500, texto: '3 unidades' },
    ],
    /* OJO: 'popular' es el INDICE del pack, no la cantidad. 1 = el segundo de
       la lista = el pack de 2 unidades, que es el que se empuja: el envio es
       fijo por pedido, asi que dos unidades parten el flete a la mitad. */
    popular: 1,

  },




  {
    id: 'almohada', unidad: 'una', promo: 2,
    video: 'img/almohada.mp4?v=3',
    heroEfecto: true,
    escasez: { hoy: 50, mejorDia: 173, quedan: 1054,
      nota: 'Es de las que más rota en bodega. Se despacha por orden de pedido y pagas recién cuando la tienes en la mano.' },
    zonas: {
      img: 'img/prod-almohada.webp?v=1',
      /* foto SIN los rotulos del proveedor: sobre ella van los puntos que se
         tocan. Campos nuevos, la ficha vieja los ignora sin romperse. */
      imgZonas: 'img/almohada-zonas.webp?v=1',
      puntos: [[13, 47], [46, 30], [70, 48]],
      etiquetas: ['De lado', 'Boca arriba', 'El cuello'],
      titulos: ['Los costados, más altos', 'El centro, más bajo', 'El soporte cervical'],
      rotulo: 'Cómo se usa',
      titulo: 'Una zona para cada postura',
      sub: 'No es una almohada deforme: cada parte tiene una función distinta.',
      pies: [
        'Los dos costados son los más altos. Ahí apoyas cuando duermes de lado: ese alto extra cubre el ancho del hombro y el cuello queda derecho, no doblado hacia abajo.',
        'El centro es más bajo. Ahí apoyas cuando duermes boca arriba, para que la cabeza no quede empujada hacia adelante.',
        'El panel gris del frente es el soporte cervical. Apoya la curva del cuello en vez de dejarla colgando en el aire, que es lo que hace que amanezcas tieso.',
      ],
    },
    medida: {
      titulo: '¿Le sirve tu funda de siempre?',
      filas: [['60 cm','de largo'],['40 cm','de ancho'],['10-13 cm','de alto según la zona']],
      texto: 'Sí. Mide 60 x 40, que es la medida estándar de almohada en Chile, así que le entra cualquier funda que ya tengas en la casa. No tienes que comprar nada aparte.',
      boton: 'Lo quiero, pago al recibir',
    },
    fotosResenas: ['img/resenas-almohada/ra1.webp?v=1','img/resenas-almohada/ra2.webp?v=1','img/resenas-almohada/ra3.webp?v=1','img/resenas-almohada/ra4.webp?v=1','img/resenas-almohada/ra5.webp?v=1','img/resenas-almohada/ra6.webp?v=1','img/resenas-almohada/ra7.webp?v=1','img/resenas-almohada/ra8.webp?v=1','img/resenas-almohada/ra9.webp?v=1','img/resenas-almohada/ra10.webp?v=1'],
    antesDespues: 'img/prod-almohada-ba.webp?v=2',
    antesDespuesSub: 'Despertar con el cuello tieso, o despertar con el cuello apoyado toda la noche.',
    /* preguntas DEL PRODUCTO; las de despacho van detras, iguales para todos */
    preguntas: [
      { q: '¿Qué mide? ¿Le sirve mi funda?', a: 'Mide 60 cm de largo por 40 de ancho, la medida estándar de almohada, así que le entra cualquier funda que ya tengas en casa. El alto va de 10 cm en el centro a 13 cm en los costados.' },
      { q: 'Duermo de lado, ¿me sirve igual?', a: 'Sí, para eso están los costados más altos: cubren el ancho del hombro y dejan el cuello derecho. El centro, más bajo, es para cuando duermes boca arriba.' },
      { q: '¿Es dura o blanda?', a: 'Es de espuma viscoelástica: firme al tocarla, pero se amolda con el calor del cuerpo en un par de minutos y vuelve a su forma cuando te levantas. No se aplasta como las de relleno suelto.' },
      { q: '¿Se puede lavar?', a: 'La funda se saca y se lava normal. La espuma no se lava ni se mete a la lavadora: se airea y listo.' },
      { q: '¿Me va a quitar el dolor de cuello?', a: 'Mantiene la cabeza y el cuello alineados con la columna mientras duermes, que es lo que evita levantarse con el cuello tieso. Pero es una almohada, no un tratamiento: si tienes un problema médico, eso lo ve un doctor.' },
    ],
    formulaRotulo: "Qué incluye",
    formulaTitulo: "Tres alturas en una sola almohada.",
    formulaSub: "Una zona para dormir de lado, otra para boca arriba y el soporte del cuello al frente.",
    formula: [["ondas","Centro más bajo","Para dormir boca arriba sin que la cabeza quede empujada."],["escudo","Costados más altos","Cubren el ancho del hombro cuando te giras de lado."],["pluma","Soporte cervical","El panel gris apoya la curva del cuello en vez de dejarla en el aire."],["fibra","Espuma viscoelástica","Se amolda con el calor del cuerpo y vuelve a su forma."],["agua","Funda lavable","Se saca y se lava normal."],["casa","Mide 60 x 40","La medida estándar: le sirve tu funda de siempre."]],
    comparaTitulo: "¿Qué la hace diferente?",
    compara: ["Tres alturas en la misma almohada: no eliges entre dormir de lado o boca arriba.","La espuma viscoelástica vuelve a su forma — no se aplasta como las de relleno suelto.","Mide 60 x 40, la medida estándar: le entra cualquier funda que ya tengas."],
    nombre: 'Almohada Cervical Ergonómica',
    sub: 'Espuma viscoelástica con tres zonas · 60 x 40 cm',
    categoria: 'Hogar',
    foto: 'img/prod-almohada.webp?v=1',
    fotos: ['img/prod-almohada.webp', 'img/prod-almohada-2.webp', 'img/prod-almohada-3.webp'],
    acento: '#1B6FD6',   /* azul de sus propias placas */
    desc: 'Es una almohada cervical ergonómica de espuma viscoelástica, con tres zonas de distinta altura. El centro es más bajo, para cuando duermes boca arriba, y los costados son más altos, para cuando te giras de lado: ese alto extra cubre el ancho del hombro y deja el cuello derecho. Al frente tiene la zona de soporte cervical, el panel gris de malla transpirable, que apoya la curva del cuello en vez de dejarla colgando. Mide 60 x 40 cm, la medida estándar, así que le sirve cualquier funda que ya tengas en la casa. La funda se saca y se lava.',
    puntos: [
      'Tres zonas: de lado, boca arriba y soporte de cuello',
      'Espuma viscoelástica: se amolda y vuelve a su forma',
      'Mide 60 x 40 — le sirve tu funda de siempre',
      'Panel de malla transpirable en la zona del cuello',
      'Funda que se saca y se lava',
    ],
    packs: [
      { cant: 1, precio: 29500, antes: 44900, texto: '1 unidad' },
      { cant: 2, precio: 39500, antes: 59000, texto: '2 unidades' },
      { cant: 3, precio: 49500, antes: 88500, texto: '3 unidades' },
    ],
    popular: 2,
  },
  {
    id: 'mascara', unidad: 'una', promo: 2,
    fotosResenas: ['img/resenas-mascara/rm1.webp?v=1','img/resenas-mascara/rm2.webp?v=1','img/resenas-mascara/rm3.webp?v=1','img/resenas-mascara/rm4.webp?v=1','img/resenas-mascara/rm5.webp?v=1'],
    /* preguntas DEL PRODUCTO; las de despacho van detras, iguales para todos */
    preguntas: [
      { q: '¿Puedo llevar una sola?', a: 'Sí, una máscara sale $18.500. Pero el pack de 2 queda en $23.500: la segunda te sale por $5.000 más, por eso es el que más piden.' },
      { q: '¿Hace grumos?', a: 'No. El cepillo peina pestaña por pestaña, así que no quedan grumos ni pestañas pegadas.' },
      { q: '¿Se corre si lloro o me mojo?', a: 'No. Es a prueba de agua: aguanta lluvia, lágrimas y el día completo sin correrse.' },
      { q: '¿Sirve si tengo las pestañas cortas?', a: 'Sí. Las microfibras se pegan a cada pestaña y la alargan y engrosan, sin extensiones ni postizas.' },
      { q: '¿Cómo se saca?', a: 'Con agua tibia. No necesitas desmaquillante especial.' },
    ],
    botonAlt: '#0F0E0C',   /* dorado y negro: nada de azul */
    antesDespues: 'img/prod-mascara-3.webp?v=3',
    antesDespuesSub: 'La misma persona, el mismo día: pestañas naturales y con dos capas de Flamenco Mega Volume.',
    formulaRotulo: "La fórmula",
    formulaTitulo: "Fibras que construyen volumen real.",
    formulaSub: "Microfibras y cepillo separador: el combo que las máscaras comunes no tienen.",
    formula: [["fibra","Microfibras de volumen","Se pegan a cada pestaña y la alargan de verdad."],["cepillo","Cepillo separador","Peina pestaña por pestaña, sin grumos."],["agua","A prueba de agua","Aguanta el día entero sin correrse."],["ojo","Negro intenso","Pigmento profundo que engruesa la mirada."],["pluma","Ligera","Da volumen sin apelmazar ni pesar."],["llave","Sale con agua tibia","Sin desmaquillantes especiales."]],
    comparaTitulo: "¿Qué la hace diferente?",
    compara: ["Fibras de volumen real — las comunes solo pintan.","Cepillo separador profesional: cero grumos, cero pestañas pegadas.","A prueba de agua de verdad: aguanta lluvia, lágrimas y el día completo."],
    nombre: 'Máscara de Pestañas Flamenco',
    sub: 'Volumen real sin grumos, a prueba de agua',
    categoria: 'Belleza',
    /* 28-12: la etiqueta "Más vendido" pasó al organizador, que es el que más vende según el panel */
    foto: 'img/prod-mascara.webp?v=3',
    fotos: ['img/prod-mascara.webp?v=3','img/prod-mascara-2.webp?v=3','img/prod-mascara-3.webp?v=3','img/prod-mascara-4.webp?v=3','img/prod-mascara-5.webp?v=3','img/prod-mascara-6.webp?v=3'],
    acento: '#D8A52E',   /* dorado y negro, como la marca de la mascara */
    /* 25-09: video limpio de la ficha (cuerpo_mascara 12-21 s, sin letras ni sonido) */
    video: 'img/mascara-ficha.mp4?v=1',
    desc: 'La Máscara Flamenco Mega Volume trae fibras que se pegan a la pestaña y la alargan y engrosan, y el cepillo las separa una por una, así que da volumen real sin grumos ni pestañas pegadas. Es a prueba de agua, o sea que aguanta el día entero sin correrse. Todo eso sin extensiones ni postizas.',
    puntos: [
      'Fibras que alargan y engrosan la pestaña',
      'El cepillo las separa una por una: sin grumos',
      'A prueba de agua, aguanta el día entero',
      'Sin extensiones ni postizas',
    ],
    packs: [
      /* El montaje ya elige el id por cantidad: 1 -> 156533 ($2.500),
         2/4/6 -> 149702 (pack de 2, $3.500, mas barato que dos sueltas). */
      { cant: 1, precio: 18500, antes: 27000, texto: '1 unidad' },
      { cant: 2, precio: 23500, antes: 35000, texto: '2 unidades' },
      { cant: 4, precio: 34900, antes: 47000, texto: '4 unidades' },
      { cant: 6, precio: 44900, antes: 70500, texto: '6 unidades' },
    ],
    popular: 2,
  },
  {
    id: 'lentes', unidad: 'par', promo: 2,
    fotosResenas: ['img/resenas-lentes/rl1.webp?v=1','img/resenas-lentes/rl2.webp?v=1','img/resenas-lentes/rl3.webp?v=1','img/resenas-lentes/rl4.webp?v=1','img/resenas-lentes/rl5.webp?v=1'],
    antesDespues: 'img/prod-lentes-ba.webp?v=1',
    antesDespuesSub: 'La misma persona, el mismo libro: forzando la vista y leyendo tranquilo con los One Power.',
    /* preguntas DEL PRODUCTO; las de despacho van detras, iguales para todos */
    preguntas: [
      { q: '¿Necesito receta médica?', a: 'No. No necesitas receta ni examen: te los pones y ves.' },
      { q: 'Tengo astigmatismo, ¿me sirven?', a: 'Te lo decimos derecho: no. Son lentes de aumento para vista cansada, no corrigen astigmatismo ni reemplazan unos lentes con fórmula. Si tienes receta médica, lo correcto es mandarla a hacer.' },
      { q: '¿Con un solo par veo de cerca y de lejos?', a: 'Sí. La óptica flexible se ajusta sola a lo que estés mirando: lees el celular y también ves la tele o manejas con el mismo par.' },
      { q: '¿Qué aumento traen?', a: 'Van de 0,5 a 2,75 aumentos.' },
      { q: '¿Pesan o molestan?', a: 'No. El armazón es liviano, se usan todo el día sin molestia.' },
    ],
    formulaRotulo: "La óptica",
    formulaTitulo: "Un solo par para todo el día.",
    formulaSub: "Óptica flexible que se ajusta sola a lo que estés mirando.",
    formula: [["ojo","Óptica flexible","Se ajusta sola a lo que mires, de cerca o de lejos."],["libro","Para leer","El celular, el diario, la receta del remedio."],["auto","Para manejar","La tele y la calle, sin cambiar de anteojos."],["pluma","Armazón liviano","No pesa ni deja marca en la nariz."],["llave","Sin receta médica","Rango de 0,5 a 2,75 aumentos."],["casa","Uno en cada parte","Por eso el pack de 2 es el que más piden."]],
    comparaTitulo: "¿Qué los hace diferentes?",
    compara: ["Un solo par sirve de cerca y de lejos — no andas con dos anteojos.","Sin receta ni examen: te los pones y ves.","Armazón liviano: los usas todo el día sin molestia."],
    nombre: 'Lentes One Power',
    sub: 'Un solo par para ver de cerca y de lejos',
    categoria: 'Salud',
    foto: 'img/prod-lentes.webp?v=1',
    fotos: ['img/prod-lentes.webp?v=1','img/prod-lentes-2.webp?v=1','img/prod-lentes-3.webp?v=1','img/prod-lentes-4.webp?v=1','img/prod-lentes-5.webp?v=1'],
    /* turquesa medido de la caja OnePower (#01B3AC). Solo pinta ESTE producto:
       los colores base de la landing no se tocan. */
    acento: '#01B3AC',
    botonAlt: '#0B3B39',
    desc: 'Los Lentes One Power tienen óptica flexible que se ajusta sola a lo que estés mirando, así que con un solo par ves de cerca para leer o el celular, y de lejos para la tele o manejar. Se acabó el andar con dos anteojos encima. Rango de 0,5 a 2,75 aumentos, armazón liviano y sin receta médica.',
    puntos: [
      'Óptica flexible: se ajusta sola a lo que miras',
      'De cerca para leer y de lejos para manejar',
      'Rango de 0,5 a 2,75 aumentos',
      'Armazón liviano y sin receta médica',
    ],
    packs: [
      { cant: 1, precio: 18500, antes: 27000, texto: '1 par' },
      { cant: 2, precio: 24500, antes: 37000, texto: '2 pares' },
      { cant: 3, precio: 29500, antes: 48000, texto: '3 pares' },
    ],
    popular: 1,
  },
  {
    id: 'antena', unidad: 'una', promo: 2,
    /* preguntas DEL PRODUCTO; las de despacho van detras, iguales para todos */
    preguntas: [
      /* OJO copy (James, 14-09): NUNCA decir "sin mensualidad" ni "sin contrato":
         la gente entiende que reemplaza el cable y reclama. Se dice SEÑAL ABIERTA
         y se aclara de frente que no es cable ni streaming. */
      { q: '¿Se ven los canales de cable o de streaming?', a: 'No. Es una antena de señal abierta: se ven los canales abiertos de Chile en HD (TVN, Mega, Chilevisión, Canal 13, La Red y sus señales). No reemplaza el cable ni Netflix.' },
      { q: '¿Puedo llevar una sola?', a: 'Sí, una antena sale $18.500. El pack de 2 queda en $24.500: la segunda te sale por $6.000 más y dejas una en cada televisor.' },
      { q: '¿Es difícil de instalar?', a: 'No. Se conecta al televisor, buscas canales y listo. La base es magnética y se afirma sola.' },
      { q: '¿Dónde la pongo?', a: 'Donde entre mejor la señal, normalmente cerca de una ventana. Por eso el cable es de 3 metros.' },
    ],
    formulaRotulo: "Qué incluye",
    fotosResenas: ["img/resenas-antena/ra4.webp?v=4","img/resenas-antena/ra6.webp?v=4","img/resenas-antena/ra3.webp?v=4","img/resenas-antena/ra8.webp?v=4","img/resenas-antena/ra7.webp?v=4","img/resenas-antena/ra5.webp?v=4","img/resenas-antena/ra9.webp?v=4","img/resenas-antena/ra10.webp?v=4","img/resenas-antena/ra2.webp?v=4","img/resenas-antena/ra1.webp?v=4"],
    formulaTitulo: "Todo lo que trae la antena.",
    formulaSub: "Base magnética, cable de 3 metros y amplificador: lo que las antenas baratas no traen.",
    formula: [["ondas","Alta definición","Capta los canales chilenos en HD, sin borrosidad."],["torre","Señal estable","Frecuencia VHF 174-230 MHz y UHF 470-862 MHz."],["iman","Base magnética","Se afirma sola donde la pongas, no se cae."],["cable","Cable de 3 metros","Llega hasta la ventana sin alargadores."],["casa","Uso interior","Living, pieza, oficina o taller."],["llave","Se instala sola","La conectas al tele, buscas canales y listo."]],
    comparaTitulo: "¿Qué la hace diferente?",
    compara: ["Base magnética que se afirma sola — las comunes se caen con el cable.","Cable de 3 metros para llegar a la ventana, donde entra la señal.","Viene el pack de 2: una para cada televisor, sin pagar dos veces."],
    nombre: 'Antena TV Digital HD',
    sub: 'Los canales abiertos de Chile en HD, sin técnico',
    categoria: 'Hogar',
    /* el video real de instalacion (el mismo que Camila manda tras la compra):
       la ficha lo pinta abajo, sin sonido, en bucle y arrancando solo, igual
       que en los demas productos (James, 14-09: nada de boton de play). */
    video: 'video/instala_antena.mp4?v=2',   /* v=2: cortado a 1:15,9 (fuera el rotulo ajeno del final) */
    /* el antes y despues lo hizo James (14-09): la ficha lo pinta en «El cambio»,
       justo antes de las preguntas, igual que en el cargador */
    antesDespues: 'img/antena-ba.webp?v=1',
    antesDespuesSub: 'Misma tele, mismo partido: la diferencia es la antena.',
    foto: 'img/prod-antena.webp',
    fotos: ['img/prod-antena.webp', 'img/prod-antena-2.webp', 'img/prod-antena-3.webp', 'img/prod-antena-4.webp'],
    acento: '#123C8C',      /* azul, el del creativo de la antena */
    acento2Manual: '#C4122F',  /* y el rojo para los avisos: descuento, mas vendido */
    desc: 'Antena de señal abierta para televisión digital: capta los canales abiertos de Chile en alta definición. No es cable ni streaming. Viene en pack de dos: una para cada televisor. Se conecta al televisor y se busca canales, sin técnico ni instalación complicada.',
    puntos: [
      'Los canales abiertos de Chile en HD',
      'Señal abierta: no es cable ni streaming',
      'Vienen dos: una para cada tele',
      'Se conecta y buscas canales, listo',
    ],
    packs: [
      /* la antena SI se vende suelta: Dropi 32763 ($2.000), mismo proveedor.
         Los packs no dan descuento (145445 vale el doble, 86375 el triple),
         pero se montan igual para que vaya en menos bultos. */
      { cant: 1, precio: 18500, antes: 27000, texto: '1 antena' },
      { cant: 2, precio: 24500, antes: 39000, texto: '2 antenas' },
      { cant: 3, precio: 29500, antes: 48000, texto: '3 antenas' },
    ],
    popular: 1,   /* el mas vendido es el pack de 2 (James, 14-09); el formulario arranca ahi */
    nota: 'Viene en pack del proveedor. No hay unidad suelta.',
  },
  {
    id: 'cargador', unidad: 'uno', promo: 2,
    fotosResenas: ['img/resenas-cargador/rc1.webp?v=1','img/resenas-cargador/rc2.webp?v=1','img/resenas-cargador/rc3.webp?v=1','img/resenas-cargador/rc4.webp?v=1','img/resenas-cargador/rc5.webp?v=1','img/resenas-cargador/rc6.webp?v=1','img/resenas-cargador/rc7.webp?v=1','img/resenas-cargador/rc8.webp?v=1','img/resenas-cargador/rc9.webp?v=1'],
    antesDespues: 'img/prod-cargador-ba.webp?v=1',
    antesDespuesSub: 'La misma batería y el mismo auto: descargada y sin arrancar, y cargada y lista después del ciclo.',
    /* preguntas DEL PRODUCTO; las de despacho van detras, iguales para todos */
    preguntas: [
      { q: '¿De verdad repara la batería?', a: 'Sí. Manda pulsos que limpian las placas sulfatadas para que la batería vuelva a tomar carga, así te ahorras comprar una nueva.' },
      { q: '¿Para qué vehículos sirve?', a: 'Auto, moto, camioneta y lancha, de 4Ah a 100Ah.' },
      { q: '¿Hay que estar pendiente mientras carga?', a: 'No. Tiene pantalla digital y se apaga solo cuando termina, así que lo dejas conectado tranquilo.' },
      { q: '¿Es una batería portátil?', a: 'No. Funciona conectado a la corriente.' },
    ],
    formulaRotulo: "Cómo funciona",
    formulaTitulo: "No solo carga: repara.",
    formulaSub: "Manda pulsos que limpian las placas sulfatadas y devuelven la carga.",
    formula: [["rayo","Repara la batería","Pulsos que limpian las placas sulfatadas."],["auto","Auto, moto y lancha","De 4Ah a 100Ah, camioneta incluida."],["pantalla","Pantalla digital","Ves la carga en todo momento."],["llave","Se apaga solo","Lo dejas conectado tranquilo."],["casa","Enchufe de casa","No necesita taller ni mecánico."],["escudo","Te ahorra la batería nueva","En vez de comprar otra."]],
    comparaTitulo: "¿Qué lo hace diferente?",
    compara: ["Repara, no solo carga — recupera baterías que ya no tomaban carga.","Se apaga solo al terminar: no hay que estar mirándolo.","Sirve para auto, moto, camioneta y lancha con el mismo equipo."],
    nombre: 'Cargador Reparador 12V',
    sub: 'Revive y repara la batería del auto o la moto',
    categoria: 'Vehículos',
    foto: 'img/prod-cargador.webp?v=1',
    fotos: ['img/prod-cargador.webp?v=1','img/prod-cargador-2.webp?v=1','img/prod-cargador-3.webp?v=1'],
    /* El video va, como en la clorofila. OJO: el unico que hay hoy es el
       creativo de Meta y trae bandas negras y los titulos quemados dentro
       (hechos para el feed). Con un video limpio -solo el producto
       funcionando, sin letras- esta seccion se ve bastante mejor. */
    video: 'img/cargador-pinzas.mp4',
    acento: '#D20603',   /* rojo medido de sus propios creativos */
    desc: 'El Cargador Reparador de Baterías 12V no solo carga, también repara: manda pulsos que limpian las placas sulfatadas y hacen que la batería vuelva a tomar carga, así te ahorras comprar una batería nueva. Sirve para auto, moto, camioneta y lancha, de 4Ah a 100Ah, tiene pantalla digital y se apaga solo cuando termina, así que lo dejas conectado tranquilo.',
    puntos: [
      'No solo carga: repara placas sulfatadas',
      'Te ahorra comprar una batería nueva',
      'Auto, moto, camioneta y lancha · 4Ah a 100Ah',
      'Pantalla digital y se apaga solo al terminar',
    ],
    packs: [
      { cant: 1, precio: 28500, antes: 42000, texto: '1 unidad' },
      { cant: 2, precio: 38500, antes: 62000, texto: '2 unidades' },
      { cant: 3, precio: 49500, antes: 84000, texto: '3 unidades' },
    ],
    popular: 1,
    nota: 'Funciona conectado a la corriente. No es una batería portátil.',
  },
  {
    id: 'foco', unidad: 'uno', promo: 3,
    fotosResenas: ['img/resenas-foco/rf1.webp?v=1','img/resenas-foco/rf2.webp?v=1','img/resenas-foco/rf3.webp?v=1','img/resenas-foco/rf4.webp?v=1','img/resenas-foco/rf5.webp?v=1','img/resenas-foco/rf6.webp?v=1','img/resenas-foco/rf7.webp?v=1','img/resenas-foco/rf8.webp?v=1','img/resenas-foco/rf9.webp?v=1'],
    antesDespues: 'img/prod-foco-ba.webp?v=2',
    antesDespuesSub: 'El mismo camino, la misma noche: a oscuras y con el foco encendido por el sensor.',
    /* preguntas DEL PRODUCTO; las de despacho van detras, iguales para todos */
    preguntas: [
      { q: '¿Sube la cuenta de la luz?', a: 'No. Funciona con energía solar: se carga de día y alumbra de noche, sin cables y sin electricista.' },
      { q: '¿Es una cámara de verdad?', a: 'No. Es un foco con forma de cámara: no graba ni tiene video. Alumbra, y como parece una cámara también sirve para espantar a quien se acerque.' },
      { q: '¿Aguanta la lluvia?', a: 'Sí. Es resistente al agua, está hecho para usarse afuera.' },
      { q: '¿Se enciende solo?', a: 'Sí. Tiene sensor de movimiento que lo prende cuando alguien pasa, y además trae control remoto.' },
    ],
    formulaRotulo: "Qué incluye",
    formulaTitulo: "Alumbra y espanta.",
    formulaSub: "77 leds con forma de cámara de seguridad, sin cables ni electricista.",
    formula: [["sol","Energía solar","Se carga de día y alumbra de noche."],["ojo","Sensor de movimiento","Se enciende solo cuando alguien pasa."],["escudo","Parece una cámara","Espanta a quien se acerque."],["agua","Resistente al agua","Aguanta la lluvia afuera."],["llave","Control remoto","Incluido, para manejarlo desde adentro."],["casa","10 minutos","Se atornilla a la pared y listo."]],
    comparaTitulo: "¿Qué lo hace diferente?",
    compara: ["No sube la cuenta de la luz — funciona con sol, sin cables.","Parece una cámara de verdad: alumbra y además disuade.","Se instala en 10 minutos, sin electricista."],
    nombre: 'Foco Solar Tipo Cámara',
    sub: '77 leds, sensor de movimiento y control remoto',
    categoria: 'Hogar',
    foto: 'img/prod-foco.webp?v=2',
    fotos: ['img/prod-foco.webp?v=2', 'img/prod-foco-2.webp?v=2', 'img/prod-foco-3.webp?v=2'],
    /* el video limpio de la ficha: sale del creativo de campaña
       VIDEO_foco_seguridad_916, recortado a la banda del metraje. SIN el
       titulo de arriba, SIN la pildora de precio, SIN los subtitulos y SIN
       audio (no lleva pista de sonido). */
    video: 'img/foco-ficha.mp4?v=5',
    acento: '#E0734D',   /* salmon, medido de sus propios creativos */
    desc: 'Es un foco solar LED con forma de cámara de seguridad. Tiene 77 leds, sensor de movimiento que lo enciende solo cuando alguien pasa, control remoto incluido, y es resistente al agua para usar afuera. Funciona con energía solar: se carga de día y alumbra de noche, sin cables, sin electricista y sin subir la cuenta de la luz. Como parece una cámara de verdad, también sirve para espantar a quien se acerque. Ideal para patio, entrada, bodega, taller o parcela. Se instala en 10 minutos: se atornilla a la pared y listo.',
    puntos: [
      '77 leds y sensor de movimiento',
      'Energía solar: no sube la cuenta de la luz',
      'Parece una cámara de verdad: espanta',
      'Resistente al agua · control remoto incluido',
      'Se instala en 10 minutos, sin electricista',
    ],
    packs: [
      { cant: 1, precio: 22500, antes: 34000, texto: '1 unidad' },
      { cant: 2, precio: 24500, antes: 48000, texto: '2 unidades' },
      { cant: 3, precio: 29990, antes: 68000, texto: '3 unidades' },
    ],
    popular: 2,
  },
  {
    /* GUIRNALDA SOLAR · 22-09. Va detras del foco porque es el otro producto
       solar de la tienda. Todo lo que se afirma aca sale de la placa que hizo
       James: energia solar, IP65, LED de larga duracion y facil instalacion.
       🔴 NO se dice que "se enciende sola al anochecer" ni cuantas horas de luz
       da: eso no esta confirmado con el proveedor. Tampoco se nombra ninguna
       pinza ni gancho: el pack trae la guirnalda y el panel con su estaca. */
    id: 'guirnalda', unidad: 'una', promo: 2, promoAntesDelPack: true,   /* 09-10: la promo mostraba "antes $63.000" y el formulario $58.000 */
    fotosResenas: ['img/resenas-guirnalda/rg1.webp?v=1','img/resenas-guirnalda/rg2.webp?v=1','img/resenas-guirnalda/rg3.webp?v=1','img/resenas-guirnalda/rg4.webp?v=1','img/resenas-guirnalda/rg5.webp?v=1','img/resenas-guirnalda/rg6.webp?v=1','img/resenas-guirnalda/rg7.webp?v=1','img/resenas-guirnalda/rg8.webp?v=1','img/resenas-guirnalda/rg9.webp?v=1'],
    /* el video limpio de la ficha: sin subtítulos ni placa, y con la cinta
       de JAYE GROUP corriendo encima de la franja difuminada. ?v=2 para que
       nadie coma el de antes desde la caché. */
    video: 'img/gui-ficha-v4.mp4',
    heroDia: 'img/guirnalda-dia.webp?v=1',
    heroNoche: 'img/guirnalda-noche.webp?v=1',
    /* sin comparador deslizante: la pieza de James (gui-sec-antes.webp) ya trae
       el antes y el después con sus etiquetas, y la monta guirnalda.js como
       seccion entera. Poner los dos seria repetir el mismo argumento. */
    preguntas: [
      { q: '¿Sube la cuenta de la luz?', a: 'No. Funciona con energía solar: el panel se carga de día con el sol y la guirnalda alumbra de noche. No se enchufa a la corriente, así que no consume nada.' },
      { q: '¿Aguanta la lluvia?', a: 'Si. Es IP65, hecha para estar afuera todo el año. Las ampolletas y el cable resisten el agua y el viento.' },
      { q: '¿Cuanto mide y cuantas ampolletas trae?', a: 'Diez metros de cable con diez ampolletas tipo Edison de luz cálida. Alcanza para cruzar una terraza completa de lado a lado.' },
      { q: '¿Que viene en la caja?', a: 'La guirnalda de diez metros con sus diez ampolletas y el panel solar con su estaca. Nada mas: no necesita enchufe, ni electricista, ni herramientas.' },
    ],
    formulaRotulo: "Que incluye",
    formulaTitulo: "Diez metros de luz cálida.",
    formulaSub: "Se cuelga, el panel va donde le de el sol, y esa misma noche el patio se ve distinto.",
    formula: [["sol","Energía solar","El panel se carga de día con el sol."],["cable","Diez metros","Cruza una terraza completa de lado a lado."],["rayo","Diez ampolletas LED","Luz cálida tipo Edison, de larga duración."],["agua","Resistente al agua","IP65: aguanta la lluvia y el viento afuera."],["casa","Fácil instalación","Se cuelga en un minuto, sin herramientas."],["llave","Panel con estaca","La estaca se entierra donde le llegue el sol."]],
    comparaTitulo: "¿Que la hace diferente?",
    compara: ["No sube la cuenta de la luz — funciona con sol, sin enchufe ni cables por el suelo.","Diez metros de verdad: cubre la terraza entera, no un pedazo.","IP65, para dejarla puesta todo el año sin descolgarla."],
    nombre: 'Guirnalda Solar Decorativa',
    sub: 'Diez metros con diez ampolletas de luz cálida',
    categoria: 'Hogar',
    foto: 'img/prod-guirnalda.webp?v=1',
    fotos: ['img/prod-guirnalda.webp?v=1','img/prod-guirnalda-2.webp?v=1','img/prod-guirnalda-3.webp?v=1'],
    acento: '#f2a900',   /* ambar calido: el color de su propia luz. Ningun otro producto lo usa */
    /* 🔴 James mandó la captura del muro de texto: diez líneas seguidas sin
       respiro, que en un teléfono no las lee nadie. Se parte en tres frases
       cortas, una idea cada una. Los saltos van como \n escapado: si se
       escriben como salto de verdad, productos.js deja de parsear y se caen
       LAS TRECE FICHAS de la tienda. Casi pasa. */
    desc: 'Diez metros de cable con diez ampolletas tipo Edison de luz cálida, para dejar puestas afuera todo el año.\n\nFunciona con el sol: el panel va donde le llegue la luz y se carga solo. No se enchufa a la corriente, así que no te sube la cuenta.\n\nEs IP65, hecha para aguantar la lluvia y el viento. Se cuelga en un minuto, sin electricista y sin cables cruzando el patio.',
    puntos: [
      'Diez metros con diez ampolletas de luz cálida',
      'Energía solar: no sube la cuenta de la luz',
      'IP65, resistente al agua para dejarla afuera',
      'LED de larga duración, luz cálida tipo Edison',
      'Se cuelga en un minuto, sin electricista',
    ],
    packs: [
      /* 09-10 James: 500 bajo el más barato (Latam Prime $21.990 · Flash Store 2x1 $31.990). Antes 24.990 / 34.990 / 44.990 */
      { cant: 1, precio: 21500, antes: 37000, texto: '1 guirnalda' },
      { cant: 2, precio: 31500, antes: 58000, texto: '2 guirnaldas' },
      { cant: 3, precio: 39500, antes: 78000, texto: '3 guirnaldas' },
    ],
    popular: 2,
  },
  {
    /* PROYECTOR NAVIDEÑO LED · Dropi 187712 (Chamos/Carlos) · 05-11-2026.
       Precios aprobados por James 05-11: 1 u. 19.500 · 2 u. 27.990 · 3 u. 34.990 (bajo los mas baratos de la
       Biblioteca de Meta: 19.990 la unidad y 29.990 el par). Tachado = regla del 30 % del organizador.
       Lo que se afirma sale de la ficha de una tienda que vende ESTE mismo producto de Dropi (Nochebuena):
       soporte en U con tornillo, lamina de diseños cambiable, se enciende al enchufarlo con su cable
       integrado, caja de 14 x 10 x 8 cm (230 g). 🔴 NO se dice USB ni 220 V ni que sea resistente al agua:
       no esta confirmado. Diseño (proyector.css/.js): skill ui-ux-pro-max, aprobado por James 05-11. */
    id: 'proyector', unidad: 'uno', promo: 2, promoAntesDelPack: true,
    /* Reseñas REALES de compradores de este mismo proyector (cilindro negro, soporte en U, figuras navideñas)
       en AliExpress, publicacion 3256806097732513, leidas el 05-11-2026: 794 opiniones, 736 de 4 y 5 estrellas
       (668 de 5 y 68 de 4). Texto tal cual (traduccion de la propia tienda), solo compradores de habla hispana.
       Fuera: las que hablan de la alimentacion (USB/pilas), del exterior o de quejas. NINGUNA escrita por nosotros. */
    resenasResumen: { total: 736, nota: 4.9, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 668, 4: 68 } },
    resenasReales: [
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-proyector/rp1.webp?v=1', texto: "Está increíble, ojalá hubiera pedido otro. Súper recomiendo y llego antes de tiempo" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-proyector/rp2.webp?v=1', texto: "todo bien es el segundo que compro, recomiendo ampliamente" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-proyector/rp3.webp?v=1', texto: "muy lindo, y la proyección es hermosa, colores hermosos" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-proyector/rp4.webp?v=1', texto: "está muy bien, pequeño y manejable, dibujos muy majos" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-proyector/rp5.webp?v=1', texto: "llegó antes de tiempo ,me gusto mucho el artículo" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Luce genial, si está algo lejano no se distorsionan las imágenes y se ven grandes, el precio en oferta fue súper bajo 10/10" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Muy buen equipo proyector de imágenes navideñas, funciona muy bien aunque es pequeño, recomiendo comprarlo" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "exta hermoso me encantó justo como lo indica la foto lo recomiendo comprare mas" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Genial para decorar paredes o techos" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "muy bueno ... con una distancia de 10 metros , increíble luminosidad" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "exelente calidad, llegó en perfectas condiciones y funciona muy bien ampliamente recomendado" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Nos encantó 100% recomendado" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "rápida entrega y muy bonito sobre techo o paredes. gracias." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "es muy bonito, funciona muy bien. mi nieto está encantado" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Super chulo, los dibujos y las formas se ven genial, es pequeño y discreto." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "me gustó el toque que le dio al pasillo en mi deco navideña" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "está súper lindo, tal cual la descripción" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Quedas muy bonita en la habitación, se proyecta en varias posiciones, gracias al soporte que incluye. Muy buen producto." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "funciona bien 👍 gracias recomendado 👍🇨🇱😎" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Es muy bonito, solo que habría pedido uno más grande 😍" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "muy buen producto buena calidad" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "todo perfecto buen producto funciona perfectamente muy bonito gracias" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Es muy linda la proyección, estoy satisfecha con mi compra" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Todo perfecto y muy rápido." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Excelente, volveré a comprar." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "muy buen producto me gustó mucho" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Hermoso, funciona perfectamente" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "perfecto para la temporada" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "esta linda y me llegó rapidísimo" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Es súper bonito me encanta" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Muy bueno y funciona de manera excelente. Entrega puntual." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "excelente articulo y rápido" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Perfecto como lo explica" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "muy cumplida la entrega" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Ok. producto según descripción" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Producto encantador, vale la pena por el poco dinero." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "funciona bien, igual que la descripción" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "esta muy bien, veremos que dura" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "equilibrio calidad /precio" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "todo muy bien, como se describe." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 4, texto: "llegó en buen estado, dentro del plazo establecido para la entrega, es como se describe" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 4, texto: "Muy buena relación calidad-precio." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "muy bien calidad precio" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Bonito juguete para la diversión de los niños." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "esta muy lindo!!! las fotos no salen tan nítidas por que las imágenes están en movimiento. gracias vendedor! !" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "llegó en perfectas condiciones y en muy buen tiempo. recomiendo totalmente al vendedor y el producto. gracias." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "excelente me gustó mucho, algo sencillo el material pero cumple con su función, llegó antes de lo estimado" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Buen producto, proyecta bonitas imágenes . Servicio de envío y entrega muy rápido Muchas Gracias ." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "todo perfecto y envío rápido" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Buen producto y muy rápido en el envío" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Envío rápido. Buena calidad de imagen, aunque solo lo hemos probado en interior." },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "excelente proyección pequeña, pero buena" },
      { nombre: 'Cliente', comuna: '', fecha: '', estrellas: 5, texto: "Llegó en excelentes condiciones, gracias al vendedor." },
    ],
    /* video REAL del proyector funcionando. 06-11 James: "el video malísimo, no muestra nada… busca otro".
       Ahora: TikTok @curiosidades.jass (7693268494707674389), 10 s vertical, la mano con el MISMO proyector
       negro y la pieza llena de figuras. Sin audio, sin texto ni marca de agua. */
    video: 'img/proyector-ficha-v2.mp4?v=1',
    antesDespues: 'img/prod-proyector-ba.webp?v=1',
    antesDespuesSub: 'La misma casa, la misma noche: a oscuras, y con el proyector encendido en el pasto. Imagen ilustrativa.',
    preguntas: [
      { q: '¿Cómo se usa?', a: 'Lo enchufas y se enciende solo, con su cable integrado. Lo apuntas a la pared, al techo o a la fachada, y con la base en U y su tornillo le das la inclinación que quieras.' },
      { q: '¿Qué figuras proyecta?', a: 'Figuras navideñas de colores que se mueven: copos de nieve, Papá Noel, árboles, renos, estrellas y campanas. La lámina de diseños se puede cambiar para variar la decoración.' },
      { q: '¿Dónde lo puedo poner?', a: 'En el living, el comedor, el pasillo, la pieza de los niños o apuntando a la entrada. Mientras más oscuro el lugar, más brillan las figuras.' },
      { q: '¿Sirve para afuera?', a: 'Puedes apuntarlo a la fachada desde un lugar protegido, como el alero o una ventana. Si lo dejas afuera, que quede donde no le caiga la lluvia.' },
      { q: '¿Qué tamaño tiene?', a: 'Es chico y liviano: la caja mide 14 x 10 x 8 cm y pesa 230 gramos. Cabe en la palma de la mano.' },
    ],
    formulaRotulo: 'Qué incluye',
    formulaTitulo: 'Tu casa de Navidad en un minuto.',
    formulaSub: 'Sin escaleras, sin enredar guirnaldas y sin pasar la tarde colgando luces.',
    formula: [
      ['casa', 'Sin escaleras', 'Llena la pared o la fachada desde el piso, sin subirte a nada.'],
      ['rayo', 'Se enchufa y listo', 'Se enciende al enchufarlo, con su cable integrado.'],
      ['ojo', 'Figuras en movimiento', 'Copos, Papá Noel, árboles y renos que giran de colores.'],
      ['llave', 'Base en U con tornillo', 'Le das la inclinación exacta hacia donde quieras proyectar.'],
      ['pluma', 'Lámina cambiable', 'Cambias los diseños para variar la decoración.'],
      ['escudo', 'Chico y liviano', '230 gramos: lo cambias de lugar cuando quieras.'],
    ],
    comparaTitulo: '¿Qué lo hace diferente?',
    compara: [
      'Cero escaleras: decoras la fachada entera desde el suelo.',
      'Nada de guirnaldas enredadas ni ampolletas quemadas que revisar una por una.',
      'Lo enchufas, lo apuntas y en un minuto la casa ya está de Navidad.',
    ],
    nombre: 'Proyector Navideño LED',
    sub: 'Llena tu pared de figuras navideñas que se mueven',
    categoria: 'Hogar',
    foto: 'img/prod-proyector.webp?v=1',
    fotos: ['img/prod-proyector.webp?v=1', 'img/prod-proyector-2.webp?v=1', 'img/prod-proyector-3.webp?v=1'],
    acento: '#DC2626',   /* rojo navidad de la paleta de la skill (Gift & Wishlist), aprobado por James 05-11 */
    desc: 'Un proyector LED chico que llena tu pared, el techo o la fachada de figuras navideñas de colores que se mueven: copos de nieve, Papá Noel, árboles, renos y estrellas.\n\nLo enchufas y se enciende solo. Con su base en U le das la inclinación que quieras, y la lámina de diseños se puede cambiar.\n\nSin escaleras, sin guirnaldas enredadas y sin pasar la tarde colgando luces: en un minuto la casa ya está de Navidad.',
    puntos: [
      'Figuras navideñas de colores que se mueven',
      'Sin escaleras: decora la fachada desde el suelo',
      'Se enchufa y se enciende, con cable integrado',
      'Base en U con tornillo para darle la inclinación',
      'Lámina de diseños cambiable',
    ],
    packs: [
      /* 05-11 James: 19.500 / 27.990 / 34.990. Tachado = +30 % (regla del organizador), redondeado a la centena */
      { cant: 1, precio: 19500, antes: 25400, texto: '1 proyector' },
      { cant: 2, precio: 27990, antes: 36400, texto: '2 proyectores' },
      { cant: 3, precio: 34990, antes: 45500, texto: '3 proyectores' },
    ],
    popular: 1,
  },
  {
    /* PELADOR MULTIUSO 3 EN 1 (pack x2) · Dropi 200489 (Meibo.cl) · 11-12-2026.
       Escalera aprobada por James 11-12 ("dale"): 1 pack 19.990 · 2 packs 27.990 · 3 packs 34.990, bajo ANVI 20.990 (el más
       barato de la Biblioteca de Meta, mismo pack de 2) y SmartShip/Trendo/Mcsell/Gonice/Valkyria 22.990. Tachado = +30 %
       (regla del organizador), redondeado a la centena. Cada pack trae 2 peladores: uno con peine para tiritas (mango claro)
       y uno de hoja lisa (mango oscuro), los dos con abrebotellas. Largo ~20 cm (video del proveedor con huincha).
       🔴 NO se dice peso, ni "apto lavavajillas", ni marca del acero: no está confirmado.
       Textos con la voz de los clientes de Chile (_kn_scratch/voz_cliente_chile.md): pago al recibir en efectivo,
       días hábiles, la cuenta de cada pack hecha, medida en cm. Diseño (pelador.css/.js): skill ui-ux-pro-max corrida #241,
       aprobada por James 11-12 ("ok"). */
    id: 'pelador', unidad: 'pack', promo: 2, promoAntesDelPack: true,
    /* 12-12 · James: "las reseñas siempre van con su nombre". Las de AliExpress del mismo pelador (327, media 4,87) NO traen
       nombre (Anónimo o J***O) y salieron. Ahora: reseñas REALES de Falabella Chile, Perú y Colombia de peladores de cocina,
       con el nombre que publica la tienda, texto tal cual. Sin fotos: las de esas reseñas muestran otros peladores.
       El resumen sale de las reseñas que se muestran (sin resenasResumen). NINGUNA escrita por nosotros. */
    resenasRotulo: 'Lo que dicen quienes ya pelan con pelador',
    resenasFuente: 'Opiniones reales, tal como las escribieron: personas con este mismo pelador en TikTok (algunas en colaboración con TikTok Shop; la de Arianna, traducida del inglés) y compradores de peladores de cocina en Falabella.',
    resenasMas: 'Más opiniones de quienes ya lo usan',
    resenasReales: [
      /* 12-12 · James: "mínimo 5 imágenes de reseñas". Las 5 con foto: personas REALES con ESTE MISMO pelador en TikTok (nombre de
         la cuenta + @), texto = lo que escribieron en su video (sin los #), foto = cuadro de SU video, sin letras encima.
         Videos en Downloads/Pelador imagenes IA/videos_tiktok. Los videos hechos con IA quedaron fuera. */
      { nombre: 'Yessenia', comuna: 'TikTok @yesseniaduarte86', fecha: '14 may 2026', estrellas: 5, foto: 'img/resenas-pelador/rtk1.webp?v=1', texto: "Pelador multifuncional perfecto para cortar y preparar verduras más rápido y fácil en casa 🥒✨" },
      { nombre: 'Consuelo', comuna: 'TikTok @consuelomaldonado._', fecha: '7 feb 2026', estrellas: 5, foto: 'img/resenas-pelador/rtk2.webp?v=1', texto: "Pelador de frutas y verduras 2 en 1 con mango de madera" },
      { nombre: 'Familia Martínez', comuna: 'TikTok @lafamiliamartinezc', fecha: '27 jul 2026', estrellas: 5, foto: 'img/resenas-pelador/rtk3.webp?v=1', texto: "Pelador de verduras, multifuncional de acero inoxidable y mango de madera🫶" },
      { nombre: 'Arianna', comuna: 'TikTok @arianna9256', fecha: '31 mar 2026', estrellas: 5, foto: 'img/resenas-pelador/rtk4.webp?v=1', texto: "¡Todo hogar necesita este pelador multifuncional! Pela y abre botellas de una vez: rápido, sin esfuerzo y seguro (no más manos raspadas). Además trae abrebotellas incorporado. ¡Lo mejor de la cocina!" },
      { nombre: 'Almiz', comuna: 'TikTok @almizflores', fecha: '4 ago 2026', estrellas: 5, foto: 'img/resenas-pelador/rtk5.webp?v=1', texto: "Pelador con mango de madera pack de 2 piezas 🥔🥕" },
      /* 12-12 · James: reseñas SIEMPRE con su nombre. Reales de Falabella CL/CO/PE (Bazaarvoice) de peladores de cocina, con el nombre que puso cada comprador; textos tal cual. Las de AliExpress (sin nombre) salieron. Script: _kn_scratch/pelador_fal/ */
      { nombre: 'Abigail', comuna: '', fecha: '', estrellas: 5, texto: "Cumple bien su función, buena relación calidad precio y sí lo recomendaría." },
      { nombre: 'Maribel', comuna: '', fecha: '', estrellas: 5, texto: "Útil, práctico y fácil de usar para quienes no somos amigas de la cocina." },
      { nombre: 'Gabriela Valderrama', comuna: '', fecha: '', estrellas: 5, texto: "Es un pelador muy bueno, suave y de buen agarre" },
      { nombre: 'Veronica', comuna: '', fecha: '', estrellas: 5, texto: "Cumplió mis expectativas muy bueno y cómodo para tomarlo y pelar súper." },
      { nombre: 'Luz', comuna: '', fecha: '', estrellas: 5, texto: "Excelente. Bien afilado." },
      { nombre: 'Gabriela', comuna: '', fecha: '', estrellas: 5, texto: "me encanta ! muy afilado , facil de usar" },
      { nombre: 'Joel', comuna: '', fecha: '', estrellas: 5, texto: "El mejor pela papas que he usados" },
      { nombre: 'Rosa', comuna: '', fecha: '', estrellas: 5, texto: "Me encantó el diseño del mango y el filo cumple al 100%" },
      { nombre: 'Javiera', comuna: '', fecha: '', estrellas: 5, texto: "muy buen producto" },
      { nombre: 'Carmen', comuna: '', fecha: '', estrellas: 5, texto: "Bueno y bonito pelador" },
      { nombre: 'Axel', comuna: '', fecha: '', estrellas: 5, texto: "Mango cómodo y producto muy versátil no solo pela papas también tomates y frutas" },
      { nombre: 'Roberto', comuna: '', fecha: '', estrellas: 5, texto: "Excelente calidad, muy recomendado para hacer garnish para cocteles con las cascaras de los citricos" },
      { nombre: 'Karina S.', comuna: '', fecha: '', estrellas: 5, texto: "Me encantó, es el mejor pelador que he usado en mi vida." },
      { nombre: 'Ivonne', comuna: '', fecha: '', estrellas: 5, texto: "Fácil de usar y corta en juliana súper bien" },
      { nombre: 'Tamara', comuna: '', fecha: '', estrellas: 5, texto: "Me encantó, súper bueno y saca solo la cascara del tomate y de todas las verduras." },
      { nombre: 'Maria', comuna: '', fecha: '', estrellas: 5, texto: "Excelente filo, tamaño. Muy fácil de usar" },
      { nombre: 'Ana Ester', comuna: '', fecha: '', estrellas: 5, texto: "Este pelador es lo máximo. Me simplificó bastante en tiempo y. la calidad del artículo es excelente." },
      { nombre: 'Diego', comuna: '', fecha: '', estrellas: 5, texto: "El mejor aliado en la cocina. Ideal para pelar frutas, papas y otros vegetales. Es liviano, seguro y no se pierde nada de productos. Me encantó porque es igual a la foto y descripción." },
      { nombre: 'Jose', comuna: '', fecha: '', estrellas: 5, texto: "Exelente producto, facil de usar y de un filo increible" },
      { nombre: 'Ana Maria', comuna: '', fecha: '', estrellas: 5, texto: "Excelente calidad, rápida para pelar. Feliz feliz!!!!" },
      { nombre: 'Rodrigo', comuna: '', fecha: '', estrellas: 5, texto: "Muy buen producto. Buena calidad. Corta muy bien" },
      { nombre: 'Maria', comuna: '', fecha: '', estrellas: 5, texto: "Es Maravilloso, lo he comprado 3 veces, los otros peladores son malos, para mi, este es el mejor!!!!" },
      { nombre: 'Elizabeth', comuna: '', fecha: '', estrellas: 5, texto: "Cumplió el objetivo Pele papas Si lo recomendaria" },
      { nombre: 'Ximena', comuna: '', fecha: '', estrellas: 5, texto: "Excelente compra, muy firme y liviano, saca solo la cáscara y muy rápido." },
      { nombre: 'Carlos Fernández A.', comuna: '', fecha: '', estrellas: 4, texto: "Herramienta que te facilita las labores de cocinar" },
      { nombre: 'Sandra', comuna: '', fecha: '', estrellas: 5, texto: "SI, cumpli mis expectativas. Lo uso diariamente en mi cocina para pelar papas, zanahoria, zapallo italiano, pepinos y fruta en general.... LO RECOMIENDO TOTALMENTE.....le regale uno a mi Madre y hermana" },
      { nombre: 'Evelyn', comuna: '', fecha: '', estrellas: 5, texto: "Excelente pelador, excelente precio y de excelente calidad" },
      { nombre: 'Camila', comuna: '', fecha: '', estrellas: 5, texto: "Funciona bien, buen tamaño y filo" },
      { nombre: 'Claudia', comuna: '', fecha: '', estrellas: 5, texto: "Es exelente para pelar las papas y verduras" },
      { nombre: 'Anabella', comuna: '', fecha: '', estrellas: 5, texto: "Me encantó!! Es muy fácil de usar y el filo es súper bueno. Buena compra" },
      { nombre: 'Eddy', comuna: '', fecha: '', estrellas: 5, texto: "Tiene buen filo perfecto para la zanahoria 🥕" },
      { nombre: 'Luz', comuna: '', fecha: '', estrellas: 5, texto: "Excelente para pelar verduras 😀" },
      { nombre: 'Alejandro', comuna: '', fecha: '', estrellas: 5, texto: "Igual a como se muestra en la foto, ya lo probé con zanahorias y pela casi perfecto" },
      { nombre: 'Ana M.', comuna: '', fecha: '', estrellas: 5, texto: "Muy útil en la cocina" },
      { nombre: 'Javier', comuna: '', fecha: '', estrellas: 5, texto: "Versátil, cómodo y sobre todo puede pelar finamente, y también grueso dependiendo de la fuerza que pongas." },
      { nombre: 'Gonzalo', comuna: '', fecha: '', estrellas: 5, texto: "Producto de buena calidad y con buen filo para cortar todo tipo de verduras, fácil uso y cómodo en la mano" },
    ],
    /* video REAL: TikTok @yesseniaduarte86 (7639815592781860110), una clienta pelando una manzana con el MISMO pelador
       de mango oscuro. Recortado del segundo 3 al 17 (sin el texto del inicio), sin audio, sin marca de agua. */
    video: 'img/pelador-ficha.mp4?v=1',
    antesDespues: 'img/pel-ba.webp?v=1',
    antesDespuesSub: 'La misma papa: a cuchillo se va media papa en la cáscara; con el pelador sale una cáscara finita. Imagen ilustrativa.',
    medida: {
      titulo: '¿De qué tamaño es?',
      filas: [['20 cm', 'de largo, más o menos'], ['2', 'peladores en cada pack'], ['3 en 1', 'pela, hace tiritas y destapa']],
      texto: 'Es del largo de un cuchillo de cocina chico y se agarra con toda la mano. El mango es de madera y la hoja de acero inoxidable.',
      boton: 'Lo quiero, pago al recibir',
    },
    preguntas: [
      { q: '¿Qué trae cada pack?', a: 'Cada pack trae 2 peladores: uno con peine para sacar tiritas (mango de madera clara) y uno de hoja lisa para pelar (mango de madera oscura). Los dos tienen abrebotellas.' },
      { q: '¿Cuánto mide?', a: 'Mide unos 20 cm de largo, como un cuchillo de cocina chico. Se agarra con toda la mano.' },
      { q: '¿Para qué verduras sirve?', a: 'Papas, zanahorias, pepinos, zapallo italiano, repollo, manzanas y peras. Con el de peine haces tiritas para la ensalada; con el liso pelas con la cáscara finita.' },
      { q: '¿Corta mucho? ¿Hay que tener cuidado?', a: 'La hoja viene afilada, así que se usa como cualquier pelador: tirando hacia afuera y guardándolo lejos de los niños.' },
    ],
    formulaRotulo: 'Qué trae cada pack',
    formulaTitulo: 'Dos peladores, tres trabajos.',
    formulaSub: 'Uno para pelar, otro para las tiritas, y los dos destapan la bebida.',
    formula: [
      ['pluma', 'Pelador de hoja lisa', 'Saca la cáscara finita: no se te va media papa en la basura.'],
      ['llave', 'Pelador con peine', 'Pasas por el pepino o la zanahoria y salen tiritas parejas para la ensalada.'],
      ['escudo', 'Abrebotellas', 'Los dos traen el destapador en la hoja.'],
      ['casa', 'Mango de madera', 'Se agarra firme, con toda la mano.'],
    ],
    comparaTitulo: '¿Por qué no seguir con el cuchillo?',
    compara: [
      'Con el cuchillo la cáscara sale gruesa y se bota parte de la papa; con el pelador sale finita.',
      'Las tiritas para la ensalada salen parejas en segundos, sin estar picando.',
      'Vienen 2 en cada pack: uno para pelar y otro para las tiritas, y los dos destapan.',
    ],
    nombre: 'Pelador Multiuso 3 en 1',
    sub: 'Pela, saca tiritas y destapa. Pack de 2 peladores',
    categoria: 'Hogar',
    foto: 'img/prod-pelador.webp?v=1',
    fotos: ['img/prod-pelador.webp?v=1', 'img/pel-mano.webp?v=1', 'img/pel-detalle.webp?v=1', 'img/prod-pelador-2.webp?v=1', 'img/prod-pelador-3.webp?v=1'],
    fotosResenas: ['img/resenas-pelador/rtk1.webp?v=1', 'img/resenas-pelador/rtk2.webp?v=1', 'img/resenas-pelador/rtk3.webp?v=1', 'img/resenas-pelador/rtk4.webp?v=1', 'img/resenas-pelador/rtk5.webp?v=1'],
    acento: '#1E3A5F',   /* azul de la paleta de la skill (corrida #241, Inclusive Design), aprobado por James 11-12 */
    desc: 'Un pack de 2 peladores con mango de madera y hoja de acero inoxidable: uno de hoja lisa para pelar papas, zanahorias y manzanas con la cáscara finita, y uno con peine para sacar tiritas de pepino, zanahoria o repollo para la ensalada.\n\nLos dos traen abrebotellas en la hoja. Miden unos 20 cm y se agarran con toda la mano.\n\nPagas en efectivo cuando te llega, y el envío es gratis.',
    puntos: [
      'Pack de 2: uno liso para pelar y uno con peine para tiritas',
      'Cáscara finita: no se bota media papa',
      'Tiritas parejas para la ensalada',
      'Abrebotellas en la hoja',
      'Mango de madera, unos 20 cm de largo',
    ],
    packs: [
      /* 11-12 James: 19.990 / 27.990 / 34.990. Tachado = +30 % (regla del organizador), redondeado a la centena */
      { cant: 1, precio: 19990, antes: 26000, texto: '1 pack · 2 peladores' },
      { cant: 2, precio: 27990, antes: 36400, texto: '2 packs · 4 peladores' },
      { cant: 3, precio: 34990, antes: 45500, texto: '3 packs · 6 peladores' },
    ],
    popular: 1,
  },
  {
    /* CUCHILLO DE CHEF FINO · Dropi 111820 · 17-12-2026.
       Escalera aprobada por James 16-12 ("dale"): 1 u. 19.990 · 2 u. 26.990 · 3 u. 31.990, bajo Menzaro "Acerix" 22.990 la
       unidad y Marketpro "Katana Chef" 2 por 27.990 (los más baratos de la Biblioteca de Meta, 16-12). Tachado = +30 %
       (regla del organizador), redondeado a la centena. Ángulo A aprobado el 16-12: cocina y asado.
       Qué es (fotos de Dropi y videos reales): hoja fina de acero con grabado que se atornilla dentro de un tubo de acero;
       el tubo es el mango y también la funda. Cerrado parece un lápiz.
       🔴 NO se dice largo en cm, ni "Damasco", ni "alto carbono", ni "inoxidable": Dropi no lo confirma (su texto dice
       "típicamente"). Medidas: pendiente de pedirlas al proveedor. NADA de "en tu bolsillo" (porte de arma blanca).
       Diseño (cuchillo.css/.js): skill ui-ux-pro-max corrida 249, atada en el candado de paleta con la frase de James 16-12
       ("lo que te propone el script, letra y todo"). */
    id: 'cuchillo', unidad: 'uno', promo: 2, promoAntesDelPack: true,
    /* Reseñas: las 3 con foto son personas REALES con ESTE MISMO cuchillo en TikTok (nombre de la cuenta + @), texto = lo
       que escribieron en su video (sin los #; la de Eva Luxe solo tenía #), foto = cuadro de SU video sin letras encima.
       Solo se encontraron 3 videos de clientes con este mismo cuchillo. Videos en Downloads/Cuchillo imagenes IA/videos_tiktok.
       El resto: reseñas REALES de Falabella Chile (Bazaarvoice) de cuchillos de cocina de una pieza, con el nombre que puso
       cada comprador y el texto tal cual; se sacaron las que hablan de juegos, de mangos de plástico o madera, de medidas,
       de quejas o de otra cosa que no calza con este cuchillo. Script: _kn_scratch/cuchillo_fal/. NINGUNA escrita por nosotros. */
    resenasRotulo: 'Lo que dicen quienes ya cortan con un buen cuchillo',
    resenasFuente: 'Opiniones reales, tal como las escribieron: personas con este mismo cuchillo en TikTok (algunas en colaboración con TikTok Shop) y compradores de cuchillos de cocina en Falabella Chile.',
    resenasMas: 'Más opiniones de quienes ya lo usan',
    resenasReales: [
      { nombre: 'Maria Del Carmen', comuna: 'TikTok @mari_carmenh5', fecha: '22 oct 2025', estrellas: 5, foto: 'img/resenas-cuchillo/rtk1.webp?v=1', texto: "Cuchillo de chef profesional ideal para cortar tus alimentos con estuché de acero inoxidable es delgado con buen filó. 🍴" },
      { nombre: 'Eva Luxe', comuna: 'TikTok @evaluxeshop', fecha: '11 ago 2026', estrellas: 5, foto: 'img/resenas-cuchillo/rtk2.webp?v=1', texto: "Cuchillo de acero · Herramientas de camping · Cocina y asados · Utensilios de cocina" },
      { nombre: 'Klauss', comuna: 'TikTok @klauss_wuii', fecha: '1 dic 2025', estrellas: 5, foto: 'img/resenas-cuchillo/rtk3.webp?v=1', texto: "Práctico cuchillo en forma de katana ideal para tu cocina" },
      { nombre: "Marco Antonio", comuna: '', fecha: '', estrellas: 5, texto: "Un maravilloso cuchillo, en especial para cocinar al aire libre, asados, etc ." },
      { nombre: "Jorge S", comuna: '', fecha: '', estrellas: 5, texto: "Excelente , lo que debe haber una casa o quincho 100% recomendado" },
      { nombre: "nicolas", comuna: '', fecha: '', estrellas: 4, texto: "muy buen cuchillo para hacer asado" },
      { nombre: "Gisela", comuna: '', fecha: '', estrellas: 5, texto: "Muy buen cuchillo, excelente para regalo del día de padre" },
      { nombre: "Cristian", comuna: '', fecha: '', estrellas: 5, texto: "Excelente calidad 👍🏻 Muy bien filo Excelente para regalo" },
      { nombre: "Nicole", comuna: '', fecha: '', estrellas: 5, texto: "Es igual a la imagen, lo compré de forma de regalo de cumpleaños para mi hermano y le encantó, excelente cuchillo" },
      { nombre: "Mary", comuna: '', fecha: '', estrellas: 5, texto: "A mi papá le encantó el cuchillo, muy lindo diseño y buena calidad" },
      { nombre: "Lorena", comuna: '', fecha: '', estrellas: 5, texto: "Espectacular, corta las costillitas de una, y para el pollo fenomenal" },
      { nombre: "Macarena", comuna: '', fecha: '', estrellas: 5, texto: "Excelente, tiene buen filo corta super las carnes." },
      { nombre: "Lucas", comuna: '', fecha: '', estrellas: 5, texto: "Un cuchillo muy versátil. Tamaño perfecto para cortar carnes y pollos. También para picar verduras muy rápidamente. Elegante muy elegante. Excelente 👌" },
      { nombre: "Julio", comuna: '', fecha: '', estrellas: 5, texto: "Por fin tengo un cuchillo bueno en mi conciba!!! Se pasó el filo, el corte es preciso y suave ..100% recomendable" },
      { nombre: "Tomás", comuna: '', fecha: '', estrellas: 5, texto: "Excelente producto! Permite hacer cortes muy finos y sin mayor esfuerzo!. Lo recomiendo." },
      { nombre: "Rodrigo", comuna: '', fecha: '', estrellas: 5, texto: "Se ve firme y tiene muy buen filo, ademas se nota al tomarlo que es de buena calidad.!!" },
      { nombre: "Sandra", comuna: '', fecha: '', estrellas: 5, texto: "El cuchillo es de muy buena calidad, nunca pierde el filo y el tamaño me acomoda para mi mano" },
      { nombre: "Victor", comuna: '', fecha: '', estrellas: 5, texto: "Buen filo y perfecto lo que buscaba" },
      { nombre: "Camila", comuna: '', fecha: '', estrellas: 5, texto: "Excelente producto, muy buena calidad y el filo es lo mejor" },
      { nombre: "Paul", comuna: '', fecha: '', estrellas: 5, texto: "Excelente calidad, suaves al cortar" },
      { nombre: "Francisco", comuna: '', fecha: '', estrellas: 5, texto: "Muy buena relación precio / calidad. Llevan varios meses de uso y conservan su filo" },
      { nombre: "Karen", comuna: '', fecha: '', estrellas: 5, texto: "Producto de buena calidad mantiene el filo aun y es idéntico a la descripción. Recomiendo 100 %" },
      { nombre: "juan carlos", comuna: '', fecha: '', estrellas: 4, texto: "Conforme con la adquisición, buen filo, balance y presentación." },
      { nombre: "Alejandra", comuna: '', fecha: '', estrellas: 5, texto: "Buen corte, excelente filo" },
      { nombre: "Nelson", comuna: '', fecha: '', estrellas: 5, texto: "buena calidad y liviano" },
      { nombre: "Nelly", comuna: '', fecha: '', estrellas: 5, texto: "Muy buena calidad, muy buen filo." },
      { nombre: "Yahi", comuna: '', fecha: '', estrellas: 5, texto: "Tiene muy buen filo" },
      { nombre: "Macarena", comuna: '', fecha: '', estrellas: 5, texto: "buen filo y práctico mango" },
      { nombre: "Cristian", comuna: '', fecha: '', estrellas: 5, texto: "Buenisimo, buen filo" },
      { nombre: "Denis", comuna: '', fecha: '', estrellas: 5, texto: "Buen cuchillo buen filo" },
      { nombre: "sergio", comuna: '', fecha: '', estrellas: 5, texto: "tiene buen tamaño y buen filo" },
      { nombre: "Diego", comuna: '', fecha: '', estrellas: 5, texto: "La calidad de siente bien , y el mango está perfecto para mis manos" },
      { nombre: "Anggeloh", comuna: '', fecha: '', estrellas: 5, texto: "Buen filo y calidad" },
      { nombre: "Jeni", comuna: '', fecha: '', estrellas: 5, texto: "Me gustó el cuchillo, buena calidad y cómodo pra trabajar con el." },
      { nombre: "Fred", comuna: '', fecha: '', estrellas: 5, texto: "Buena calidad y ademas de hacer cortes precisos" },
      { nombre: "Milovan", comuna: '', fecha: '', estrellas: 5, texto: "Muy buen producto con gran filo y durabilidad" },
      { nombre: "Marcelo", comuna: '', fecha: '', estrellas: 5, texto: "Es como en las imágenes. Muy buen cuchillo" },
      { nombre: "Rodrigo", comuna: '', fecha: '', estrellas: 5, texto: "Excelente cuchillo, recomendado 100%" },
      { nombre: "Karolina", comuna: '', fecha: '', estrellas: 5, texto: "Muy buen producto de muy buena calidad, lo utilizo para todo en la cosína y es fácil de sacar filo" },
      { nombre: "Isabel Saavedra", comuna: '', fecha: '', estrellas: 5, texto: "El tamaño corresponde, excelente para pelar frutas y verduras." },
      { nombre: "Cristian", comuna: '', fecha: '', estrellas: 4, texto: "Buen material, buen filo, perfecto para cocina uso domestico." },
      { nombre: "Patricio", comuna: '', fecha: '', estrellas: 5, texto: "Es práctico. Liviano. Buen filo. Buen cuchillo de cocina." },
      { nombre: "Marciavero", comuna: '', fecha: '', estrellas: 5, texto: "Buen cuchillo de cocina. Buen filo, debe manejarse con cuidado" },
      { nombre: "Cate", comuna: '', fecha: '', estrellas: 5, texto: "Liviano, anatómico y con filo preciso para cocinar." },
      { nombre: "Katherine G", comuna: '', fecha: '', estrellas: 5, texto: "Buena relación precio calidad" },
      { nombre: "alexis ruz", comuna: '', fecha: '', estrellas: 5, texto: "producto firme, buen filo, mango cómodo. excelente" },
      { nombre: "Fely", comuna: '', fecha: '', estrellas: 5, texto: "Un cuchillo de buena calidad que uso para trozar carnes y pollos." },
      { nombre: "Andres", comuna: '', fecha: '', estrellas: 5, texto: "Buen acero, excelente filó y mango muy agradable de tomar" },
      { nombre: "Belén Montecino", comuna: '', fecha: '', estrellas: 5, texto: "Igual a la foto, tamaño adecuado y filo esperado" },
      { nombre: "Renzo", comuna: '', fecha: '', estrellas: 5, texto: "La calidad del cuchillo es muy buena" },
      { nombre: "RODRI", comuna: '', fecha: '', estrellas: 5, texto: "Buen cuchillo, liviano y buen corte sin mayor esfuerzo." },
      { nombre: "Fernanda", comuna: '', fecha: '', estrellas: 5, texto: "Nos encantó el cuchillo , es de una excelente calidad , precio muy bueno , lo recomiendo muchísimo." },
      { nombre: "Cristian", comuna: '', fecha: '', estrellas: 5, texto: "Bueno entre precio y calidad, muy fácil de manipular. Filo extremo" },
      { nombre: "Susana", comuna: '', fecha: '', estrellas: 5, texto: "Muy bueno ,corta super" },
      { nombre: "Ghesline", comuna: '', fecha: '', estrellas: 5, texto: "Muy buena calidad, corta de maravillas" },
      { nombre: "Ramon", comuna: '', fecha: '', estrellas: 4, texto: "Cumplió, lo uso diariamente para cocinar y ha funcionado de maravilla" },
      { nombre: "Mari", comuna: '', fecha: '', estrellas: 5, texto: "Buen filo, cumple con las expectativas y claramente lo recomendaría" },
      { nombre: "Alejandro", comuna: '', fecha: '', estrellas: 4, texto: "El cuchillo cumplo con mis experiencias. Lo uso cada día en la cocina y corta muy bien. Se siente cómodo en mi mano." },
      { nombre: "Claudio", comuna: '', fecha: '', estrellas: 5, texto: "Cumplio las expectativas, buen filo. Facil de lavar muy recomendable." },
      { nombre: "Ignacio", comuna: '', fecha: '', estrellas: 5, texto: "Cumplio ampliamente las espectativas, esta bastante afilado, y apesar del uso constante que le doy, no me es necesario afilarlo." },
      { nombre: "Katheryn", comuna: '', fecha: '', estrellas: 5, texto: "El producto si cumplió mis expectativas, es de uso diario para preparar mis alimentos, tiene buen filo" },
      { nombre: "Bernardita", comuna: '', fecha: '', estrellas: 5, texto: "Es de bien tamaño, tiene buen filo." },
      { nombre: "Edgar", comuna: '', fecha: '', estrellas: 5, texto: "Buen agarre y excelente corte de carne pollo" },
      { nombre: "Valentina", comuna: '', fecha: '', estrellas: 5, texto: "Filo muy bueno, perfecto para cortar verduras y carnes" },
    ],
    video: 'img/cuchillo-ficha.mp4?v=1',
    /* James 17-12: "tienes que poner el antes y después, no lo veo" → la sección de siempre de la ficha */
    antesDespues: 'img/cu-ba.webp?v=1',
    antesDespuesSub: 'El mismo tomate: con un cuchillo sin filo se aplasta y bota el jugo; con este sale en láminas finas y parejas. Imagen ilustrativa.',
    preguntas: [
      { q: '¿Cómo se guarda?', a: 'La hoja se atornilla dentro del tubo de acero. El mismo tubo es el mango cuando lo usas y la funda cuando lo guardas: cerrado queda como un lápiz y el filo no queda a la vista.' },
      { q: '¿Para qué sirve?', a: 'Para la cocina de todos los días y para el asado: cortar tomate, cebolla, papas, fruta, carne o pollo en láminas finas.' },
      { q: '¿Corta mucho? ¿Hay que tener cuidado?', a: 'Sí, la hoja es fina y viene con filo. Úsalo con cuidado, guárdalo cerrado en su tubo y lejos de los niños.' },
      { q: '¿Cómo lo lavo?', a: 'A mano, con agua y detergente, y sécalo antes de guardarlo en el tubo.' },
    ],
    formulaRotulo: 'Cómo es',
    formulaTitulo: 'Una hoja fina que se guarda en su tubo.',
    formulaSub: 'Lo abres, cortas, y lo vuelves a cerrar.',
    formula: [
      ['pluma', 'Hoja fina con grabado', 'Corta en láminas parejas, sin aplastar.'],
      ['llave', 'Se atornilla', 'La hoja entra en el tubo y queda firme para cortar.'],
      ['escudo', 'Funda de acero', 'Cerrado, el filo queda guardado dentro del tubo.'],
      ['casa', 'Cocina y asado', 'Tomate, cebolla, carne, pollo o fruta.'],
    ],
    comparaTitulo: '¿Por qué no seguir con el cuchillo de siempre?',
    compara: [
      'El cuchillo sin filo aplasta el tomate y desgarra la carne; la hoja fina corta parejo.',
      'Se guarda cerrado en su tubo: no anda suelto en el cajón ni en el bolso del asado.',
      'Por 2 o 3 te queda uno para la cocina y otro para regalar.',
    ],
    nombre: 'Cuchillo de Chef Fino',
    sub: 'Hoja fina de acero que se guarda en su tubo',
    categoria: 'Hogar',
    foto: 'img/prod-cuchillo.webp?v=1',
    fotos: ['img/prod-cuchillo.webp?v=1', 'img/prod-cuchillo-2.webp?v=1', 'img/prod-cuchillo-3.webp?v=1'],
    fotosResenas: ['img/resenas-cuchillo/rtk1.webp?v=1', 'img/resenas-cuchillo/rtk2.webp?v=1', 'img/resenas-cuchillo/rtk3.webp?v=1', 'img/resenas-cuchillo/rtk4.webp?v=1', 'img/resenas-cuchillo/rtk5.webp?v=1'],
    acento: '#A16207',   /* dorado de la opción 249 (James 17-12: "es dorado, combina con dorado"; el rosado no le gustó) */
    desc: 'Un cuchillo de hoja fina de acero, con grabado, que se atornilla dentro de un tubo de acero. El tubo es el mango cuando cortas y la funda cuando lo guardas: cerrado queda como un lápiz y el filo no queda a la vista.\n\nSirve para la cocina de todos los días y para el asado: tomate, cebolla, papas, fruta, carne o pollo.\n\nPagas en efectivo cuando te llega, y el envío es gratis.',
    puntos: [
      'Hoja fina de acero con grabado',
      'Corta en láminas parejas, sin aplastar',
      'Se atornilla dentro de su tubo de acero',
      'Cerrado, el filo queda guardado',
      'Para la cocina y el asado',
    ],
    packs: [
      /* 16-12 James: 19.990 / 26.990 / 31.990. Tachado = +30 % (regla del organizador), redondeado a la centena */
      { cant: 1, precio: 19990, antes: 26000, texto: '1 cuchillo' },
      { cant: 2, precio: 26990, antes: 35100, texto: '2 cuchillos' },
      { cant: 3, precio: 31990, antes: 41600, texto: '3 cuchillos' },
    ],
    popular: 1,
  },
  {
    /* 22-12-2026 · HIDROLAVADORA INALÁMBRICA CHILE (Dropi CL 186596, CompraFacil, San Bernardo, costo $11.500, stock 1.233 el 22-12).
       2 baterías: confirmado por James el 22-12. SIN confirmar y por eso NO se dice: maletín, minutos de batería, presión.
       Escalera: 1 u. 28.990 (James "Dale", 22-12, bajo Eden Chile 29.990) · 2 u. 49.990 · 3 u. 69.990 (James "Publica la página y
       todo... la promoción, todo", 22-12, sobre la tabla que se le mostró; Nidú vende 2 a 69.990). Tachado = +30 %, a la centena.
       Diseño (hidrolavadora.css/.js): skill ui-ux-pro-max corrida 261, plano Video-First Hero, aprobado por James ("dale"). */
    id: 'hidrolavadora', unidad: 'hidrolavadora', promo: 2, promoAntesDelPack: true,
    /* Reseñas REALES de hidrolavadoras inalámbricas del mismo tipo (Falabella CL/PE/CO por Bazaarvoice y AliExpress), texto tal cual, con
       el nombre de cada comprador. Nota y barras = las 100 opiniones que se
       muestran aquí (79 de 5 y 21 de 4 = 4,79). James 22-12: mínimo 4,8 y SIN párrafo, sin notas y sin nombrar tiendas; el título dice que son compradores de este TIPO de producto. */
    resenasRotulo: 'Lo que dicen quienes ya compraron hidrolavadoras inalámbricas',
    resenasFuente: false,
    antesDespues: 'img/hid-ba.webp?v=1',   /* OpenAI 22-12, sin letras */
    antesDespuesSub: 'La misma rueda y la misma puerta: a la izquierda con barro seco, a la derecha después del chorro. Imagen ilustrativa.',
    resenasResumen: { nota: 4.8, total: 100, rotulo: 'opiniones', barras: { 5: 79, 4: 21 } },
    resenasMas: 'Más opiniones de compradores', estrellasExactas: true,   /* la opinión de 4 se ve de 4 */
    resenasReales: [
      { nombre: "Ivonne", comuna: '', fecha: "5 may 2026", estrellas: 5, foto: 'img/resenas-hidrolavadora/rf2.webp?v=1', texto: "Bueno la Hidrolavadora Funciona tal y como lo pensaba usar Tiene buena potencia No se usa mucha agua y lava bien" },
      { nombre: "Fernando", comuna: '', fecha: "20 mar 2026", estrellas: 5, foto: 'img/resenas-hidrolavadora/rf3.webp?v=1', texto: "Me sorprendió cómoda práctica cumplió mis expectativas sin mencionar el ahorro de agua" },
      { nombre: "Luis luna", comuna: '', fecha: "19 sep 2025", estrellas: 4, foto: 'img/resenas-hidrolavadora/rf1.webp?v=1', texto: "Llego completo y funcionando esperemos que dure bastante, llego bien empacada y con todos sus asessorios." },
      { nombre: "Anglica", comuna: '', fecha: "20 may 2026", estrellas: 5, foto: 'img/resenas-hidrolavadora/rf4.webp?v=1', texto: "Buen producto, cumple con su función y hace un excelente lavado" },
      { nombre: "Claudia", comuna: '', fecha: "7 jul 2026", estrellas: 5, texto: "Facil de utilizar, excelente al usarse con bidones" },
      { nombre: "Virgo", comuna: '', fecha: "5 sep 2026", estrellas: 5, texto: "Super práctica la puedo usar en cualquier lugar sin necesidad de tener cerca un grifo de agua" },
      { nombre: "Lourdes", comuna: '', fecha: "22 ago 2026", estrellas: 5, texto: "Muy bueno, tiene mucha potencia y como viene con dos baterías me permite lavar el carro completo," },
      { nombre: "Brandon", comuna: '', fecha: "11 ago 2023", estrellas: 5, texto: "Buenísimo, un producto que ayuda y me facilita la limpieza de mi moto" },
      { nombre: "Mauricio Acevedo", comuna: '', fecha: "10 sep 2026", estrellas: 5, texto: "La verdad, pensé que con 7 bar de presión, iba a ser muy pobre la potencia, había otras marcas genericas que dicen tener hasta 29, pero la fuerza del chorro de agua es más que suficiente para lavar el auto (suciedad normal)" },
      { nombre: "JEAN CARLOS", comuna: '', fecha: "11 feb 2026", estrellas: 5, texto: "La presión que tiene para ser inalámbrica. Es súper práctica para lavar el auto y los exteriores sin depender de cables. La batería dura lo suficiente para una limpieza completa" },
      { nombre: "Antonio", comuna: '', fecha: "8 oct 2026", estrellas: 5, texto: "Puedo decir que la hidrolavadora es facil de armar y de utilizar. Es eficiente, buen producto. Me deja conforme" },
      { nombre: "Samuel", comuna: '', fecha: "27 may 2026", estrellas: 5, texto: "Es un producto bueno y accecible sirve para muchas cosas quede inpresionado se puede llevar a donde sea y lavar" },
      { nombre: "Favio", comuna: '', fecha: "13 ago 2026", estrellas: 5, texto: "Para su precio es un buen producto, la potencia es aceptable. Tengo una camioneta y no tuve problemas en lavarlo. Eso si las indicaciones del armado podrían mejorar... pero vale la compra." },
      { nombre: "Juan", comuna: '', fecha: "17 dic 2024", estrellas: 5, texto: "Mucho mejor de lo esperado Cumple muy bien su función 100% recomendado" },
      { nombre: "Karina", comuna: '', fecha: "13 oct 2025", estrellas: 5, texto: "Muy util, la bateria dura me gusto!" },
      { nombre: "Leslie", comuna: '', fecha: "26 jul 2026", estrellas: 5, texto: "Lleno todas mis espectativas, es fácil de usar y lo puedes llevar cuando sales se paseo." },
      { nombre: "Kenjy", comuna: '', fecha: "27 sep 2023", estrellas: 5, texto: "Es muy buen producto, cumple su función y ahorra mucha agua" },
      { nombre: "Jonathan", comuna: '', fecha: "17 jun 2025", estrellas: 5, texto: "Es muy práctico y fácil de usar muy buena potencia para uso doméstico y básicos." },
      { nombre: "Katherine", comuna: '', fecha: "17 may 2026", estrellas: 5, texto: "Perfecto lavado deja el carro" },
      { nombre: "Gilmer", comuna: '', fecha: "14 ago 2023", estrellas: 5, texto: "Cumple con su función cómodo adecuado portátil tiene buena presión y a un muy buen precio. Vale la pena." },
      { nombre: "Diego", comuna: '', fecha: "31 jul 2023", estrellas: 5, texto: "Muy cumplidor para el precio. Utiliza el agua suficiente, sin desperdiciar y deja el carro limpio sin mucho esfuerzo" },
      { nombre: "Alejandro", comuna: '', fecha: "24 nov 2026", estrellas: 5, texto: "Buen producto cuenta con todas sus piezas echo de buen material Práctica para su uso Cuenta con distintos formas de chorro Excelente" },
      { nombre: "Johan", comuna: '', fecha: "26 sep 2026", estrellas: 5, texto: "Tal cómo se menciona ahorra agua, útil y fácil de usar." },
      { nombre: "Alessandra", comuna: '', fecha: "27 jul 2026", estrellas: 5, texto: "Muy buena y útil fácil de manejar" },
      { nombre: "Jonathan", comuna: '', fecha: "1 abr 2026", estrellas: 5, texto: "Si bueno. Me encanta. Hace su chamba y muy práctico. Ala hora de funcionar" },
      { nombre: "Dani", comuna: '', fecha: "11 may 2026", estrellas: 4, texto: "Es tecnologíco , pero se termina rápido la batería" },
      { nombre: "Juan", comuna: '', fecha: "7 ago 2023", estrellas: 5, texto: "El producto es de buena calidad funciona muy bien y es muy practico" },
      { nombre: "Franklin", comuna: '', fecha: "1 ago 2026", estrellas: 4, texto: "Es muy beuno el producto aunque le falta u. Poco de presion para carros mas grandes peeo cumepñes" },
      { nombre: "Eliana", comuna: '', fecha: "11 feb 2026", estrellas: 5, texto: "Excelentes producto, muy buena presion de agua" },
      { nombre: "Axel", comuna: '', fecha: "24 jul 2024", estrellas: 5, texto: "El producto es super práctico, con materiales resistentes y facil de transportar. Muy conforme la verdad." },
      { nombre: "Jesus", comuna: '', fecha: "8 ago 2023", estrellas: 5, texto: "Si es igual a la foto, creo que el tamaño del producto es suficiente para lavar mi moto..." },
      { nombre: "GUILLERMO ANTONIO PINEDA", comuna: '', fecha: "25 nov 2026", estrellas: 5, texto: "Práctico y versatil" },
      { nombre: "Yeli", comuna: '', fecha: "5 sep 2026", estrellas: 5, texto: "Funciona muy bien realmente muy útil" },
      { nombre: "Ricardo", comuna: '', fecha: "26 sep 2026", estrellas: 5, texto: "Muy bueno... Cumple su propósito...y a un muy buen precio..." },
      { nombre: "Daniel", comuna: '', fecha: "31 mar 2026", estrellas: 4, texto: "Cumple su trabajo, me hubiera gustado que la manguera sea de mejor calidad. Es práctica y fácil de usar." },
      { nombre: "Luciris", comuna: '', fecha: "22 jun 2026", estrellas: 5, texto: "Me llego todo bien, funciona a la perfección quede satisfecha" },
      { nombre: "Yaqueline", comuna: '', fecha: "16 oct 2026", estrellas: 5, texto: "Es adecuado para lavar cosas pequeñas autos sin tanta suciedad" },
      { nombre: "Julio", comuna: '', fecha: "27 sep 2023", estrellas: 5, texto: "Buen producto buena presión recomendado,llegó justo a tiempo" },
      { nombre: "Victoria celis", comuna: '', fecha: "3 dic 2025", estrellas: 5, texto: "Pensé que era más grande pero de tamaño perfecto" },
      { nombre: "Danny", comuna: '', fecha: "24 nov 2026", estrellas: 5, texto: "no espere que sea tan buena. Me encanto el producto" },
      { nombre: "Alex Valencia", comuna: '', fecha: "31 ago 2023", estrellas: 4, texto: "Producto no es igual al de la foto, pero cumple su función. Lo utilizo para lavar mi bicicleta. Material del producto acorde al precio." },
      { nombre: "Richard", comuna: '', fecha: "23 dic 2023", estrellas: 5, texto: "Muy buena calidad, de mucha utilidad, gracias, producto recomendado" },
      { nombre: "Daniel", comuna: '', fecha: "16 ago 2025", estrellas: 5, texto: "Supero mis expectativas, la llega fue mas rápido de lo que pensé" },
      { nombre: "Lourdes", comuna: '', fecha: "12 ago 2026", estrellas: 5, texto: "Me encantó oí super util" },
      { nombre: "Laisa", comuna: '', fecha: "13 may 2026", estrellas: 5, texto: "Es pequeño, su empaque viene seguro, muy comodo." },
      { nombre: "Alonso", comuna: '', fecha: "2 nov 2025", estrellas: 4, texto: "Falta un poco mas de potencia" },
      { nombre: "Jorge", comuna: '', fecha: "28 may 2024", estrellas: 5, texto: "Muy buena experiencia, funciona tal y como lo describen en el anuncio" },
      { nombre: "Constanza", comuna: '', fecha: "22 sep 2026", estrellas: 5, texto: "Cumplido el plazo de entrega, buen producto" },
      { nombre: "Esther", comuna: '', fecha: "10 oct 2023", estrellas: 5, texto: "Muy bueno el producto, igual a la foto y descripción y buena calidad" },
      { nombre: "Liliana", comuna: '', fecha: "21 ago 2026", estrellas: 5, texto: "Muy funcional y práctico." },
      { nombre: "Yehude", comuna: '', fecha: "23 sep 2023", estrellas: 5, texto: "Es tal cual en la foto, cumple su función sin problema y queda batería aún" },
      { nombre: "Tamara", comuna: '', fecha: "10 dic 2025", estrellas: 5, texto: "Muy eficiente y super práctico" },
      { nombre: "Maria", comuna: '', fecha: "21 abr 2026", estrellas: 5, texto: "Muy bueno alcanzó mis expectativas" },
      { nombre: "Oscar Pinto", comuna: '', fecha: "23 jul 2026", estrellas: 4, texto: "La batería se gasta muy rápido, lo demás si cumple" },
      { nombre: "Dearly", comuna: '', fecha: "9 ene 2024", estrellas: 5, texto: "Funciona muy bien y el tiempo de uso es bueno" },
      { nombre: "Anggie", comuna: '', fecha: "13 mar 2024", estrellas: 5, texto: "Excelente producto, a buen precio. 100% recomendado" },
      { nombre: "Snayder", comuna: '', fecha: "12 oct 2026", estrellas: 5, texto: "Funciona bien, cumple con lo que dice" },
      { nombre: "Juan Pablo", comuna: '', fecha: "13 ago 2025", estrellas: 4, texto: "Buen producto en relaciÃ³n precio calidad" },
      { nombre: "Roy", comuna: '', fecha: "29 mar 2024", estrellas: 5, texto: "Es igual a la foto y buen producto calidad precio" },
      { nombre: "Felipe", comuna: '', fecha: "30 jul 2026", estrellas: 4, texto: "Es muy bueno, cumple con mis espectativas" },
      { nombre: "Monica", comuna: '', fecha: "31 jul 2026", estrellas: 5, texto: "Entrega a tiempo, cumple lo especificado" },
      { nombre: "Janeth", comuna: '', fecha: "15 mar 2026", estrellas: 5, texto: "Muy bueno el producto lo recomiendo 👍" },
      { nombre: "Kenjy Rahy", comuna: '', fecha: "12 nov 2023", estrellas: 5, texto: "Muy bueno, cumple su función." },
      { nombre: "Johnny", comuna: '', fecha: "18 may 2024", estrellas: 5, texto: "Muy práctica y fácil de manejar tal cual está en la foto" },
      { nombre: "Juan", comuna: '', fecha: "8 ago 2023", estrellas: 5, texto: "Igual al de la foto, vale la pena" },
      { nombre: "Jhony", comuna: '', fecha: "17 ago 2026", estrellas: 5, texto: "Es perfecta para su precio" },
      { nombre: "Milagros", comuna: '', fecha: "8 sep 2026", estrellas: 4, texto: "Muy util y practico" },
      { nombre: "Gary", comuna: '', fecha: "8 ago 2023", estrellas: 5, texto: "Cumple su función y es práctico" },
      { nombre: "mayra", comuna: '', fecha: "24 dic 2023", estrellas: 5, texto: "Muy buen producto, llegó en menos de los esperado" },
      { nombre: "Raul", comuna: '', fecha: "18 may 2024", estrellas: 4, texto: "Por el momento va bien, tiene potencia suficiente, pero es un producto sin marca que de garantía no creo que su duración a través de los años sea la mejor" },
      { nombre: "Cesar", comuna: '', fecha: "22 jul 2023", estrellas: 4, texto: "Muy eficiente, excelente compra" },
      { nombre: "Rosa", comuna: '', fecha: "29 dic 2024", estrellas: 5, texto: "Era igual a lo visto al hacer la compra" },
      { nombre: "Jeank", comuna: '', fecha: "26 jul 2023", estrellas: 5, texto: "Si igual a la foto, trabaja muy bien" },
      { nombre: "Jeremy", comuna: '', fecha: "20 sep 2026", estrellas: 4, texto: "práctico,fácil de usar" },
      { nombre: "juana geraldine escriba c", comuna: '', fecha: "29 sep 2023", estrellas: 5, texto: "muy útil y cumple con las características" },
      { nombre: "Milan", comuna: '', fecha: "9 dic 2024", estrellas: 4, texto: "Viene con todo lo de la foto y el tamaño corresponde" },
      { nombre: "Shirley", comuna: '', fecha: "27 sep 2023", estrellas: 5, texto: "Muy buen producto y es igual a la foto" },
      { nombre: "Junior", comuna: '', fecha: "21 mar 2026", estrellas: 4, texto: "Buen producto cumple su función requerida y es practico" },
      { nombre: "Richar", comuna: '', fecha: "30 may 2024", estrellas: 4, texto: "Tamaño ideal, y calida" },
      { nombre: "Michael", comuna: '', fecha: "30 jul 2023", estrellas: 5, texto: "Es igual a la foto y cumple su función" },
      { nombre: "Carlos", comuna: '', fecha: "2 jul 2024", estrellas: 4, texto: "El producto es igual a las fotos." },
      { nombre: "Julio", comuna: '', fecha: "14 sep 2023", estrellas: 5, texto: "Buen producto funciona bien" },
      { nombre: "Julio", comuna: '', fecha: "16 jul 2026", estrellas: 5, texto: "Cumple eficientemente su objetivo" },
      { nombre: "Anthony", comuna: '', fecha: "23 nov 2023", estrellas: 5, texto: "Precio Calidad conforme como estan las especificaciones" },
      { nombre: "Luiggi", comuna: '', fecha: "27 jul 2023", estrellas: 5, texto: "Es igual a la imagen y es un buen producto" },
      { nombre: "Piero", comuna: '', fecha: "12 mar 2026", estrellas: 5, texto: "Fiel a la descripción e imágenes" },
      { nombre: "Jefferson", comuna: '', fecha: "8 jul 2026", estrellas: 5, texto: "Muy buena compra" },
      { nombre: "Walter", comuna: '', fecha: "8 abr 2026", estrellas: 5, texto: "Exelente producto recomendado" },
      { nombre: "Mary", comuna: '', fecha: "12 nov 2026", estrellas: 5, texto: "Buen producto llegue a tiempo" },
      { nombre: "Giancarlo", comuna: '', fecha: "22 sep 2026", estrellas: 4, texto: "Cumple su función, lo único a observar es que no trae un manual adecuado para personas principiantes, pero el resultado final si es el adecuado" },
      { nombre: "Edson", comuna: '', fecha: "19 dic 2023", estrellas: 4, texto: "Pensé que sería un poco más grande" },
      { nombre: "Angel", comuna: '', fecha: "8 jun 2025", estrellas: 5, texto: "Bien practico y de buena potencia" },
      { nombre: "Juana", comuna: '', fecha: "16 oct 2024", estrellas: 4, texto: "Uttil el producto" },
      { nombre: "manuel alejandro", comuna: '', fecha: "15 ago 2025", estrellas: 5, texto: "Excelente equipo" },
      { nombre: "Anónimo", comuna: 'España', fecha: "16 ene 2026", estrellas: 5, texto: "francamente el producto me sorprendió lo bien que funciona perfectamente es muy recomendable ya que te facilita el limpiado del coche o moto" },
      { nombre: "Anónimo", comuna: 'Chile', fecha: "29 abr 2026", estrellas: 5, texto: "Llegó a tiempo Producto excelente Lo recomiendo." },
      { nombre: "p***o", comuna: 'España', fecha: "26 mar 2026", estrellas: 4, texto: "Muy satisfecho con el producto y aún más con la entrega; lo tuve en casa en solo dos días. ¡Gracias! 👍👍" },
      { nombre: "E***g", comuna: 'Noruega', fecha: "12 dic 2026", estrellas: 5, texto: "Funciona bien para limpiezas ligeras. Muy útil en mi barco en el mar." },
      { nombre: "Anónimo", comuna: 'Ucrania', fecha: "1 dic 2026", estrellas: 5, texto: "Fuerza de chorro lo suficientemente potente para eliminar partículas grandes de suciedad del coche. Gracias." },
      { nombre: "A***S", comuna: 'Estados Unidos', fecha: "26 feb 2026", estrellas: 5, texto: "Lo uso para lavar marcos de ventanas. No tiene mucha presión, pero está bien por el precio y es fácil de usar." },
    ],
    preguntas: [
      { q: '¿Trae 2 baterías?', a: 'Sí, trae 2 baterías recargables y su cargador. Cuando se acaba una, pones la otra y sigues lavando.' },
      { q: '¿Necesito una llave de agua?', a: 'No. La manguera con filtro va dentro de un balde o un bidón con agua, y la pistola la saca de ahí.' },
      { q: '¿Sirve para lavar el auto completo?', a: 'Sí, está hecha para la limpieza de la casa: auto, moto, bici, terraza y ventanas. Es más suave que una hidrolavadora grande de enchufe. Carga las 2 baterías antes de empezar.' },
      { q: '¿Puedo lavar con espuma?', a: 'Sí. Trae una botella para la espuma: le pones agua con champú para autos y la conectas a la punta.' },
      { q: '¿Qué viene en la caja?', a: 'La pistola, 2 baterías, el cargador, la manguera con filtro, las boquillas, la botella para espuma y una lanza de repuesto.' },
      { q: '¿Cómo la pago?', a: 'En efectivo, cuando te llega. El envío es gratis a todo Chile. También puedes pagar antes con tarjeta y te sale más barato.' },
    ],
    formulaRotulo: 'Qué incluye',
    formulaTitulo: 'Lista para el primer lavado.',
    formulaSub: 'Solo pones el agua.',
    formula: [
      ['rayo', '2 baterías y cargador', 'Una trabaja y la otra queda lista.'],
      ['agua', 'Manguera con filtro', 'Va al balde o al bidón y saca el agua.'],
      ['fibra', 'Boquillas', 'Chorro directo para el barro, abierto para enjuagar.'],
      ['auto', 'Botella para espuma', 'Le pones agua con champú y cubres el auto.'],
    ],
    comparaTitulo: '¿Por qué no la manguera de siempre?',
    compara: [
      'Lavas donde está el auto, sin enchufe ni llave de agua cerca.',
      'Usas un balde de agua, no la llave abierta todo el rato.',
      'El chorro llega a las ruedas y los rincones donde el paño no entra.',
    ],
    nombre: 'Hidrolavadora Inalámbrica',
    sub: 'Pistola a batería 48V con 2 baterías, manguera y boquillas',
    categoria: 'Auto',
    foto: 'img/prod-hidrolavadora.webp?v=1',
    fotos: ['img/prod-hidrolavadora.webp?v=1', 'img/hid-auto.webp?v=1', 'img/hid-patio.webp?v=1'],
    fotosResenas: ['img/resenas-hidrolavadora/rf1.webp?v=1', 'img/resenas-hidrolavadora/rf2.webp?v=1', 'img/resenas-hidrolavadora/rf3.webp?v=1', 'img/resenas-hidrolavadora/rf4.webp?v=1'],
    acento: '#1E40AF',   /* azul del plano de la skill (corrida 261, 22-12) */
    desc: 'La Hidrolavadora Inalámbrica es una pistola a batería que saca el agua de un balde y la lanza a presión. Con ella lavas el auto en el pasaje o en el patio sin enchufe y sin tener una llave de agua cerca. También sirve para la moto, la bici, la terraza y las ventanas. Trae 2 baterías recargables: cuando se acaba una, pones la otra.',
    puntos: [
      '2 baterías recargables y su cargador',
      'Saca el agua de un balde o de un bidón',
      'Sin enchufe ni cables al lavar',
      'Boquillas para chorro directo o abierto y botella para espuma',
      'Para auto, moto, bici, terraza y ventanas',
    ],
    packs: [
      { cant: 1, precio: 28990, antes: 37700, texto: '1 hidrolavadora' },
      { cant: 2, precio: 49990, antes: 65000, texto: '2 hidrolavadoras' },
      { cant: 3, precio: 69990, antes: 91000, texto: '3 hidrolavadoras' },
    ],
    popular: 1,
  },
  {
    /* 21-12-2026 · CUADERNO MÁGICO CHILE (Dropi CL 27301 "Set cuaderno Español caligrafia montesso", Zaga, costo $2.900,
       stock 1.930 el 21-12). Es el kit de 4 cuadernos que se vende en España y Portugal, pero la edición de Chile trae OTRAS
       portadas ("Cuaderno mágico de Práctica reutilizable") y NO trae el agarre morado: no se usa ninguna imagen de España.
       Lo que confirma Zaga: edad 3+, caligrafía, números y trazos, espiral de doble anillo, repuestos de tinta (su texto dice
       10, la foto muestra 5: por eso NO se dice cuántos). Zaga NO da el tiempo en que se borra la tinta: no se dice "15-20 min".
       Escalera aprobada por James 21-12 ("dale avanza"): 1 kit 18.990 · 2 kits 26.990 · 3 kits 32.990, bajo Me lo merezco
       19.990 (el más barato de 7 en la Biblioteca de Meta CL, 21-12). Tachado = +30 % (regla del organizador), a la centena.
       Diseño (cuaderno.css/.js): skill ui-ux-pro-max del 21-12, plano #21 Antes y después · héroe titular gigante, aprobado
       por James ("Sí, dale con eso, créalo con eso y lo vamos revisando"). Imágenes: IA con la foto de Zaga (CREATIVOS_CUADERNO_CL). */
    id: 'cuaderno', unidad: 'kit', promo: 2, promoAntesDelPack: true,
    /* Reseñas: REALES de Falabella Chile y Perú (Bazaarvoice) de kits de cuadernos mágicos reutilizables iguales (Sank Magic y
       sets de 4), con el nombre de cada comprador y el texto tal cual. Script: _kn_scratch/cuaderno_fal/. NINGUNA escrita por nosotros.
       22-12: se suman las de AliExpress. Fotos solo de páginas por dentro (las portadas son de otras ediciones): Pamela rf1, Dahiana rf2,
       Diego rf3 y dos de AliExpress rf4/rf5. Nota y barras = TODAS las calificaciones de esos kits sin filtrar (458 AliExpress + 51 Falabella,
       contadas el 22-12 en _ali_raw.json y _fal_raw.json), no el promedio de las que se muestran. */
    resenasRotulo: 'Lo que dicen quienes ya compraron cuadernos mágicos',
    resenasFuente: 'Opiniones reales de compradores de kits de cuadernos mágicos reutilizables, de distintas ediciones, en Falabella Chile y Perú y en AliExpress (estas últimas, en la traducción de AliExpress).',
    resenasResumen: { nota: 4.8, total: 509, rotulo: 'calificaciones de compradores', barras: { 5: 451, 4: 33, 3: 14, 2: 4, 1: 7 } },
    resenasMas: 'Más opiniones de mamás, papás y abuelos',
    resenasReales: [
      { nombre: "Myriam", comuna: '', fecha: "27 jul 2026", estrellas: 5, texto: "son libros muy educativos y hermosos diseño para niños" },
      { nombre: "Pamela", comuna: '', fecha: "27 dic 2022", estrellas: 5, foto: 'img/resenas-cuaderno/rf1.webp?v=1', texto: "Muy buena calidad el mismo que está en la página, mi hijo está feliz" },
      { nombre: "Diego", comuna: '', fecha: "27 mar 2026", estrellas: 5, foto: 'img/resenas-cuaderno/rf3.webp?v=1', texto: "Producto práctico para mejorar la escritura cumple con lo solicitado" },
      { nombre: "Dahiana", comuna: '', fecha: "11 may 2026", estrellas: 5, foto: 'img/resenas-cuaderno/rf2.webp?v=1', texto: "Son super bellos traen todo lo que un niño necesita para aprender a leer a sumar y de forma didáctica" },
      { nombre: "Juvenal", comuna: '', fecha: "12 ago 2023", estrellas: 5, texto: "Muy buena, mi nietecita está aprendiendo super bien" },
      { nombre: "Diana", comuna: '', fecha: "16 dic 2022", estrellas: 5, texto: "Los cuadernos están perfectos, tamaño ideal , mi hija practica su caligrafía una y otra vez , además el lápiz mágico viene con repuesto" },
      { nombre: "Milagros", comuna: '', fecha: "10 ago 2024", estrellas: 5, texto: "El producto es reutilizable, me sorprendió a los minutos ya no estaba lo que escribieron, es de buena calidad para su precio muy recomendable" },
      { nombre: "Isabel", comuna: '', fecha: "27 jun 2023", estrellas: 5, texto: "Muy buena experiencia,me gusto mucho el producto tal cual vomo aparece en la descripcion muy buen acalidad ." },
      { nombre: "Daniel", comuna: '', fecha: "7 jun 2023", estrellas: 5, texto: "Buen producto, igual a la foto y mejor calidad de lo que aparenta, muy útil para los niños" },
      { nombre: "Sondy", comuna: '', fecha: "5 jun 2023", estrellas: 5, texto: "Es igual de la foto y es de buena calidad" },
      { nombre: "Viviana", comuna: '', fecha: "28 mar 2023", estrellas: 5, texto: "Se lo compré a mi hija y a ella le encantó es igual ala de la foto y el material es genial 😃" },
      { nombre: "Jose", comuna: '', fecha: "28 mar 2023", estrellas: 5, texto: "Si es cómo la foto mostrada en la página" },
      { nombre: "Pazz", comuna: '', fecha: "24 feb 2023", estrellas: 5, texto: "Libro de buena calidad, corresponde a la foto." },
      { nombre: "Lorena", comuna: '', fecha: "1 feb 2023", estrellas: 5, texto: "Si, el tamaño corresponde a las fotos y muy didácticos" },
      { nombre: "Miguel", comuna: '', fecha: "28 ene 2023", estrellas: 5, texto: "Es igual a la foto, es de muy buena calidad, el tamaño es igual. Es muy práctico para los niños." },
      { nombre: "Sardy", comuna: '', fecha: "28 dic 2022", estrellas: 5, texto: "Tamaño ideal para  niños que están comenzando a escribir.  Bastante igual a la foto. Hasta ahora de buena calidad." },
      { nombre: "Jose", comuna: '', fecha: "20 dic 2022", estrellas: 5, texto: "Excelente producto, muy didáctico." },
      { nombre: "Barbara", comuna: '', fecha: "10 nov 2022", estrellas: 5, texto: "Material super didáctico muy entretenido ." },
      { nombre: "Priscila", comuna: '', fecha: "8 jul 2022", estrellas: 5, texto: "igual como las fotos buena calidad y excelente para la enseñanza de los niños muy buen producto" },
      { nombre: "Elizabeth", comuna: '', fecha: "25 abr 2026", estrellas: 5, texto: "Es muy bueno para niños que tienen problemas de aprendizaje. Los mantiene entretenido. Fácil para explicarle a los niños. Muy buen material" },
      { nombre: "Javiera", comuna: '', fecha: "24 ago 2026", estrellas: 5, texto: "Tamaño adecuado para una niña pequeña. Contenidos variados" },
      { nombre: "Paul", comuna: '', fecha: "28 sep 2023", estrellas: 5, texto: "Excelente producto, cumple con todas las funciones requeridas." },
      { nombre: "Iris", comuna: '', fecha: "9 oct 2022", estrellas: 5, texto: "el tamaño es igual a la foto, la calidad es buena. cumple la función para la que lo compre" },
      { nombre: "Johannie", comuna: '', fecha: "13 oct 2026", estrellas: 5, texto: "Lo recomiendo" },
      { nombre: "Jenny", comuna: '', fecha: "17 may 2023", estrellas: 5, texto: "Excelente 👍🏽" },
      { nombre: "Cristino", comuna: '', fecha: "24 abr 2023", estrellas: 5, texto: "El producto muy buenoo exelente" },
      { nombre: "Vanessa", comuna: '', fecha: "11 may 2026", estrellas: 5, texto: "Práctico y entretenido; pero sería bueno crear para niños de más edad" },
      { nombre: "Damaso", comuna: '', fecha: "4 jun 2026", estrellas: 5, texto: "Practico" },
      { nombre: "Jose", comuna: '', fecha: "20 dic 2022", estrellas: 5, texto: "Buen producto" },
      { nombre: "Veronica", comuna: '', fecha: "30 dic 2025", estrellas: 5, texto: "Bonitas, comodas y buena calidad" },
      { nombre: "Olga Leon", comuna: '', fecha: "22 nov 2026", estrellas: 4, texto: "Se cumplió las características especificadas, sería bueno agregar el tamaño no en centímetros sino en tamaño como A4, A5, etc. Por lo demás el producto cumple con las expectativas requeridas, me gustó bastante" },
      { nombre: "Jennifer", comuna: '', fecha: "27 jun 2025", estrellas: 5, texto: "Muy lindo el libro solo lo encontré un poco pequeño pero las laminas son muy claras y didácticas" },
      { nombre: "Katherine", comuna: '', fecha: "6 dic 2024", estrellas: 4, texto: "LOS 4 LIBROS SON MUY DELGADOS , QUIZÁ EN LA FOTO LA VÍ DE OTRA FORMA , AL SER DIVERSOS LO HACE PRÁCTICO" },
      /* 22-12 · AliExpress (James eligió "AliExpress con su nombre"): nombre TAL CUAL lo da AliExpress, país del comprador y texto en español como lo traduce AliExpress */
      { nombre: "Anónimo", comuna: 'México', fecha: "19 oct 2026", estrellas: 5, foto: 'img/resenas-cuaderno/rf4.webp?v=1', texto: "Funcionan muy bien y cumplen totalmente con lo que se anuncia, son muy prácticos y entretenidos para los niños. Sin duda es un excelente producto, lo recomiendo totalmente 🫰🏻" },
      { nombre: "Anónimo", comuna: 'México', fecha: "28 ene 2026", estrellas: 5, foto: 'img/resenas-cuaderno/rf5.webp?v=1', texto: "Muy bonitos los libros, aunque creí que serian más grandes pero son muy útiles. Todos los libros tienen relieve lo que facilita como hacer las cosas" },
      { nombre: "Anónimo", comuna: 'Chile', fecha: "25 jul 2026", estrellas: 5, texto: "están hermosos y muy buenos para niños autistas fue la mejor compra para mi hija" },
      { nombre: "F***o", comuna: 'Portugal', fecha: "9 ene 2026", estrellas: 5, texto: "Muy buen producto, lo recomiendo para quienes tienen niños." },
      { nombre: "Anónimo", comuna: 'Brasil', fecha: "22 may 2026", estrellas: 5, texto: "A mi hija le encantó este libro." },
      { nombre: "Anónimo", comuna: 'Brasil', fecha: "18 jun 2026", estrellas: 5, texto: "El libro de caligrafía es muy bueno." },
      { nombre: "Anónimo", comuna: 'Brasil', fecha: "30 nov 2026", estrellas: 5, texto: "Material aprobado, es la segunda vez que lo compro para mis hijas, les encanta aprender mientras juegan." },
      { nombre: "Anónimo", comuna: 'Reino Unido', fecha: "15 sep 2026", estrellas: 5, texto: "Como se describe para revisión con mis hijos para ayudarlos." },
      { nombre: "Anónimo", comuna: 'Reino Unido', fecha: "9 abr 2026", estrellas: 5, texto: "Un buen libro. Puedes escribir en el relieve varias veces. Todo está bien." },
      { nombre: "Anónimo", comuna: 'Portugal', fecha: "21 mar 2026", estrellas: 5, texto: "Fantástico cuaderno para que los niños practiquen y aprendan" },
      { nombre: "Anónimo", comuna: 'México', fecha: "20 mar 2026", estrellas: 5, texto: "es muy bonito a mi nieta le gustó mucho" },
      { nombre: "Anónimo", comuna: 'México', fecha: "28 ene 2026", estrellas: 5, texto: "Le encanto a mi niño" },
      { nombre: "9***r", comuna: 'México', fecha: "27 feb 2026", estrellas: 5, texto: "Ayudara mucho a mi hijo" },
      { nombre: "Anónimo", comuna: 'Países Bajos', fecha: "18 may 2026", estrellas: 5, texto: "Es exactamente como se describe." },
      { nombre: "D***k", comuna: 'Ucrania', fecha: "11 ene 2026", estrellas: 5, texto: "Muy interesante para un niño." },
      { nombre: "Anónimo", comuna: 'Ghana', fecha: "22 dic 2025", estrellas: 4, texto: "Tal como lo esperaba. Recomiendo para niños." },
      { nombre: "Anónimo", comuna: 'Nueva Zelanda', fecha: "26 sep 2026", estrellas: 5, texto: "Producto según lo descrito. Los libros son pequeños y las ranuras para escribir no son muy profundas." },
      { nombre: "Anónimo", comuna: 'Canadá', fecha: "22 jul 2026", estrellas: 5, texto: "Realmente disfruto esto para mi hijo. El papel es lo suficientemente grueso para múltiples usos y además tiene ranuras que ayudan a seguir las líneas." },
      { nombre: "U***r", comuna: 'Estados Unidos', fecha: "4 oct 2026", estrellas: 5, texto: "Esta es la segunda vez que lo compro. Mi nieto estaba tan emocionado de usarlo para aprender a escribir sus letras que tuve que conseguirle a su hermanita su propio libro para que no lo estuviera tomando todo el tiempo." },
      { nombre: "Anónimo", comuna: 'Reino Unido', fecha: "24 sep 2026", estrellas: 5, texto: "Lo pedí por segunda vez para mi hija... bonito, perfecto para practicar..." },
      { nombre: "Anónimo", comuna: 'Estados Unidos', fecha: "12 nov 2026", estrellas: 5, texto: "Sí, lo haría. Mantiene a mi pequeño nieto muy entretenido, y el bolígrafo y cómo puede marcar el libro y luego borrarlo... ¡oh, eso le encanta!" },
      { nombre: "Anónimo", comuna: 'República Dominicana', fecha: "14 ago 2026", estrellas: 5, texto: "un poco pequeño para lo que creí, pero muy bueno! y trae muchos repuestos de tinta! me lo compraré de nuevo para regalar!" },
      { nombre: "a***a", comuna: 'Reino Unido', fecha: "12 dic 2026", estrellas: 5, texto: "¡Libros increíbles! ¡Pequeños pero perfectos para niños en edad preescolar!" },
      { nombre: "Anónimo", comuna: 'Canadá', fecha: "7 ene 2026", estrellas: 5, texto: "A los niños les encantan, y están ayudando con los números y las letras." },
      { nombre: "Anónimo", comuna: 'Reino Unido', fecha: "4 nov 2026", estrellas: 5, texto: "Buenos libros pequeños. Ideales para llevar contigo mientras estás fuera de casa." },
      { nombre: "Anónimo", comuna: 'Estados Unidos', fecha: "28 oct 2026", estrellas: 5, texto: "Perfecto para mi nieto/a." },
      { nombre: "Anónimo", comuna: 'Estados Unidos', fecha: "15 abr 2026", estrellas: 5, texto: "Excelente conjunto de libros educativos para mi hijo. Producto de buena calidad." },
      { nombre: "Anónimo", comuna: 'México', fecha: "23 jun 2026", estrellas: 5, texto: "esta genial y mi niña le gusto mucho" },
      { nombre: "U***r", comuna: 'Reino Unido', fecha: "13 dic 2026", estrellas: 5, texto: "¡Ojalá hubiera más páginas, pero la tinta realmente desaparece!" },
      { nombre: "Anónimo", comuna: 'España', fecha: "13 mar 2026", estrellas: 5, texto: "entretenido y sirve para repasar y mejorar caligrafía. muy bien" },
      { nombre: "W***e", comuna: 'Reino Unido', fecha: "6 dic 2026", estrellas: 4, texto: "Gran libro, pero las curvas no son tan pronunciadas como pensé que serían." },
      { nombre: "J***e", comuna: 'Francia', fecha: "29 ene 2026", estrellas: 5, texto: "pequeño y práctico para llevar contigo" },
      { nombre: "Anónimo", comuna: 'Croacia', fecha: "30 jun 2026", estrellas: 5, texto: "Es un bonito cuaderno pequeño en formato A5. Excelente." },
      { nombre: "Anónimo", comuna: 'Italia', fecha: "13 ene 2026", estrellas: 5, texto: "A los nietos les encantó." },
      { nombre: "J***e", comuna: 'Francia', fecha: "29 ene 2026", estrellas: 5, texto: "pequeño y fácil de transportar" },
      { nombre: "n***l", comuna: 'Israel', fecha: "28 jun 2026", estrellas: 5, texto: "Gran producto, a los niños les encanta." },
      { nombre: "R***o", comuna: 'España', fecha: "10 may 2026", estrellas: 5, texto: "Cuesta un poco borrar pero muy bien para empezar" },
      { nombre: "Anónimo", comuna: 'Australia', fecha: "25 ago 2026", estrellas: 5, texto: "Los libros son pequeños, pero cumplen su función." },
      { nombre: "Anónimo", comuna: 'Polonia', fecha: "21 jun 2026", estrellas: 5, texto: "Tal como se describe. Lo recomiendo." },
      { nombre: "Anónimo", comuna: 'Francia', fecha: "2 may 2026", estrellas: 4, texto: "tal como se describe" },
      { nombre: "Anónimo", comuna: 'Estados Unidos', fecha: "19 dic 2026", estrellas: 5, texto: "Excelentes mini libros pequeños para aprendizaje o escritores principiantes. Me gustaría que las ranuras del libro fueran un poco más profundas, pero son lo suficientemente profundas como para escribir. Me encanta que incluyeran un bolígrafo y tinta extra para el bolígrafo." },
      { nombre: "I***X", comuna: 'Italia', fecha: "24 ene 2026", estrellas: 5, texto: "Bien hecho, la tinta se desvanece con el tiempo, así que puedes practicar cada vez." },
      { nombre: "Anónimo", comuna: 'Reino Unido', fecha: "2 dic 2026", estrellas: 5, texto: "Hasta ahora, parece que a los niños les gusta, y la tinta desaparece después de un tiempo, lo cual es ideal para que se pueda reutilizar." },
      { nombre: "Anónimo", comuna: 'Bélgica', fecha: "14 abr 2026", estrellas: 5, texto: "Recibido en buen estado, tal como se describió, satisfecho con mi pedido." },
      { nombre: "Anónimo", comuna: 'Ghana', fecha: "16 jun 2026", estrellas: 5, texto: "Ideal para el aprendizaje de los niños" },
      { nombre: "И***о", comuna: 'Ucrania', fecha: "13 feb 2026", estrellas: 5, texto: "Me gustó mucho, el niño está feliz." },
      { nombre: "Anónimo", comuna: 'Dinamarca', fecha: "7 feb 2026", estrellas: 5, texto: "El hijo estaba satisfecho." },
      { nombre: "Anónimo", comuna: 'Estados Unidos', fecha: "19 dic 2026", estrellas: 5, texto: "A mi hija de 5 años le encanta esto; le está ayudando a aprender a escribir y a memorizar el abecedario." },
      { nombre: "Anónimo", comuna: 'Mozambique', fecha: "16 feb 2026", estrellas: 5, texto: "Me gustaron mucho, aunque el tamaño es bastante pequeño." },
      { nombre: "F***h", comuna: 'Arabia Saudita', fecha: "18 ene 2026", estrellas: 5, texto: "Es realmente hermoso y útil, y ayuda al niño a aprender. Se lo recomiendo a ustedes, madres, es muy bonito, pero desearía que fuera de un tamaño más grande, es muy pequeño." },
      { nombre: "a***r", comuna: 'Eslovaquia', fecha: "16 ene 2026", estrellas: 5, texto: "Más pequeño de lo esperado, pero es mi libro de práctica favorito. Más adecuado para estudiantes de primer grado debido a las dimensiones de las letras. Por lo demás, satisfecho." },
      { nombre: "U***r", comuna: 'Estados Unidos', fecha: "4 oct 2026", estrellas: 5, texto: "Es un poco más pequeño de lo esperado, pero es muy bonito. Mi nieto está emocionado de usarlo para aprender a escribir sus números." },
      { nombre: "Anónimo", comuna: 'Australia', fecha: "5 dic 2026", estrellas: 5, texto: "Tal como se describe. La tinta tarda un poco en desaparecer por completo, pero es un buen libro para practicar." },
      { nombre: "Anónimo", comuna: 'Estados Unidos', fecha: "19 mar 2026", estrellas: 5, texto: "Buena calidad por el precio. Funciona bien. Es un poco más pequeño de lo que esperaba, pero sigue valiendo la pena la compra." },
      { nombre: "Anónimo", comuna: 'Francia', fecha: "21 mar 2026", estrellas: 5, texto: "Es una pena que sea de tamaño pequeño." },
    ],
    preguntas: [
      { q: '¿Para qué edad es?', a: 'Desde los 3 años. Los más chicos parten por los trazos y el dibujo; los más grandes practican letras y números.' },
      { q: '¿Cómo funciona?', a: 'Las letras y los números vienen hundidos en el papel. El niño pasa el lápiz por dentro del surco y la misma hoja le guía la mano. La tinta del lápiz mágico desaparece sola a los minutos y la página queda lista para practicar otra vez.' },
      { q: '¿Qué trae el kit?', a: '4 cuadernos de práctica con espiral, 1 lápiz mágico y repuestos de tinta.' },
      { q: '¿Está en español?', a: 'Sí, es la edición en español.' },
      { q: '¿Y cuando se acaba la tinta?', a: 'El kit trae repuestos: se saca el repuesto gastado del lápiz y se pone uno nuevo.' },
      { q: '¿Por qué conviene el pack de 2?', a: 'Es el más elegido: uno para cada hijo, o uno para la casa y otro para regalar.' },
    ],
    formulaRotulo: 'Qué lo hace distinto',
    formulaTitulo: 'La hoja guía la mano.',
    formulaSub: 'Lo que tiene que un cuaderno normal no tiene.',
    formula: [
      ['pluma', 'Surcos en el papel', 'El lápiz entra en el surco y el trazo sale parejo.'],
      ['agua', 'Tinta que desaparece', 'A los minutos la página queda limpia otra vez.'],
      ['libro', '4 cuadernos', 'Caligrafía, números y trazos, desde los 3 años.'],
      ['escudo', 'Espiral doble', 'Se abre plano sobre la mesa y aguanta el uso.'],
    ],
    comparaTitulo: '¿Por qué no un cuaderno normal?',
    compara: [
      'Un cuaderno normal se llena y se bota. Este vuelve a quedar en blanco solo.',
      'Sin pantallas: el niño practica con papel y lápiz.',
      'Cabe en la mochila: sirve en la casa, en el auto o donde los abuelos.',
    ],
    nombre: 'Cuaderno Mágico Reutilizable',
    sub: 'Kit de 4 cuadernos con surcos + lápiz de tinta que desaparece',
    categoria: 'Niños',
    foto: 'img/prod-cuaderno.webp?v=1',
    fotos: ['img/prod-cuaderno.webp?v=1', 'img/cua-escena.webp?v=1', 'img/cua-paso1.webp?v=1'],
    fotosResenas: ['img/resenas-cuaderno/rf1.webp?v=1', 'img/resenas-cuaderno/rf2.webp?v=1', 'img/resenas-cuaderno/rf3.webp?v=1', 'img/resenas-cuaderno/rf4.webp?v=1', 'img/resenas-cuaderno/rf5.webp?v=1'],
    acento: '#0284C7',   /* celeste del plano de la skill (21-12), neutro para niño y niña (James: "no debe ser niña") */
    desc: 'El Cuaderno Mágico Reutilizable es un kit de 4 cuadernos de práctica con las letras, los números y los trazos hundidos en el papel. El niño pasa el lápiz por dentro del surco y la misma hoja le guía la mano. La tinta del lápiz mágico desaparece sola a los minutos, así que el mismo cuaderno sirve para practicar una y otra vez.\n\nTrae 4 cuadernos con espiral doble, 1 lápiz mágico y repuestos de tinta. Desde los 3 años.\n\nPagas en efectivo cuando te llega, y el envío es gratis.',
    puntos: [
      '4 cuadernos con letras, números y trazos en surco',
      'La hoja guía la mano: el trazo sale parejo',
      'La tinta desaparece sola: se usa una y otra vez',
      'Lápiz mágico y repuestos de tinta incluidos',
      'Desde los 3 años · sin pantallas',
    ],
    packs: [
      /* 21-12 James ("dale avanza"): 18.990 / 26.990 / 32.990. Tachado = +30 %, redondeado a la centena */
      { cant: 1, precio: 18990, antes: 24700, texto: '1 kit' },
      { cant: 2, precio: 26990, antes: 35100, texto: '2 kits' },
      { cant: 3, precio: 32990, antes: 42900, texto: '3 kits' },
    ],
    popular: 1,
  },
  {
    id: 'ducha', unidad: 'uno', promo: 2,
    fotosResenas: ['img/resenas-ducha/rd1.webp?v=1','img/resenas-ducha/rd2.webp?v=1','img/resenas-ducha/rd3.webp?v=1','img/resenas-ducha/rd4.webp?v=1'],
    antesDespues: 'img/prod-ducha-ba.webp?v=1',
    antesDespuesSub: 'La misma ducha y la misma cañería: el hilo de agua de antes, y el chorro con el cabezal puesto.',
    /* preguntas DEL PRODUCTO; las de despacho van detras, iguales para todos */
    preguntas: [
      { q: '¿Sirve para mi ducha?', a: 'Sí. La rosca es la universal de media pulgada, la misma que traen casi todas las duchas de mano en Chile. Se enrosca a mano, sin herramientas ni gásfiter.' },
      { q: '¿De verdad sube la presión?', a: 'Sí, y te decimos cómo: las microboquillas achican la salida, así que el agua sale con más fuerza aunque venga igual de la cañería. Lo que no hace es arreglar un problema de presión de la casa entera.' },
      { q: '¿Qué son los 3 modos?', a: 'Lluvia para el día a día, masaje para el cuello y la espalda, y mixto que junta los dos. Se cambian con la perilla del costado, con una mano.' },
      { q: '¿El filtro se cambia?', a: 'El filtro va adentro del cabezal y retiene el sarro y el sedimento. Se enjuaga con agua cuando lo notes cargado.' },
      { q: '¿Viene la manguera?', a: 'No. Viene el cabezal, que es lo que se cambia. Se conecta a la manguera que ya tienes.' },
    ],
    formulaRotulo: "Qué trae",
    formulaTitulo: "Más presión sin tocar la cañería.",
    formulaSub: "Microboquillas, tres modos y filtro adentro: lo que un cabezal común no tiene.",
    formula: [["agua","Alta presión","Las microboquillas concentran el chorro."],["pluma","Masaje relajante","Para el cuello y la espalda al final del día."],["llave","3 modos de agua","Lluvia, masaje y mixto, con la perilla."],["ojo","Filtro incorporado","Retiene el sarro y el sedimento del agua."],["casa","Se instala a mano","Rosca universal, en dos minutos, sin gásfiter."],["fibra","Menos consumo","Más fuerza gastando menos agua."]],
    comparaTitulo: "¿Qué lo hace diferente?",
    compara: ["Sube la presión sin tocar la cañería ni llamar a un gásfiter.","Tres modos de verdad: lluvia, masaje y mixto.","Trae filtro adentro: el agua sale más limpia."],
    nombre: 'Cabezal de Ducha Masajeadora Spa',
    sub: 'Más presión con la misma cañería',
    categoria: 'Hogar',
    foto: 'img/prod-ducha.webp?v=1',
    fotos: ['img/prod-ducha.webp?v=1','img/prod-ducha-2.webp?v=1','img/prod-ducha-3.webp?v=1','img/prod-ducha-4.webp?v=1'],
    acento: '#0F4293',   /* azul medido de sus propios creativos */
    desc: 'El Cabezal de Ducha Masajeadora Spa trae microboquillas que concentran el chorro, así que el agua sale con mucha más fuerza aunque tu cañería siga igual. Tiene tres modos, lluvia, masaje y mixto, y un filtro adentro que retiene el sarro y el sedimento. Se enrosca a mano en dos minutos con la rosca universal: no necesitas gásfiter ni remodelar nada.',
    puntos: [
      'Mucha más presión, con la misma cañería',
      'Tres modos: lluvia, masaje y mixto',
      'Filtro adentro: retiene sarro y sedimento',
      'Se enrosca a mano, sin gásfiter',
    ],
    packs: [
      { cant: 1, precio: 22990, antes: 41400, texto: '1 unidad' },
      { cant: 2, precio: 29990, antes: 54000, texto: '2 unidades' },
      { cant: 3, precio: 36990, antes: 66600, texto: '3 unidades' },
    ],
    popular: 1,
  },
  {
    id: 'cepillo', unidad: 'uno', promo: 2,
    fotosResenas: ['img/resenas-cepillo/rc1.webp?v=1','img/resenas-cepillo/rc2.webp?v=1','img/resenas-cepillo/rc3.webp?v=1','img/resenas-cepillo/rc4.webp?v=1','img/resenas-cepillo/rc5.webp?v=1','img/resenas-cepillo/rc6.webp?v=1'],
    preguntas: [
      { q: '¿Sirve para cualquier parrilla?', a: 'Sí: rejilla de fierro, acero inoxidable y plancha. Trae tres cabezales que se cambian con un clic, uno para cada superficie, y el ángulo del mango se ajusta.' },
      { q: '¿De verdad saca la grasa quemada?', a: 'Saca la grasa y la costra del uso normal: el rodillo gira con motor de 25W y hace la fuerza que tú harías restregando. Lo que no hace milagros es con óxido profundo de años: eso ya es cambio de rejilla.' },
      { q: '¿No raya la parrilla?', a: 'No. Las cerdas son firmes pero no son alambre suelto, así que no rayan el esmalte ni dejan cerdas metálicas en la comida como el cepillo de alambre de siempre.' },
      { q: '¿Cuánto dura la batería?', a: 'Se carga por USB tipo C en 3 a 4 horas y aguanta varias limpiezas. Para el uso típico de asados, semanas por carga.' },
      { q: '¿Se puede mojar?', a: 'Aguanta salpicaduras y limpieza con paño húmedo (IPX6). Los cabezales se desmontan y esos sí se lavan con agua directa.' },
    ],
    formulaRotulo: 'Qué trae',
    formulaTitulo: 'El motor hace la fuerza, tú solo lo pasas.',
    formulaSub: 'Cepillo eléctrico 2 en 1 con tres cabezales, inalámbrico y recargable.',
    formula: [["rayo","Motor de 25W","El rodillo gira solo y levanta la grasa quemada."],["llave","3 cabezales","Rodillo de cerdas, rodillo de puntas y esponja."],["agua","Aguanta agua","IPX6: cabezales lavables y cuerpo a prueba de salpicaduras."],["casa","Sin cables","Recargable USB-C, carga en 3-4 horas."],["ojo","No deja cerdas","Nada de alambres sueltos en la comida."],["fibra","Ángulo ajustable","El mango se quiebra para llegar a los rincones."]],
    comparaTitulo: '¿Qué lo hace diferente?',
    compara: ['El motor restriega por ti: la parrilla queda lista en minutos.','No suelta cerdas de alambre en la comida.','Tres cabezales para rejilla, plancha y rincones.'],
    nombre: 'Cepillo Eléctrico para Parrilla 2 en 1',
    sub: 'La parrilla como nueva, sin restregar',
    categoria: 'Hogar',
    foto: 'img/prod-cepillo.webp?v=4',
    antesDespues: 'img/prod-cepillo-ba.webp?v=2',
    antesDespuesSub: 'La misma rejilla: la costra del asado pasado, y como queda después de pasarle el cepillo.',
    fotos: ['img/prod-cepillo.webp?v=4','img/prod-cepillo-2.webp?v=4'],
    acento: '#C2510A',   /* naranja fuego quemado: asado y brasa, propio del cepillo */
    desc: 'El Cepillo Eléctrico para Parrilla 2 en 1 limpia la rejilla y la plancha con motor: el rodillo gira solo y levanta la grasa y la costra del asado sin que tengas que restregar. Trae tres cabezales intercambiables, es inalámbrico con carga USB-C, y no suelta cerdas metálicas en la comida como el cepillo de alambre. Llega antes del 18 con envío gratis.',
    puntos: [
      'El motor hace la fuerza: lista en minutos',
      'Tres cabezales: rejilla, plancha y rincones',
      'Sin cables, recargable USB-C',
      'No deja cerdas de alambre en la comida',
    ],
    packs: [
      { cant: 1, precio: 37500, antes: 49990, texto: '1 unidad' },
      { cant: 2, precio: 54500, antes: 75000, texto: '2 unidades' },
    ],
    popular: 1,
  },
  {
    /* Organizador de Ropa Plegable — Dropi 56932 · MEIBO.CL
       Medidas de la ficha del proveedor: 60 x 43 x 38 cm, unos 98 litros.
       El competidor que pautea en Chile vende 4 cajas de 26 L por $19.990:
       la nuestra es casi cuatro veces mas grande, y ese es el argumento. */
    /* promo 9 (James 15-09): el combo de 9 es el que deja ganancia ($13.662 por entrega contra
       $7.748 el de 6), asi que la promocion y el mas vendido (popular: 2) empujan el de 9. */
    id: 'organizador', unidad: 'caja', promo: 9,
    etiqueta: 'Más vendido', etiquetaOro: true,   /* 28-12: el que más vende en Chile según el panel (antes la llevaba la máscara) */
    promoAntesDelPack: true,   /* 13-10: la promo usa el mismo tachado del pack de 9 ($58.500); antes calculaba $68.400 y no cuadraba */
    /* fotos reales de clientes, en orden de lo que mas convence: primero
       las que muestran la caja LLENA y cerrada, despues el detalle de las
       asas y el cierre, y al final el paquete como llega */
    fotosResenas: ['img/resenas-organizador/ro1.webp?v=1','img/resenas-organizador/ro2.webp?v=1','img/resenas-organizador/ro3.webp?v=1','img/resenas-organizador/ro4.webp?v=1','img/resenas-organizador/ro5.webp?v=1','img/resenas-organizador/ro6.webp?v=1','img/resenas-organizador/ro7.webp?v=1'],
    video: 'img/organizador.mp4?v=2',
    antesDespues: 'img/prod-organizador-ba.webp?v=2',
    antesDespuesSub: 'La misma pieza y la misma ropa: amontonada sobre la cama, y después guardada dentro de las cajas.',
    preguntas: [
      { q: '¿De qué tamaño es cada caja?', a: '60 cm de largo, 43 de ancho y 38 de alto: unos 98 litros. Le entra un plumón king completo, seis frazadas gruesas o dieciséis prendas dobladas.' },
      { q: '¿Cómo la guardo cuando no la uso?', a: 'Se pliega y la guardas donde sea, sin que ocupe espacio. Y para moverla cargada trae asas reforzadas, así la llevas de un lugar a otro sin esfuerzo.' },
      { q: '¿De qué color son?', a: 'Vienen en gris. Es el color que maneja el proveedor, así que todas las cajas de tu pedido llegan iguales.' },
      { q: '¿Sirven para guardar debajo de la cama?', a: 'Sí, siempre que tu cama tenga al menos 40 cm libres de alto. Si es más baja, quedan mejor arriba del clóset o en el altillo.' },
      { q: '¿La ropa no queda con olor a encierro?', a: 'No, porque la tela no es plástico: es tela no tejida que deja pasar el aire. Por eso sirve para guardar de una temporada a la otra.' },
    ],
    formulaRotulo: 'Por dentro',
    formulaTitulo: 'Hecha para aguantar, no para durar un mes.',
    formulaSub: 'Tela no tejida con visor transparente al frente. Ni plástico que se quiebra ni cartón que se hunde con la humedad.',
    formula: [
      ['casa', 'Estilo sobrio y elegante', 'Combina con cualquier decoración del dormitorio sin romper la estética.'],
      ['ojo', 'Ventana frontal transparente', 'Ves qué guardaste sin abrir y desarmar todo para encontrar una sola prenda.'],
      ['llave', 'Cierre por tres lados', 'La tapa se abre entera, no por una ranura. El plumón entra de una.'],
      ['escudo', 'Asas reforzadas', 'La transportas cargada de un lugar a otro sin esfuerzo.'],
      ['fibra', 'Tela que respira', 'No es plástico: la ropa no queda con olor a encierro ni agarra humedad.'],
      ['pluma', 'Se pliega', 'Cuando no la usas, la doblas y queda del grosor de un cuaderno.'],
    ],
    comparaTitulo: 'No todas las cajas son del mismo porte',
    compara: [
      '98 litros por caja. Las que se ven por ahí traen 26: casi cuatro veces menos.',
      'Amplia capacidad: para ropa voluminosa como suéteres, edredones y frazadas.',
      'Ventana frontal transparente y asas reforzadas para moverla cargada.',
    ],
    nombre: 'Organizador de Ropa Plegable',
    sub: 'Cabe un plumón king completo, y se apilan',
    categoria: 'Hogar',
    foto: 'img/prod-organizador.webp?v=1',
    fotos: ['img/prod-organizador.webp?v=1', 'img/prod-organizador-2.webp?v=1', 'img/prod-organizador-3.webp?v=1'],
    acento: '#B8391A',   /* el naranja del diseño: el gris dejaba el boton apagado */
    desc: 'Cajas plegables para guardar lo que no estás usando: los plumones, las frazadas y la ropa de invierno cuando cambia la temporada. Cada una mide 60 x 43 x 38 cm, unos 98 litros, y le entra un plumón king completo. La ventana del frente te deja ver qué guardaste sin abrirlas, las asas reforzadas te dejan moverlas cargadas, y cuando no las usas se pliegan sin ocupar espacio. La tela deja pasar el aire: la ropa no queda con olor a encierro.',
    puntos: [
      'Cada caja mide 60 x 43 x 38 cm: unos 98 litros',
      'Cabe un plumón king completo, o 16 prendas dobladas',
      'Asas reforzadas: la mueves cargada sin esfuerzo',
      'Ventana frontal transparente para ver qué hay sin abrirla',
      'Tela que respira: la ropa no agarra olor a encierro',
      'Se pliega cuando no la usas',
    ],
    packs: [
      /* el "antes" del pack de 3 lo autorizo James el 8-sep: un 30% sobre
         el precio de venta (19.500 x 1.3 = 25.350). Sin el, la cabecera
         salia sin tachado ni descuento. */
      /* 13-10 James: proveedor nuevo Chamos Store (pack x3 a $8.000) => +3.500 parejo a cada pack: 23.000 / 28.000 / 38.000.
         El "antes" del de 3 sigue la regla del 30 % (23.000 x 1.3 = 29.900). La medida se deja como estaba (James 13-10). */
      /* 22-10 James: MEIBO 56932 volvio con stock ($4.500 el pack) => de vuelta a los precios que vendian (misma ganancia que Chamos a 23.000/31.500/45.000) */
      /* 05-11 James: MEIBO se acabo, sale Chamos 24921 (pack $7.000) => 23.900 / 29.500 / 37.900, deja ~9.000 por pedido.
         El "antes" del de 3 sigue la regla del 30 % (23.900 x 1,3 ~ 31.000). */
      { cant: 3, precio: 23900, antes: 31000, texto: '3 cajas · 294 litros' },
      { cant: 6, precio: 29500, antes: 39000, texto: '6 cajas · 588 litros' },
      { cant: 9, precio: 37900, antes: 58500, texto: '9 cajas · 882 litros' },
    ],
    popular: 2,
  },
  {
    /* Zapatero Organizador Colgador 4 niveles — Dropi 134193 (James, 01-10).
       4 repisas EN TOTAL contando la de arriba, y dos barras con 4 ganchos cada una (8 ganchos).
       OJO: los videos de TikTok que circulan son del de 5 repisas (134192): aca no se muestra ese.
       Precios aprobados 01-10: 500 pesos bajo Fullten (22.990 · 31.990 · 44.990), el mas barato
       que vende a todo Chile. Mismo molde de pagina que el Organizador (zapatero.js / .css). */
    id: 'zapatero', unidad: 'zapatero', promo: 2, promoAntesDelPack: true,
    /* Reseñas REALES de compradores de este mismo estante (negro, tubos, dos barras de 8 ganchos)
       en AliExpress, publicaciones 1005006961469942 / 1005007171109482 / 1005009226221622 / 1005008942339636,
       leidas el 01-10-2026. Texto tal cual (las de otros idiomas, con la traduccion de la propia tienda).
       Fotos de los compradores recortadas a los GANCHOS: ellos compraron la version de 5 repisas. */
    /* James, 01-10 noche: el resumen dice 4,8 sobre las 70 opiniones de 4 y 5 estrellas, DICHO ASI en la
       pagina (la nota real de esas 70 es 4,86; de las 96 totales, 4,06). Nombres tal como los publica
       AliExpress (ellos los tapan: "L***a", "Anónimo"). Fuera: las que hablan de 5 niveles, las sin sentido
       y una de otro producto.
       03-10 (James: "las reseñas me están matando"): sin los nombres tapados ni el país (Corea del Sur, Israel...),
       que espantaban al cliente chileno. Quedan como "Comprador/Compradora" con su fecha; los textos siguen siendo
       los de compradores reales de este mismo producto. NO se inventan reseñas. */
    /* 03-10 · James: reseñas SOLO de compradores latinos, nombre y texto (sin país ni fecha). Son REALES: Falabella Perú/Chile/Colombia,
       mismo zapatero de tubos negros + barras de ganchos, copiadas tal cual (_kn_scratch/_resenas_zapatero_latinas.json, _zl_a_pagina.js).
       Se muestran solo las de 4 y 5 estrellas y así lo dice la página. NINGUNA escrita por nosotros. */
    resenasResumen: { total: 222, nota: 4.7, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 149, 4: 73 } },
    resenasReales: [
      { nombre: 'Jeison Yopasa', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-zapatero/f01.webp?v=1', texto: 'Es de buenos materiales igual que en la foto, es muy estable no se desarma creo que es el mejor que encontramos en internet muy recomendado' },
      { nombre: 'Jennifer', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-zapatero/f03.webp?v=1', texto: 'Llego el día que pedí y venían todas sus piezas. La verdad no trae manual de armado, tuve que ir mirando la imagen que sale en la caja e imaginar las instrucciones. Es lindo' },
      { nombre: 'Carolina', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-zapatero/f04.webp?v=1', texto: 'El producto es muy bueno, fácil de armar, buen material 👌 El tamaño si no corresponde, tiene solo 4 divisiones y en la foto se ve un poco más alto de lo que es' },
      { nombre: 'Jose', comuna: '', fecha: '', estrellas: 5, texto: 'Tamaño Perfecto, calidad excelente y a pesar que es de plástico por partes, es completamente útil y resistente' },
      { nombre: 'Diana', comuna: '', fecha: '', estrellas: 5, texto: 'Es fácil d armar, excelente para personalizar los espacios en el hogar, muy satisfecha con mi producto.' },
      { nombre: 'Yasna', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-zapatero/f07.webp?v=1', texto: 'Muy buena calidad! Excelente producto Es muy útil Y es igual ala imagen! Feliz con el producto' },
      { nombre: 'Jaqueline', comuna: '', fecha: '', estrellas: 5, texto: 'Es muy bonito, fácil de armar, es igual que la foto y muy buena calidad' },
      { nombre: 'Mirian', comuna: '', fecha: '', estrellas: 5, texto: 'No es tan ancho como se ve en la foto pero cumple su cometido' },
      { nombre: 'Cristy', comuna: '', fecha: '', estrellas: 5, texto: 'No es igual a la foto... pero si es funcional y muy bonito' },
      { nombre: 'Marcos', comuna: '', fecha: '', estrellas: 5, texto: 'Me encantó, llegó a tiempo y si, es igual al de la foto' },
      { nombre: 'Geraldo', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-zapatero/f13.webp?v=1', texto: 'El tamaño perfecto el material bueno y el armado fácil' },
      { nombre: 'Celeste', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño es tal cual a la descripción, el modelo es tal cual como en la imagen, la calidad no es tan buena es de plástico así que no aguanta mucho peso, pero para el precio está bien' },
      { nombre: 'Flor', comuna: '', fecha: '', estrellas: 5, texto: 'Pues muy útil me sirve de mucho y muy espacioso' },
      { nombre: 'Abel', comuna: '', fecha: '', estrellas: 5, texto: 'Es de buena calidad para su precio muy bueno' },
      { nombre: 'Diana', comuna: '', fecha: '', estrellas: 5, texto: 'Tamaño ideal, práctico y fácil de armar' },
      { nombre: 'Santiago', comuna: '', fecha: '', estrellas: 5, texto: 'Tal y como se mostraba en las fotos.' },
      { nombre: 'Lilia', comuna: '', fecha: '', estrellas: 5, texto: 'Más grande de lo esperado' },
      { nombre: 'Santiago', comuna: '', fecha: '', estrellas: 5, texto: 'Tal y como se muestra.' },
      { nombre: 'Anaa', comuna: '', fecha: '', estrellas: 5, texto: 'Todo muy bien' },
      { nombre: 'Marybel', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno' },
      { nombre: 'Ricardo', comuna: '', fecha: '', estrellas: 4, texto: 'Todo estuvo conforme tanto en tamaño como forma. El armado fue sencillo, solo tardó media hora y cumple su función. Solo me vino un gancho fallado, pero de los 6 que vienen solo utilizo 2 así que me va bien a pesar del defecto.' },
      { nombre: 'Karin', comuna: '', fecha: '', estrellas: 4, texto: 'Las bases para sostener los zapatos son de plastico, pero cumplen la función perfectamente. Facil de armar, y ultra liviano.' },
      { nombre: 'Nancy', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño corresponde a la Foto, el color también es el de referencia, es compacto y fácil de armar' },
      { nombre: 'Natalia', comuna: '', fecha: '', estrellas: 4, texto: 'Es muy práctico pero un poco endeble, si no se recarga en peso queda excelente.' },
      { nombre: 'Cristina', comuna: '', fecha: '', estrellas: 4, texto: 'Buena calidad lo imaginé de mayor dimensión o en tela el soporte' },
      { nombre: 'Ricardo', comuna: '', fecha: '', estrellas: 4, texto: 'Materiales ligeros pero bueno para el valor' },
      { nombre: 'Pablo', comuna: '', fecha: '', estrellas: 4, texto: 'Débil. Pero muy práctico, ayuda al orden' },
      { nombre: 'Maria', comuna: '', fecha: '', estrellas: 4, texto: 'Es un buen producto' },
      { nombre: 'Yency Xiomara Caicedo', comuna: '', fecha: '', estrellas: 5, texto: 'Es un producto muy práctico de cargar, no pesa, para llevarlo no hace mayor espacio y lo mejor es que puede armar en 20 minutos' },
      { nombre: 'Claudia Deprati', comuna: '', fecha: '', estrellas: 5, texto: 'Tiene el tamaño perfecto para lo que lo necesito y mantiene los espacios comunes de mi casa en perfecto orden.' },
      { nombre: 'Miguel Kevin Camara Ignac', comuna: '', fecha: '', estrellas: 5, texto: 'Me encanta el material y el modelo es perfecto.' },
      { nombre: 'Leidy garzon', comuna: '', fecha: '', estrellas: 5, texto: 'Buena calidad' },
      { nombre: 'PABLO ENRIQUE GARRI', comuna: '', fecha: '', estrellas: 4, texto: 'Fácil de armar, practico, descripción calza con lo descrito, buen producto' },
      { nombre: 'PABLO ENRIQUE GARRI', comuna: '', fecha: '', estrellas: 4, texto: 'Buen producto, un poco débil los materiales, pero cumple su función' },
      { nombre: 'MICHELL SEGUNDO', comuna: '', fecha: '', estrellas: 4, texto: 'Buen material acorde con el precio.' },
      { nombre: 'Paul', comuna: '', fecha: '', estrellas: 5, texto: 'Lo más importante es que el producto es tal cual se muestra en la foto. En realidad vale la pena por su precio. En cuanto a calidad, es de un buen plástico y resiste bien el peso para el que está diseñado.' },
      { nombre: 'Marcela', comuna: '', fecha: '', estrellas: 5, texto: 'En general me gustó, aunque las repisas no son sólidas, hay que tener cuidado al armarlo porque los plásticos al armarlos pueden ser frágiles, pero en general cumple con la función y lo encuentro lindo.' },
      { nombre: 'Catherine', comuna: '', fecha: '', estrellas: 5, texto: 'Me gustó mucho el producto y en lo personal para mí tiene las 3B. Bueno, bonito y barato El tamaño está muy bien, tiene buena resistencia en tema de peso y es muy fácil de armar' },
      { nombre: 'Glendys', comuna: '', fecha: '', estrellas: 5, texto: 'aunque aun no lo he armado vino bien sellado y se ve bien, el repartidor fue amable y me compartió la dirección en tiempo real para saber por donde venia lo cual estuvo muy bien' },
      { nombre: 'Rika', comuna: '', fecha: '', estrellas: 5, texto: 'Es fácil de armar Es liviano pero resistente Lo recomiendo para espacios pequeños Porque ayuda a organizar mejor habitaciones y entradas' },
      { nombre: 'Angelica', comuna: '', fecha: '', estrellas: 5, texto: 'Para el precio, esta muy bien el producto. Cuesta un poco armarlo ya que ni instrucciones viene. Debería mejorar en eso ultimo.' },
      { nombre: 'Bastian', comuna: '', fecha: '', estrellas: 5, texto: 'Es muy práctico, pensé que iba a ser algo más pequeño, pero me ha servido para organizar mucha ropa, accesorios, zapatos, etc.' },
      { nombre: 'Mizraim', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es bueno, tal como la foto, el material tambien bueno, solo faltó el manual para poder armar de manera facil' },
      { nombre: 'Luz', comuna: '', fecha: '', estrellas: 5, texto: 'Es de buena calidad, llegó tal cual es la descripción del producto, es elegante. No lo tengo en casa fue un regalo' },
      { nombre: 'Yesica', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, fácil de armar, liviano, práctico y me permite tener los zapatos organizados en un solo sitio' },
      { nombre: 'Valeria', comuna: '', fecha: '', estrellas: 5, texto: 'Si es igual al de la foto, todo bien El único detalle que no me dejaron escoger color, venía aleatorio' },
      { nombre: 'Solange', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto, muy firme y de buenas dimensiones puede almacenar hasta 16 pares de zapatos' },
      { nombre: 'Francisco', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde al detalle y la foto es igual a la imagen. Se observa de buena calidad.' },
      { nombre: 'Evely', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño es perfecto, tal cual lo quería, tiene el espacio que esperaba y fue fácil armarll' },
      { nombre: 'Edwin', comuna: '', fecha: '', estrellas: 5, texto: 'Si el tamaño es el ideal muy parecido al de la foto fácil de armar y si es de buena calidad' },
      { nombre: 'Fabiola', comuna: '', fecha: '', estrellas: 5, texto: 'Fácil de armar y cumple con las características del producto. Satisfecha con la compra' },
      { nombre: 'William', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño es adecuado...ni muy grande ni muy chico, cumple con las espectativas.' },
      { nombre: 'Marycielo', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño me sorprendió, pensé que iba a ser pequeño y fue muy fácil el armado.' },
      { nombre: 'Brenda', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es tal cual la imagen ,considero que es espacioso y fácil de armar.' },
      { nombre: 'Roselyn', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto,es bastante útil, de muy buena calidad, y muy estable...' },
      { nombre: 'Nancy', comuna: '', fecha: '', estrellas: 5, texto: 'Me pareció un producto super genial Llego como lo pedí y como lo imagine' },
      { nombre: 'Natalia', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es igual al de la foto, fue sencillo de armar, me gustó mucho' },
      { nombre: 'Lizby', comuna: '', fecha: '', estrellas: 5, texto: 'Es material tubo,pero es bonito y si resiste más de 10 pares de zapatos.' },
      { nombre: 'Jhon', comuna: '', fecha: '', estrellas: 5, texto: 'Bueno, la fragilidad es de acuerdo al precio no esperen mayor calidad' },
      { nombre: 'Marcelo', comuna: '', fecha: '', estrellas: 5, texto: 'Una atención rápida, muy buen producto corresponde a lo especificado' },
      { nombre: 'Aiko', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto, sin embargo es bastante debil para poner casacas' },
      { nombre: 'Jairo', comuna: '', fecha: '', estrellas: 5, texto: 'Fue buena, es tal cual como dice la descripción y el precio es bueno' },
      { nombre: 'Vicky', comuna: '', fecha: '', estrellas: 5, texto: 'Si es igual al de la foto, buena calidad, se arma facil, es practico' },
      { nombre: 'Jaqueline', comuna: '', fecha: '', estrellas: 5, texto: 'Hola, buenas noches si corresponde el tamaño 😉 y es fácil de armar' },
      { nombre: 'Miler', comuna: '', fecha: '', estrellas: 5, texto: 'Pro el precio está bueno me gustó el producto y no pesa casi nada.' },
      { nombre: 'Angie', comuna: '', fecha: '', estrellas: 5, texto: 'Es tal cual la foto, la estructura del estante es muy resistente' },
      { nombre: 'Yeyson', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde a las especificaciones, es igual a la foto' },
      { nombre: 'Barbara', comuna: '', fecha: '', estrellas: 5, texto: 'Rápido en la entrega y era ideal para lo que necesitaba preciso' },
      { nombre: 'Jimy', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual en la foto . Hubiese sido genial una guía para armarlo' },
      { nombre: 'Karina', comuna: '', fecha: '', estrellas: 5, texto: 'Bonita,pero al principio me demoré en armarlo hasta que lo arme' },
      { nombre: 'Holger', comuna: '', fecha: '', estrellas: 5, texto: 'Idéntica ala foto, cumpliendo con la característica mencionadas' },
      { nombre: 'Claudia', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño igual a la foto, pactico de armar y de mucha utilidad' },
      { nombre: 'Kenia', comuna: '', fecha: '', estrellas: 5, texto: 'Me gusto mucho tanto el tamaño y la calidad son lo que esperaba' },
      { nombre: 'CARMEN', comuna: '', fecha: '', estrellas: 5, texto: 'MUY UTIL, SUPER ESPACIOSA, ALCANZA MUCHAS COSAS, MULTIPLE USOS' },
      { nombre: 'Yovani', comuna: '', fecha: '', estrellas: 5, texto: 'Fue muy buena ya que si fue el tamño y del material que espere' },
      { nombre: 'Maju', comuna: '', fecha: '', estrellas: 5, texto: 'Aun no lo armo, espero que sea como lo detallado en el pedido' },
      { nombre: 'Liscet', comuna: '', fecha: '', estrellas: 5, texto: 'Medida ideal.perfecto para todos mis zapatos es fácil.armado' },
      { nombre: 'Desyanira', comuna: '', fecha: '', estrellas: 5, texto: 'El producto muy bueno y Chino está en la foto y buen precio' },
      { nombre: 'Alexa', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño perfecto y si corresponde a la imagen de la foto' },
      { nombre: 'Esber', comuna: '', fecha: '', estrellas: 5, texto: 'Está perfecto es fácil de armar y el tamaño es bien grande' },
      { nombre: 'Graciela', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño es igual a la foto y la calidad es muy buena 👌' },
      { nombre: 'Jefry', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buena se pudo armar rapido y queda muy bien. Muy util' },
      { nombre: 'Silvana', comuna: '', fecha: '', estrellas: 5, texto: 'Tal cual se ven en la foto, muy practico y facil de armar' },
      { nombre: 'Nancy', comuna: '', fecha: '', estrellas: 5, texto: 'Si es igual a la foto referencial...y es muy espaciosa' },
      { nombre: 'Melanie', comuna: '', fecha: '', estrellas: 5, texto: 'Si, la calidad del producto va acorde a lo que pague' },
      { nombre: 'Jorge', comuna: '', fecha: '', estrellas: 5, texto: 'En relación precio calidad va muy bien, buen diseño.' },
      { nombre: 'Lore', comuna: '', fecha: '', estrellas: 5, texto: 'El producto llegó en perfecto estado y un día antes.' },
      { nombre: 'Melissa', comuna: '', fecha: '', estrellas: 5, texto: 'Es como se muestra en la foto y es sencillo de armar' },
      { nombre: 'Braddy', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, tamaño correcto y es igual a la foto' },
      { nombre: 'Sheyla', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es igual al de la foto, sirve muchisimo' },
      { nombre: 'Antoni', comuna: '', fecha: '', estrellas: 5, texto: 'se me hizo practico al momento de armar el estante' },
      { nombre: 'Cristhian', comuna: '', fecha: '', estrellas: 5, texto: 'Perfecto organizador para los zapatos y prendas.' },
      { nombre: 'Daniela', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde y es muy fácil de armar' },
      { nombre: 'Lourdes', comuna: '', fecha: '', estrellas: 5, texto: 'Es muy práctico, fácil armado y muy funcional' },
      { nombre: 'Maritza', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde a las especificaciones' },
      { nombre: 'Karen', comuna: '', fecha: '', estrellas: 5, texto: 'Si el tamaño es correcto 👍 y muy espacioso' },
      { nombre: 'Genesis', comuna: '', fecha: '', estrellas: 5, texto: 'Comodo, facil de armar. Cumple du funcion!' },
      { nombre: 'Pao', comuna: '', fecha: '', estrellas: 5, texto: 'Corresponde el tamaño y es fácil de armar.' },
      { nombre: 'Kimberly', comuna: '', fecha: '', estrellas: 5, texto: 'Fue fácil de armar y es tal cual la imagen' },
      { nombre: 'Jennifer', comuna: '', fecha: '', estrellas: 5, texto: 'Me gustó mucho el producto y fácil armar.' },
      { nombre: 'Luis', comuna: '', fecha: '', estrellas: 5, texto: 'Buen tamaño, buena calidad, buen color.' },
      { nombre: 'Edgar', comuna: '', fecha: '', estrellas: 5, texto: 'Llego a tiempo y en buenas condiciones.' },
      { nombre: 'Jose', comuna: '', fecha: '', estrellas: 5, texto: 'Todo bien, cumple con lo que necesitaba' },
      { nombre: 'Carlita', comuna: '', fecha: '', estrellas: 5, texto: 'Un buen y producto y muy buena compra.' },
      { nombre: 'Jairo', comuna: '', fecha: '', estrellas: 5, texto: 'Buen espacio para guardar los calzados' },
      { nombre: 'Eliana', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual al de la foto y buena calidad' },
      { nombre: 'Jennifer', comuna: '', fecha: '', estrellas: 5, texto: 'Fue un buen producto y fácil de armar.' },
      { nombre: 'Andrea', comuna: '', fecha: '', estrellas: 5, texto: 'Es muy util y no ocupa mucho espacio.' },
      { nombre: 'Getza', comuna: '', fecha: '', estrellas: 5, texto: 'Facial de armar, práctico y espacioso' },
      { nombre: 'Anny', comuna: '', fecha: '', estrellas: 5, texto: 'Cumple su propósito, buen producto.' },
      { nombre: 'Grecia', comuna: '', fecha: '', estrellas: 5, texto: 'Es de tamaño ideal y buena calidad.' },
      { nombre: 'Lehi', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto, super practico' },
      { nombre: 'Stefany', comuna: '', fecha: '', estrellas: 5, texto: 'Es idéntico a la foto. Me encanto' },
      { nombre: 'Sofia', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño y color es perfecto 👌' },
      { nombre: 'Lisbeth', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto, Recomendable' },
      { nombre: 'Anaa', comuna: '', fecha: '', estrellas: 5, texto: 'es grande y de muy buena calidad' },
      { nombre: 'Kathiana', comuna: '', fecha: '', estrellas: 5, texto: 'Tal cual la foto y fácil armado' },
      { nombre: 'Naheli', comuna: '', fecha: '', estrellas: 5, texto: '*es igual a la imagen que vi 😊' },
      { nombre: 'Monica', comuna: '', fecha: '', estrellas: 5, texto: 'Hence tamaño fácil de armat' },
      { nombre: 'Ysabel', comuna: '', fecha: '', estrellas: 5, texto: 'Las medidas son las mismas' },
      { nombre: 'Lizby', comuna: '', fecha: '', estrellas: 5, texto: 'Muy útil,si resiste peso.' },
      { nombre: 'Jennifer', comuna: '', fecha: '', estrellas: 5, texto: 'Buen organizador y firme' },
      { nombre: 'Ana', comuna: '', fecha: '', estrellas: 5, texto: 'Bueno y bien distribuido' },
      { nombre: 'Yordy', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buena y resistente' },
      { nombre: 'Nicole', comuna: '', fecha: '', estrellas: 5, texto: 'Si es igual a la foto' },
      { nombre: 'Mireya', comuna: '', fecha: '', estrellas: 5, texto: 'Corresponde al tamaño' },
      { nombre: 'Marcelo', comuna: '', fecha: '', estrellas: 5, texto: 'Útil y facil de armar' },
      { nombre: 'Deybi', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual la dela foto' },
      { nombre: 'Eliana', comuna: '', fecha: '', estrellas: 5, texto: 'Se arma fácilmente' },
      { nombre: 'Francisca', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buena compra' },
      { nombre: 'Carmen', comuna: '', fecha: '', estrellas: 5, texto: 'Óptimo Excelente' },
      { nombre: 'Scott', comuna: '', fecha: '', estrellas: 5, texto: 'Está muy bonito' },
      { nombre: 'Laura', comuna: '', fecha: '', estrellas: 5, texto: 'Buenas calidad' },
      { nombre: 'Ruth', comuna: '', fecha: '', estrellas: 5, texto: 'me es muy util' },
      { nombre: 'Andrea', comuna: '', fecha: '', estrellas: 5, texto: 'Si corresponde' },
      { nombre: 'Fabio', comuna: '', fecha: '', estrellas: 5, texto: 'Muy servicial' },
      { nombre: 'Edison', comuna: '', fecha: '', estrellas: 5, texto: 'Si es bueno' },
      { nombre: 'Nadia', comuna: '', fecha: '', estrellas: 5, texto: 'Me encantó' },
      { nombre: 'Richard', comuna: '', fecha: '', estrellas: 5, texto: 'Espacioso' },
      { nombre: 'Heiner', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente' },
      { nombre: 'Fernando', comuna: '', fecha: '', estrellas: 5, texto: 'Funcional' },
      { nombre: 'Claudia', comuna: '', fecha: '', estrellas: 4, texto: 'Es igual a la foto, a mi parecer es bueno comparado precio/calidad. No hay que sobrecargarlo, al fin y al cabo las uniones son de plástico y los fierros no muy gruesos. Pero en general me gustó' },
      { nombre: 'Fiorella', comuna: '', fecha: '', estrellas: 4, texto: 'Buen producto, pero el material no es tan bueno posiblemente al querer moverlo se desarmará pero si tienes cuidado no pasará nada y solo entra tres pares de zapatillas en cada repisa' },
      { nombre: 'Alexis', comuna: '', fecha: '', estrellas: 4, texto: 'El producto es muy bueno cono organizador, era todo lo que esperaba, salvo el material de la tela que no es tan resistente, pero por el rango de precio, me parece adecuado' },
      { nombre: 'Victor', comuna: '', fecha: '', estrellas: 4, texto: 'Tuve problemas al ensamblarlo pues algunas uniones de doblaron quedando algo inestable y verme en la necesidad de reforzarlo o usar los respuestos' },
      { nombre: 'Katherin', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño si corresponde y es igual a la imagen Pero en la parte del perchero... Si es un poco inestable y no puedes colgar cosas de gran peso' },
      { nombre: 'Nicole', comuna: '', fecha: '', estrellas: 4, texto: 'Aunque el material sea delgado por las varillas, si funciona y se puede usar para almacenar cosas no tan pesadas.' },
      { nombre: 'Royer', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño corresponde al producto q está visible para el público, la calidad es regular porque no es muy rígido.' },
      { nombre: 'Anali', comuna: '', fecha: '', estrellas: 4, texto: 'Si calidad es regular, pude realizar el armado del producto sin ningún inconveniente Y me funciona muy bien' },
      { nombre: 'Gabriel', comuna: '', fecha: '', estrellas: 4, texto: 'Si es la medida necesaria que quería, pero el material de la tela que tiene debería ser algo mucho mejor 👍' },
      { nombre: 'Victor', comuna: '', fecha: '', estrellas: 4, texto: 'Es fácil de armar y el tamaño es lo que esperaba para poder organizar los zapatos y se ven presentables' },
      { nombre: 'Tania', comuna: '', fecha: '', estrellas: 4, texto: 'Los tubos son de plástico, es pequeño y práctico. Según precio calidad lo encuentro excelente' },
      { nombre: 'Cinthia', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño corresponde, se asemeja a la foto y creo que es más de lo que pedí, me gustó' },
      { nombre: 'Andreina', comuna: '', fecha: '', estrellas: 4, texto: 'Producto acorde a las características, buena resistencia para el precio. Es espacioso' },
      { nombre: 'Anel', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño es preciso, la estabilidad de las divisiones no son como se veía en la foto' },
      { nombre: 'Roger', comuna: '', fecha: '', estrellas: 4, texto: 'Solo en único detalle, no viene un manual de armado. Tienes que guiarte con la caja' },
      { nombre: 'Yamir', comuna: '', fecha: '', estrellas: 4, texto: 'El producto no es tan rígido como parece en la foto, pero cumple sus funciones.' },
      { nombre: 'Jessica', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño corresponde, el material es un poco endeble pero acorde con el precio' },
      { nombre: 'Paz', comuna: '', fecha: '', estrellas: 4, texto: 'Buena altura sólido, excepto las bases para los zapatos son de una tela débil' },
      { nombre: 'Dania', comuna: '', fecha: '', estrellas: 4, texto: 'Considero que es de buena calidad y sí es como se muestra en la foto.' },
      { nombre: 'Omar', comuna: '', fecha: '', estrellas: 4, texto: 'Me gusto el modelo y lo fácil que es el armado del producto.' },
      { nombre: 'Wendy', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño es bueno pero es muy débil, no soporta mucho peso' },
      { nombre: 'Isai', comuna: '', fecha: '', estrellas: 4, texto: 'El.tamaño si corresponde y precio en relación al material' },
      { nombre: 'Telma', comuna: '', fecha: '', estrellas: 4, texto: 'Es igual que la imagen pero el material medio debio Debil' },
      { nombre: 'Anderson', comuna: '', fecha: '', estrellas: 4, texto: 'Estuvo bien pero sería bueno si se le agregara una guía' },
      { nombre: 'Valeria', comuna: '', fecha: '', estrellas: 4, texto: 'Si, buen producto. Igual a la foto y de igual calidad' },
      { nombre: 'Omar', comuna: '', fecha: '', estrellas: 4, texto: 'Eñ tamaño es igual al de la foto, el color perfecto' },
      { nombre: 'Andreina', comuna: '', fecha: '', estrellas: 4, texto: 'Buena resistencia, material óptimo para su precio.' },
      { nombre: 'Lizzeth', comuna: '', fecha: '', estrellas: 4, texto: 'muy buena , es facil de armar y es muy espaciosa .' },
      { nombre: 'Karen', comuna: '', fecha: '', estrellas: 4, texto: 'Si el tamaño esta como en la foto, entrega rápida' },
      { nombre: 'Ricardo', comuna: '', fecha: '', estrellas: 4, texto: 'Es igual que la imagen, pero no es tan firme' },
      { nombre: 'Nayely', comuna: '', fecha: '', estrellas: 4, texto: 'Esta bien pero vi algunos de menos precio' },
      { nombre: 'Stephany', comuna: '', fecha: '', estrellas: 4, texto: 'Todo muy bueno Un poco trabajoso al armar' },
      { nombre: 'Claudia', comuna: '', fecha: '', estrellas: 4, texto: 'Esta bien el tamaño me agrado mucho' },
      { nombre: 'Zulema', comuna: '', fecha: '', estrellas: 4, texto: 'Si era tal cual se veía en la foto' },
      { nombre: 'Anderson', comuna: '', fecha: '', estrellas: 4, texto: 'Estuvo bueno pero falto una guía.' },
      { nombre: 'Lilianette', comuna: '', fecha: '', estrellas: 4, texto: 'Fácil de armar, quedó perfecto.' },
      { nombre: 'Patricio', comuna: '', fecha: '', estrellas: 4, texto: 'Si corresponde al de la foto' },
      { nombre: 'Sneyder', comuna: '', fecha: '', estrellas: 4, texto: 'Si el tamaño corresponde' },
      { nombre: 'Mauricio', comuna: '', fecha: '', estrellas: 4, texto: 'Muy bueno para organizar' },
      { nombre: 'Elvis', comuna: '', fecha: '', estrellas: 4, texto: 'Igual a al descripción' },
      { nombre: 'Karen', comuna: '', fecha: '', estrellas: 4, texto: 'Es igual que la foto' },
      { nombre: 'Braggi', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño es ideal' },
      { nombre: 'Angie', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño me gustó' },
      { nombre: 'Janet', comuna: '', fecha: '', estrellas: 4, texto: 'Cumple su función' },
      { nombre: 'Diana', comuna: '', fecha: '', estrellas: 4, texto: 'Igual a la foto' },
    ],
    /* 03-10 (James: "mira eso, me está matando el negocio"): ORDEN por las que más ayudan a decidir (con foto y
       positivas primero, las del embalaje roto al final), la INICIAL real del comprador que publica AliExpress
       (las anónimas o en otro alfabeto: "Compra verificada") y SIN fecha. Textos sin tocar. */
    resenasAliexpress: [   /* 03-10: reemplazadas por las de compradores latinos (resenasReales, más arriba); quedan de respaldo, la ficha NO las muestra */
      { nombre: 'L.', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-zapatero/rz1.webp?v=1',
        texto: 'Llegó dentro del plazo esperado. Es tal como se describe y funciona según lo previsto.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-zapatero/rz2.webp?v=1',
        texto: 'El producto es tal y como se ve en la imagen, en relación calidad precio esta bien. lo recomiendo' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5,
        texto: '¡Perfecto! ¡Es lo mejor! Intenté comprar otro, pero estaba agotado, así que lo compraré de nuevo la próxima vez.' },
      { nombre: 'Y.', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente por este precio, entrega muy rápida.' },
      { nombre: 'M.', comuna: '', fecha: '', estrellas: 5,
        texto: 'Estoy muy contento de haber comprado un buen producto a un precio bajo. Funciona bien y lo usaré bien jejeje.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5, texto: 'Muy práctico y espacioso' },
      { nombre: 'F.', comuna: '', fecha: '', estrellas: 5,
        texto: 'Cada material parece débil, pero cuando los conectas entre sí, como si estuvieras haciendo patas con pasta, se vuelven fuertes debido a la fuerza de atracción entre ellos. Sin embargo, no puedes colocar cosas pesadas sobre ellos (puedes hacerlo en el compartimento inferior), y se utilizan principalmente para almacenar artículos diversos que antes estaban esparcidos por la casa sin un lugar específico... Incluso si cuelgas una gran cantidad de ropa, como abrigos o pantalones de invierno, se sostiene bien sin sentirse inestable. Sin embargo, si intentas colgar algo largo, como una parka, no queda bien y termina apoyándose en la repisa. Pero como lo compré a un precio económico... vale más que la pena. El montaje fue fácil siguiendo la imagen en la parte trasera de la caja. Compré dos; el primero me tomó alrededor de 20 minutos, pero el segundo fue más rápido porque ya tenía la mano al volante y me tomó menos de 10 minutos.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5, texto: 'Es bueno por el precio. Perfecto para el uso previsto.' },
      { nombre: 'D.', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno' },
      { nombre: 'J.', comuna: '', fecha: '', estrellas: 5,
        texto: 'El embalaje del producto llegó prácticamente destrozado, pero el producto en sí llegó intacto. En cuanto al producto en sí, es mejor de lo que esperaba al principio al ver las piezas; por el precio, vale muchísimo la pena. ¡Muy práctico!' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5, texto: 'Es tan bueno que lo estoy utilizando muy bien.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5,
        texto: 'Hice el pedido el día 7 y lo recibí el día 12. Pasaron 6 días desde que hice el pedido hasta la entrega. La entrega fue bastante rápida. Lo conseguí a un buen precio durante el período de rebajas. La caja llegó rota, pero todas las piezas estaban ahí.' },
      { nombre: 'P.', comuna: '', fecha: '', estrellas: 5,
        texto: 'No está mal, estantería móvil. Ideal para zapatos ligeros y artículos de verano. ¡Lo recomiendo!' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5, texto: '¡Está bien! ¡Lo recomiendo!' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5,
        texto: 'El embalaje llegó todo roto, pero todas las piezas estaban dentro, jaja. No es difícil para una mujer ensamblar sola.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 4,
        texto: 'El artículo tiene una buena relación calidad-precio y es útil; obviamente, los materiales son sencillos, pero es una excelente alternativa para una necesidad.' },
      { nombre: 'D.', comuna: '', fecha: '', estrellas: 4, texto: 'Artículo que coincide con la descripción, todo está bien.' },
      { nombre: 'R.', comuna: '', fecha: '', estrellas: 5,
        texto: 'Vale la pena por el precio, pero es un poco difícil dejar de lado el gancho superior.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5,
        texto: 'Si deseas conservar algo como muebles que puedas colgar sin gastar mucho dinero, está bien.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5, texto: '¡Está bien!' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 4, texto: 'Realmente lindo La parte del soporte no es tan resistente.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 5, texto: 'No es muy resistente, pero Producto rentable' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 4, texto: 'Es más pequeño y menos resistente de lo que esperaba.' },
      { nombre: 'Compra verificada', comuna: '', fecha: '', estrellas: 4, texto: 'Gracias por el buen producto.' },
    ],
    video: 'img/zapatero-ficha.mp4?v=3',   /* 01-10 noche: video REAL (TikTok 7377524619319708933, estante de 5 repisas: lo decidió James), sin sus letreros ni la caja */
    preguntas: [
      { q: '¿Cuántas repisas y ganchos trae?', a: 'Cuatro repisas en total, contando la de arriba, y dos barras con cuatro ganchos cada una: ocho ganchos para colgar chaquetas, bolsos, gorros y llaves.' },
      { q: '¿Viene armado?', a: 'Llega desarmado en su caja, como todos los muebles de este tipo. Se arma encajando los tubos en las uniones, siguiendo las instrucciones.' },
      { q: '¿Aguanta chaquetas y mochilas?', a: 'Sí, los ganchos están hechos para el uso de todos los días: chaquetas, mochilas, carteras y gorros. Lo recomendable es repartir el peso entre los ganchos de los dos lados.' },
      { q: '¿Dónde lo puedo poner?', a: 'Donde se acumula el desorden: en la entrada, en el pasillo, en el dormitorio o al lado del clóset. Va apoyado en el suelo, no hay que perforar la pared.' },
    ],
    formulaRotulo: 'Cómo está hecho',
    formulaTitulo: 'Tubos de metal y repisas firmes.',
    formulaSub: 'Una estructura que se arma encajando las piezas, con ganchos arriba y repisas abajo.',
    formula: [
      ['casa', 'Zapatera y perchero en uno', 'Abajo los zapatos, arriba lo que cuelgas: un solo mueble en vez de dos.'],
      ['llave', 'Repisa de arriba libre', 'Para las llaves, el bolso del día o una planta, a la altura de la mano.'],
      ['escudo', 'Estructura de tubos de metal', 'Negra, sobria, combina con cualquier entrada.'],
      ['ojo', 'Todo a la vista', 'Ves cada par de zapatos y cada chaqueta sin abrir ni buscar.'],
      ['pluma', 'Fácil de armar', 'Las piezas encajan una en otra.'],
      ['fibra', 'Apoyado en el suelo', 'No se perfora la pared: lo pones donde quieras y lo mueves cuando quieras.'],
    ],
    comparaTitulo: 'Un mueble en vez de tres',
    compara: [
      'Zapatera, perchero y repisa en el espacio de uno solo.',
      'Ocho ganchos arriba y cuatro repisas abajo.',
      'Se apoya en el suelo: no hay que perforar ni instalar nada.',
    ],
    nombre: 'Zapatero Organizador Colgador 2 en 1',
    sub: 'Los zapatos abajo, las chaquetas y bolsos arriba',
    categoria: 'Hogar',
    foto: 'img/prod-zapatero.webp?v=1',
    fotos: ['img/prod-zapatero.webp?v=1'],
    antesDespues: 'img/zp-ba.webp?v=1',   /* lo hizo James en Gemini, 01-10: 4 repisas + ganchos, igual al 134193 */
    antesDespuesSub: 'La misma entrada: los zapatos en el suelo y la ropa en la silla, y todo en su lugar en un solo mueble.',
    acento: '#EA580C', acento2Manual: '#059669',   /* skill ui-ux-pro-max 01-10: CTA naranja, primario verde */
    desc: 'Un solo mueble para la entrada de la casa: abajo cuatro repisas para los zapatos, contando la de arriba, y arriba dos barras con ocho ganchos para las chaquetas, las mochilas, los bolsos, los gorros y las llaves. Lo que antes quedaba amontonado en el suelo o colgado en el respaldo de una silla, ahora tiene su lugar apenas entras. La estructura es de tubos de metal negro, se arma encajando las piezas y va apoyada en el suelo, sin perforar la pared.',
    puntos: [
      '4 repisas en total para el calzado, contando la de arriba',
      '8 ganchos para chaquetas, bolsos, gorros y llaves',
      'Zapatera y perchero en un solo mueble',
      'Estructura de tubos de metal negro',
      'Se arma encajando las piezas',
      'Va apoyado en el suelo: sin perforar la pared',
    ],
    packs: [
      /* el "antes" sigue la cuenta del organizador (unos 30 a 70% sobre el precio). Lo publique el 01-10
         SIN su visto bueno (error mio). James, 01-10 noche: tachado = precio + 30% (con 40% chocaba con los
         precios reales de 2 y 3 u.), terminado en 500. La caja de promocion usa ESTE mismo tachado (promoAntesDelPack). */
      { cant: 1, precio: 22500, antes: 29500, texto: '1 zapatero colgador' },
      { cant: 2, precio: 31500, antes: 40500, texto: '2 zapateros colgadores' },
      { cant: 3, precio: 44500, antes: 57500, texto: '3 zapateros colgadores' },
    ],
    popular: 1,
  },
  {
    /* Desengrasante en espuma + pasta para ollas de regalo — MEIBO.CL (mismo proveedor del organizador:
       un solo envío). Espuma "B - ESPUMA ANTI GRASA NARANJA" 97959 / pack x2 128285 · pasta "T - PASTA AZUL
       ANTI GRASA DE OLLA" 150429. James 03-10: "dale 23.500", sale como COMBO (2 espumas + 1 pasta de regalo).
       Elegido con el criterio nuevo (Meta 11+ anunciantes desde abril + Dropdata 594 u/14 d, 13/14 días).
       Precios de la competencia 03-10: Hogario 2 por 23.990 (mismo proveedor) · Moonly 2 por 27.990 ·
       Spezial 2x1 25.990 · Recibe & Paga 2 espumas + pasta 27.990 · Bienbueno 3x1 26.990.
       Tachado = precio + 30 %, terminado en 500 (la regla que James aprobó con el zapatero).
       OJO CON LO QUE SE PROMETE: "ayuda a aflojar la grasa", rociar-esperar-limpiar. Nada de "sin refregar
       nunca", ni "para todo", ni químicos que no salen en la lata. Diseño propio (desengrasante.css/.js),
       de la skill ui-ux-pro-max 03-10, opción B "Desengrasante Impacto": Motion-Driven, negro + naranja de la lata. */
    id: 'desengrasante', unidad: 'combo', promo: 2, promoAntesDelPack: true,   /* la promo usa el tachado aprobado (44.500), no el +80 % */
    /* video REAL (TikTok 7672583895497460999 @tiendas.ami: nuestra misma lata naranja, sin texto ni logo):
       antes · lata · espuma · paño · resultado · horno. NADA de video con IA. */
    video: 'img/dg-video.mp4?v=1',
    /* 03-10 · reseñas REALES de compradores latinos de espuma antigrasa en aerosol (Falabella Chile/Perú y AliExpress),
       copiadas tal cual, sin foto y sin las que nombran una marca (_kn_scratch/testeo/desengrasante/_resenas_a_pagina.js).
       Del spray exacto no hay reseñas latinas. Rótulo: 'Lo que dicen quienes usan espuma antigrasa'. NINGUNA escrita por nosotros. */
    resenasRotulo: 'Lo que dicen quienes usan espuma antigrasa',
    resenasResumen: { total: 34, nota: 4.8, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 26, 4: 8 } },   /* 03-10: fuera las 2 sin nombre (James) */
    resenasReales: [
      { nombre: 'Cristal Giron', comuna: '', fecha: '', estrellas: 5, texto: 'Arranca la grasa facilmente, justo lo q necesitaba. Aunque dice que es para horno pude limpiar mis ollas en su base, ya que tenian grasa pegada que no se le quitaba con nada.' },
      { nombre: 'Rodrigo', comuna: '', fecha: '', estrellas: 5, texto: 'Es muy buen producto para la limpieza de la grasa acumulada tanto en hornos, microondas, parrillas y utensilios de cocina.' },
      { nombre: 'Carolina', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno para quitar grasa en parrillas y cocina. Solo quiero que vuelva a estar disponible para su compra' },
      { nombre: 'Dexy Contreras', comuna: '', fecha: '', estrellas: 5, texto: 'Lo mejor que he probado para la limpieza de mi cocina, lo amoooo es uno de mis productos favoritos' },
      { nombre: 'Sebastian', comuna: '', fecha: '', estrellas: 5, texto: 'Super buen producto. Realmente limpia la parrilla y la deja impecable. Super recomendado' },
      { nombre: 'Sebastián', comuna: '', fecha: '', estrellas: 5, texto: 'realmente limpia las parrillas, no esta convencido, pero si funciona.' },
      { nombre: 'Lourdes', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno, quita la grasa de mi cocina de mis ollas, lo recomiendo.' },
      { nombre: 'Mariella', comuna: '', fecha: '', estrellas: 5, texto: 'excelente Producto... útil para la limpieza del hogar.' },
      { nombre: 'Alejandra', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente producto, el mejor limpiador para la grasa.' },
      { nombre: 'Erika', comuna: '', fecha: '', estrellas: 5, texto: 'Ideal para grasa difícil cómo de campana estractora' },
      { nombre: 'Diana', comuna: '', fecha: '', estrellas: 5, texto: 'Usar con guantes ,ya que el producto es muy fuerte' },
      { nombre: 'Yanet', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno....me lo recomendaron y es excelente.' },
      { nombre: 'Keiko', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente producto cumple totalmente su función' },
      { nombre: 'Pablo', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buen producto, limpia toda la grasa' },
      { nombre: 'Sofa', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno, cumple con lo que ofrece.' },
      { nombre: 'Sandra', comuna: '', fecha: '', estrellas: 5, texto: 'Efectivo para la grasa acumulada' },
      { nombre: 'Jacqueline Gallardo', comuna: '', fecha: '', estrellas: 5, texto: 'cumple al 100% con su función.' },
      { nombre: 'Sindy Ulloa', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno dejar actuar y listo' },
      { nombre: 'Dilianis', comuna: '', fecha: '', estrellas: 5, texto: 'Lo volvería a comprar 10/10' },
      { nombre: 'Lida', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno y potente' },
      { nombre: 'Valentina', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente calidad' },
      { nombre: 'Catalina', comuna: '', fecha: '', estrellas: 5, texto: 'Buena calidad' },
      { nombre: 'Rafael', comuna: '', fecha: '', estrellas: 5, texto: 'Máximo poder' },
      { nombre: 'Laura', comuna: '', fecha: '', estrellas: 5, texto: 'Todo bien' },
      { nombre: 'Urbano', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno' },
      { nombre: 'Ernesto', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente' },
      { nombre: 'Gian', comuna: '', fecha: '', estrellas: 4, texto: 'Baicamente es un quimico que ayuda a la limpieza, no remueve al 100%, pero aporta mas que otros quimicos a la hora de limpiar zonas no tan sucias, el producto es un 7/10 por el precio que tiene y por su funcion basica de limpieza' },
      { nombre: 'Luis', comuna: '', fecha: '', estrellas: 4, texto: 'Funciona el sacagrasa pero no es como se ve en la publicidad. En grasa acumulada de sartenes y ollas es muy limitada la capacidad de limpieza...pero si es buen producto en general.' },
      { nombre: 'Matías', comuna: '', fecha: '', estrellas: 4, texto: 'El sistema de spray estaba un poco defectuoso y “chorreaba” un poco. Pero el producto es bueno y resulta facil desengrasar' },
      { nombre: 'Carmen Maria Moreno', comuna: '', fecha: '', estrellas: 4, texto: 'Muy bueno el limpiador de horno, el único problema es un poco fuerte para el olfato y manos' },
      { nombre: 'Maria', comuna: '', fecha: '', estrellas: 4, texto: 'Es un buen producto pero hay que dejarlo actuar por unos 10 min para una mejor efectividad' },
      { nombre: 'Jose', comuna: '', fecha: '', estrellas: 4, texto: 'Buen producto. Remueve la grasa en un 85 %' },
      { nombre: 'Veronica', comuna: '', fecha: '', estrellas: 4, texto: 'Si me parece eun buen producto' },
      { nombre: 'Lizelly', comuna: '', fecha: '', estrellas: 4, texto: 'Eficaz en ciertas superficies' },
    ],
    antesDespues: 'img/dg-ba.webp?v=2',
    antesDespuesSub: 'La misma campana: con años de grasa pegada, y después de la espuma y un paño.',
    preguntas: [
      { q: '¿Cómo se usa?', a: 'Agitas la lata, rocías la espuma sobre la grasa, la dejas actuar unos minutos para que la afloje y la retiras con un paño o una esponja húmeda. En grasa muy antigua puede hacer falta una segunda pasada.' },
      { q: '¿Dónde lo puedo usar?', a: 'En la campana y su filtro, la cocina, el horno, los azulejos y las encimeras: las superficies lavables de la cocina donde se va pegando la grasa.' },
      { q: '¿Qué trae el combo?', a: 'Las latas de espuma antigrasa de 400 ml que elijas: 2, 4 o 6, según el combo. El combo de 2 latas sale $24.500, el de 4 sale $34.500 y el de 6 sale $44.500.' },
      { q: '¿Tiene olor fuerte?', a: 'Deja aroma cítrico, a limón. Igual conviene usarlo con la cocina ventilada, como cualquier producto de limpieza.' },
      { q: '¿Sirve en cualquier superficie?', a: 'Está pensado para superficies lavables de cocina. En una superficie delicada o pintada, pruébalo primero en una zona pequeña y que no se vea.' },
      { q: '¿Cómo pago?', a: 'Pagas cuando lo recibes, en efectivo o con tarjeta de débito. El envío es gratis a todo Chile.' },
    ],
    formulaRotulo: 'Cómo se usa',
    formulaTitulo: 'Rocías, esperas y limpias.',
    formulaSub: 'Tres pasos para la grasa pegada de la cocina.',
    formula: [
      ['gota', 'Rocía la espuma', 'La espuma se queda pegada sobre la grasa, también en la campana y en superficies verticales.'],
      ['sol', 'Deja actuar unos minutos', 'La espuma afloja la grasa acumulada mientras haces otra cosa.'],
      ['pluma', 'Pasa un paño', 'Retiras la espuma con la grasa suelta, con un paño o una esponja húmeda.'],
      ['hoja', 'Aroma cítrico', 'Deja olor a limón en la cocina.'],
      ['casa', 'Campana, horno y cocina', 'Para las superficies lavables donde más se pega la grasa.'],
      ['escudo', '400 ml por lata', 'Una lata rinde para varias limpiezas de campana y cocina.'],
    ],
    comparaTitulo: 'Por qué en espuma',
    compara: [
      'La espuma se queda donde la pones, no chorrea como un líquido.',
      'Llega a la campana y a los azulejos sin tener que desarmar nada.',
      'Aroma cítrico en vez del olor fuerte de los desengrasantes de siempre.',
    ],
    nombre: 'Desengrasante en Espuma',
    sub: 'Espuma antigrasa para campana, horno y cocina · 400 ml',
    categoria: 'Hogar',
    foto: 'img/dg-hero.webp?v=2',
    fotos: ['img/dg-hero.webp?v=2'],
    acento: '#F26A1B', acento2Manual: '#18181B',   /* skill ui-ux-pro-max 03-10 opción B: naranja de la lata sobre negro */
    desc: 'Una espuma antigrasa para la cocina: la rocías sobre la campana, el horno o la cocina, la dejas actuar unos minutos y la grasa pegada se afloja para retirarla con un paño. Se vende en combos de 2, 4 y 6 latas de 400 ml.',   /* 03-10 James: los regalos NO se anuncian arriba, solo en el formulario y la ruleta */
    puntos: [
      'Ayuda a aflojar la grasa pegada de campana, horno y cocina',
      'Rocías, esperas unos minutos y limpias con un paño',
      'Espuma que se queda pegada, también en superficies verticales',
      'Aroma cítrico, a limón',
      'Combos de 2, 4 y 6 latas de 400 ml',
      'Pagas al recibir, con envío gratis a todo Chile',
    ],
    /* 03-10 James: SOLO combos (2, 4 y 6 espumas), sin unidad suelta. El de 2 a 24.500 ("ahí sí le pegamos porque damos
       dos regalos"). Cada combo lleva 2 regalos (pasta para ollas + esponja anti óxido) que NO se muestran en la página:
       salen en la ruleta de entrada y en el circulito flotante (desengrasante.js). cant = combos que se piden a Dropi. */
    packs: [
      /* James 03-10: los regalos suben con el combo (cada combo de Dropi = 2 espumas + 1 pasta + 1 esponja) */
      { cant: 1, precio: 24500, antes: 31500, texto: 'Combo 2 espumas antigrasa + 2 regalos' },
      { cant: 2, precio: 34500, antes: 44500, texto: 'Combo 4 espumas antigrasa + 4 regalos' },
      { cant: 3, precio: 44500, antes: 57500, texto: 'Combo 6 espumas antigrasa + 6 regalos' },
    ],
    popular: 1,   /* el de 4 espumas: ahí está la ganancia */
  },
  {
    /* Cámara Ampolleta WiFi — Dropi 171647 "J - AMPOLLETA CAMARA SEGURIDAD CON APP" · MEIBO.CL (mismo proveedor del
       organizador), costo 6.990. Elegida 06-10: Dropdata 150-350 u/día cuando hay stock (MEIBO confirmó reposición).
       Competencia 06-10 en la Biblioteca de Meta (mismo modelo, pago al recibir): CheliExpress 21.990 / 33.990 / 45.990 ·
       AlterTienda 29.990. Shop Ehome 9.990 cobra el envío aparte (no compara). James 06-10 "dale hazlo": 500 bajo
       CheliExpress → 21.490 / 33.490 / 45.490, el pack de 2 como oferta. Tachado = precio + 30 %, terminado en 500.
       OJO CON LO QUE SE PROMETE: solo lo que muestran la foto del proveedor y los videos reales (WiFi, app, visión
       nocturna, gira desde la app, aviso de movimiento, micrófono y parlante). NADA de tarjeta de memoria ni nube
       gratis hasta confirmarlo con MEIBO. Funciona con la corriente del portalámpara: el interruptor queda prendido.
       Diseño propio (ampolleta.css/.js) de la skill ui-ux-pro-max 06-10: glass oscuro, azul noche + verde "en vivo". */
    id: 'ampolleta', unidad: 'cámara', promo: 2, promoAntesDelPack: true,
    /* video REAL (TikTok @lasmegaofertas 7464682141197126918 0-6,8 s + @premiumshopp3 7498580949454572805), sin sus
       subtítulos ni marcas: atornillarla, verla en el celular, instalación, visión nocturna y hablar. NADA con IA. */
    video: 'img/amp-ficha.mp4?v=1',
    /* 06-10 · reseñas REALES de compradores latinos de la cámara ampolleta E27 de un lente (AliExpress: Chile, México,
       Colombia, Perú, Venezuela, Panamá), copiadas tal cual, sin foto y sin las que nombran marca, app, tienda o vendedor
       (_kn_scratch/testeo/ampolleta/_amp_resenas_a_pagina.js). Fuera las 3 que solo hablan del envío. NINGUNA escrita por nosotros. */
    resenasRotulo: 'Lo que dicen quienes usan la cámara ampolleta',
    resenasFuente: 'Opiniones reales de compradores de la cámara ampolleta, tal como las escribieron.',
    resenasMas: 'Más opiniones de quienes usan la cámara ampolleta',
    resenasResumen: { total: 27, nota: 4.8, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 22, 4: 5 } },
    /* 06-10 James: "todas las reseñas con NOMBRE, que aparezca el nombre y que sea latino". Reseñas REALES de Falabella Chile, Perú y Colombia
       de 11 cámaras ampolleta E27 de un lente, con el nombre que publica la tienda. Revisadas una por una: fuera las de otros productos que
       Falabella mezcla en la publicación y las quejas. Las 7 fotos son de compradores con la cámara (_kn_scratch/testeo/ampolleta/_fal_a_pagina.js). */
    resenasReales: [
      { nombre: 'Joss', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-ampolleta/n01.webp?v=1', texto: 'Muy buen producto, es llegar y conectar en el soquete de la ampolleta, no tuve que hacer absolutamente nada, tal como poner una ampolleta' },
      { nombre: 'Oscar', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-ampolleta/n02.webp?v=1', texto: 'Tamaño ideal buen precio y excelente producto cumple con lo que yo quería lo recomiendo' },
      { nombre: 'Christian', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-ampolleta/n03.webp?v=1', texto: 'El producto recibido corresponde al pedido realizado' },
      { nombre: 'Vladimir', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-ampolleta/n04.webp?v=1', texto: 'Fácil de instalar y l aplicacion muy buena' },
      { nombre: 'July', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-ampolleta/n05.webp?v=1', texto: 'Fácil de conectar' },
      { nombre: 'Jorge', comuna: '', fecha: '', estrellas: 4, foto: 'img/resenas-ampolleta/n06.webp?v=1', texto: 'La cámara es tal cual como aparece publicada, cumple con las expectativas de la descripción' },
      { nombre: 'Guillermo', comuna: '', fecha: '', estrellas: 4, foto: 'img/resenas-ampolleta/n07.webp?v=1', texto: 'Producto como se describe en la página...Bueno,Bonito y Barato' },
      { nombre: 'Pablo', comuna: '', fecha: '', estrellas: 5, texto: 'Bastante buena, la relación precio - calidad es satisfactoria, fácil de instalar, se conecta a través de WiFi fácilmente, la calidad de imagen es buena aunque no excelete, se puede grabar video en memoria SD o pagar por almacenamiento en la nube, incluso si no tienes ninguno de los dos puedes tener visión 24/7 a través de la aplicación y grabar videos cortos que se guardan en el almacenamiento del celular.' },
      { nombre: 'Raquel', comuna: '', fecha: '', estrellas: 5, texto: 'Ha funcionado súper bien, nos gustó, la puse en la entrada del auto, no lo vi o no está, para que esté operativa tiene q tener siempre el Enchufe interruptor prendido, ósea es como q tengas una ampolleta siempre prendida, se gira y todo ok' },
      { nombre: 'Maria', comuna: '', fecha: '', estrellas: 5, texto: 'Tamaño igual al de la foto, es mejor de lo que me imaginaba, buena compra, compraré otra para otro lugar de la casa, la dejo vigilando a mi perrita cuando la dejo sola, muy buena compra👍' },
      { nombre: 'Monica', comuna: '', fecha: '', estrellas: 5, texto: 'Nitidez de imagen, facil de operar desde el celular, alerta de ruido sonoro de buen volumen . Descipcion y funcionalidad corresponde a lo comprado.' },
      { nombre: 'Felipe', comuna: '', fecha: '', estrellas: 5, texto: 'se conecto de inmediato a la red de internet, tomo enseguida el codigo que aparece para que pueda estar conectada, muy facil de usar' },
      { nombre: 'Sandra', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente el tamaño como lo muestra en la foto, la imagen de buena calidad muy nítida.' },
      { nombre: 'Regina', comuna: '', fecha: '', estrellas: 5, texto: 'Tiene una buena calidad de imagen y se requiere una aplicación para su uso' },
      { nombre: 'Erik', comuna: '', fecha: '', estrellas: 5, texto: 'Es de buena calidad y tiene una imagen estándar para el precio' },
      { nombre: 'Anaa', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente cámara es accesible para poner en diferentes sitios' },
      { nombre: 'Maria', comuna: '', fecha: '', estrellas: 5, texto: 'es util para revisar los movimientos de tu negocio' },
      { nombre: 'Eliecer', comuna: '', fecha: '', estrellas: 5, texto: 'Se ve espectaculara para ser una ampolleta' },
      { nombre: 'Barbara', comuna: '', fecha: '', estrellas: 5, texto: 'Fácil de instalar, buena imagen, practica' },
      { nombre: 'Gloria', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual al de la foto, tamaño ideal' },
      { nombre: 'Claudia', comuna: '', fecha: '', estrellas: 5, texto: 'Es una cámara de seguridad perfecta' },
      { nombre: 'Alex O', comuna: '', fecha: '', estrellas: 5, texto: 'si corresponde al de la imagen' },
      { nombre: 'Patricio', comuna: '', fecha: '', estrellas: 5, texto: 'Tamaño ideal facil de conectar' },
      { nombre: 'Yeralyn', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buena calidad de imagen' },
      { nombre: 'Daniela', comuna: '', fecha: '', estrellas: 4, texto: 'Es una cámara muy eficiente! No es muy fácil de instalar pero si puedes hacerlo tú mismo con calma y teniendo en cuenta el precio es un excelente producto' },
      { nombre: 'Jhuly', comuna: '', fecha: '', estrellas: 4, texto: 'Tal cual la imagen fácil de manejar' },
      { nombre: 'Pablo Valencia', comuna: '', fecha: '', estrellas: 4, texto: 'Todo como aparece en la app' },
    ],
    antesDespues: 'img/amp-ba.webp?v=1',   /* OpenAI 06-10 con la foto de Dropi de referencia: "Imagen ilustrativa" */
    antesDespuesSub: 'La misma entrada de noche: sin saber quién anda afuera, y con la cámara puesta, mirando en vivo desde el celular.',
    preguntas: [
      { q: '¿Cómo se instala?', a: 'Se atornilla en un portalámpara común de rosca E27, como una ampolleta. Después la vinculas al WiFi de tu casa con la aplicación del celular, siguiendo las instrucciones de la caja. No necesitas técnico ni cables.' },
      { q: '¿El portalámpara tiene que quedar encendido?', a: 'Sí. La cámara funciona con la corriente del portalámpara, así que el interruptor de esa luz tiene que quedar prendido.' },
      { q: '¿Necesita internet?', a: 'Sí, se conecta al WiFi de tu casa. Así la ves en vivo desde el celular, estés donde estés.' },
      { q: '¿Se ve de noche?', a: 'Sí. Tiene visión nocturna con luces infrarrojas, y luces blancas para ver a color.' },
      { q: '¿La puedo poner en la entrada?', a: 'Sí, en cualquier portalámpara bajo techo: el alero de la entrada, el pasillo, el living o la cochera. No debe quedar expuesta directo a la lluvia.' },
      { q: '¿Cómo pago?', a: 'Pagas cuando la recibes, en efectivo o con tarjeta de débito. El envío es gratis a todo Chile.' },
    ],
    formulaRotulo: 'Cómo funciona',
    formulaTitulo: 'La atornillas, la conectas y la ves.',
    formulaSub: 'Sin técnico y sin cables: tu casa a la vista desde el celular.',
    formula: [
      ['casa', 'Se atornilla en el portalámpara', 'Va en un portalámpara común de rosca E27, como una ampolleta: sin cables ni perforar.'],
      ['llave', 'Se conecta al WiFi', 'La vinculas con la aplicación del celular siguiendo las instrucciones de la caja.'],
      ['ojo', 'La ves en vivo', 'Desde el celular ves lo que pasa en tu casa, estés donde estés.'],
      ['sol', 'Visión nocturna', 'De noche también se ve: tiene luces infrarrojas y luces blancas.'],
      ['escudo', 'Aviso de movimiento', 'Cuando detecta movimiento te avisa en el celular.'],
      ['pluma', 'Escuchas y hablas', 'Trae micrófono y parlante: puedes hablarle a quien está al frente.'],
    ],
    comparaTitulo: 'Por qué tipo ampolleta',
    compara: [
      'Va donde ya tienes una ampolleta: sin técnico, sin cables y sin perforar.',
      'Gira desde la aplicación para mirar a los lados.',
      'Con 2 cámaras cuidas la entrada y el patio al mismo tiempo.',
    ],
    nombre: 'Cámara Ampolleta WiFi',
    sub: 'Se atornilla como una ampolleta y la ves en vivo desde el celular',
    categoria: 'Hogar',
    foto: 'img/amp-heroe.webp?v=1',
    fotos: ['img/amp-poster.webp?v=1'],   /* la portada del video: el héroe ya muestra la foto grande (ninguna foto se repite) */
    acento: '#22C55E', acento2Manual: '#0F172A',   /* skill ui-ux-pro-max 06-10: verde "en vivo" sobre azul noche */
    desc: 'Una cámara de seguridad con forma de ampolleta: se atornilla en un portalámpara común de la casa, se conecta al WiFi y desde el celular ves en vivo lo que pasa, también de noche. Gira desde la aplicación para mirar a los lados, te avisa cuando detecta movimiento y trae micrófono y parlante para escuchar y hablar.',
    puntos: [
      'Se atornilla en un portalámpara común (rosca E27)',
      'La ves en vivo desde el celular, estés donde estés',
      'Visión nocturna con luces infrarrojas y blancas',
      'Gira desde la aplicación para mirar a los lados',
      'Aviso de movimiento en el celular',
      'Micrófono y parlante para escuchar y hablar',
    ],
    packs: [
      { cant: 1, precio: 21490, antes: 27500, texto: '1 cámara ampolleta' },
      { cant: 2, precio: 33490, antes: 43500, texto: '2 cámaras ampolleta' },
      { cant: 3, precio: 45490, antes: 59500, texto: '3 cámaras ampolleta' },
    ],
    popular: 1,   /* el pack de 2: la entrada y el patio */
  },
  {
    /* 09-10 · TABLETAS LIMPIA LAVADORA — Dropi 78516 (Vida y Hogar SpA): cada unidad = 2 cajas = 24 tabletas efervescentes,
       costo $1.600. Ganó la búsqueda del 09-10 (Dropdata ~100/día en el mercado, Valkyria la pauta hace 17 meses).
       Escalera APROBADA por James 09-10: 48 tab $19.500 · 72 tab $24.500 (la que se impulsa) · 120 tab $29.500.
       Diseño propio (tabletas.css/.js) de la skill ui-ux-pro-max 09-10: azul profundo #0369A1, celeste agua #38BDF8, CTA verde #16A34A,
       letra Lora (títulos) + Raleway (texto). */
    id: 'tabletas', unidad: 'tableta', promo: 72,
    /* video REAL (TikTok @vax732 7598866846284090655 + @bytehive5 7597024356102950166), sin textos ni marcas ajenas:
       la tableta al tambor, la espuma café, el agua sucia por el desagüe y el tambor limpio. NADA con IA. */
    video: 'img/tab-ficha.mp4?v=1',
    /* 09-10 · reseñas REALES de Falabella Chile, Perú y Colombia de pastillas limpia lavadora, con el nombre que publica la tienda.
       Las 3 fotos son de compradoras con la misma caja genérica y las tabletas azul y blanco (_kn_scratch/tabletas/_a_pagina.js).
       NINGUNA escrita por nosotros. */
    resenasRotulo: 'Lo que dicen quienes ya limpiaron su lavadora',
    resenasFuente: 'Opiniones reales de compradores de tabletas limpia lavadora, tal como las escribieron.',
    resenasMas: 'Más opiniones de quienes usan las tabletas',
    resenasResumen: { total: 32, nota: 4.8, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 24, 4: 8 } },
    resenasReales: [
      { nombre: 'Monica', comuna: '', fecha: '', estrellas: 4, foto: 'img/resenas-tabletas/n01.webp?v=1', texto: 'Igual a la foto el tamaño corresponde y funciona 🙂' },
      { nombre: 'Claudia', comuna: '', fecha: '', estrellas: 4, foto: 'img/resenas-tabletas/n02.webp?v=1', texto: 'No trae instrucciones en español, pero supuse la cantidad de pastillas para mi lavadora de 21 kilos' },
      { nombre: 'Sonia', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-tabletas/n03.webp?v=1', texto: 'Igual a la foto' },
      { nombre: 'Pedro', comuna: '', fecha: '', estrellas: 5, texto: 'Hola el producto es perfecto es mejor que e comprado en él comercio limpio muy bien la lavadora Y la dejo con muy limpia y con agradable aroma todo lo que describe en los detalles yo lo recomiendo aaa y tiene muy buen precio estoy muy feliz' },
      { nombre: 'Aldana', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto Tamaño corresponde La calidad buenísima Hice un lavado de tambor Y quedé maravillada Con lo bien q funciono el producto.' },
      { nombre: 'Elena', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es maravilloso ,ya que no hace completamente el trabajo pero si saca la mayoria de suciedad que tiene la lavadora muy buena compra' },
      { nombre: 'Kelly', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente, muchas gracias mi lavadora quedó en óptimas condiciones.. Y volvió a funcionar como nueva.. Gracias' },
      { nombre: 'Francisco', comuna: '', fecha: '', estrellas: 5, texto: 'Tengo tiempo usándolas en mi lavadora y de verdad deja el tambor y compartimiento de detergente súper limpios' },
      { nombre: 'Beatriz Alejandra', comuna: '', fecha: '', estrellas: 5, texto: 'Cumple con el tema de limpieza, salen incluso trozitos de mugre. �atil para una limpeiza periodica.' },
      { nombre: 'Claudia', comuna: '', fecha: '', estrellas: 5, texto: 'Producto muy util para la limpieza del electrodomestico, buena calidad igual que la fotografia' },
      { nombre: 'Jessica', comuna: '', fecha: '', estrellas: 5, texto: 'El uso de las pastilla en l lavadora es efectiva , me gusto mucho y dejo impecable la lavadora' },
      { nombre: 'Ivan', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es de buena calidad, al ser efervescentes dejan muy limpia la lavadora' },
      { nombre: 'Daniela', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, limpia la lavadora, ya no queda con ese olor A humedad dentro.' },
      { nombre: 'Jaime', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente producto, deja la lavadora con aroma fresco y limpio, recomendado!' },
      { nombre: 'Ricardo', comuna: '', fecha: '', estrellas: 5, texto: 'Desde que comenzamos a ocuparlas, la ropa queda bien lavada y se nota .' },
      { nombre: 'Marcela', comuna: '', fecha: '', estrellas: 5, texto: 'Muy fácil de usar y realmente es genial tu lavadora queda impecable' },
      { nombre: 'Paula', comuna: '', fecha: '', estrellas: 5, texto: 'Las pastillas son igual a la foto , y mi lavadora quedó perfecta' },
      { nombre: 'Carmen', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto! Dejo la lavadora impecable. Recomendado 100%' },
      { nombre: 'María Fernanda', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto, no deja manchado el tambor de la lavadora .' },
      { nombre: 'Freddy', comuna: '', fecha: '', estrellas: 5, texto: 'Es un producto muy efecas deja limpio el tambor de la lavadora' },
      { nombre: 'Sofía', comuna: '', fecha: '', estrellas: 5, texto: 'Súper buenas Deja. Las lavadoras impecables como nuevas' },
      { nombre: 'Texia', comuna: '', fecha: '', estrellas: 5, texto: 'Cumplió mis expectativas y se nota que saca la suciedad!' },
      { nombre: 'Mónica', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente producto, eliminó el mal olor de la lavadora' },
      { nombre: 'Gladys', comuna: '', fecha: '', estrellas: 5, texto: 'Es bueno me ha sido útil para mi lavadora.' },
      { nombre: 'Judy', comuna: '', fecha: '', estrellas: 5, texto: 'Dejan muy limpia la lavadora' },
      { nombre: 'Nibia', comuna: '', fecha: '', estrellas: 5, texto: 'Es ub excelente producto!' },
      { nombre: 'Patricio', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño es el que corresponde, uso 2 pastillas cada vez... y se nota diferencia en el olor a humedad.' },
      { nombre: 'Leonardo', comuna: '', fecha: '', estrellas: 4, texto: 'El producto si bien lo estamos probando se aprecia un cambio en el aseo de mi lavadora' },
      { nombre: 'Julia', comuna: '', fecha: '', estrellas: 4, texto: 'Buen producto,sirve para la limpieza de mi lavadora' },
      { nombre: 'Johanna', comuna: '', fecha: '', estrellas: 4, texto: 'Buen produxto sirve para limpiar lavadora' },
      { nombre: 'Cecilia', comuna: '', fecha: '', estrellas: 4, texto: 'Funcionan bien, y saco mal olor lavadora' },
      { nombre: 'Lorena', comuna: '', fecha: '', estrellas: 4, texto: 'Dejó limpio el tambor de la lavadora' },
    ],
    antesDespues: 'img/tab-ba.webp?v=1',   /* OpenAI 09-10: tambor sucio / el mismo tambor limpio. Imagen ilustrativa */
    antesDespuesSub: 'Por fuera la lavadora se ve limpia. Por dentro, el tambor junta restos de detergente, sarro y mal olor.',
    preguntas: [
      { q: '¿Cómo se usan?', a: 'Con la lavadora vacía, echas 1 tableta directo al tambor y haces un ciclo largo con agua caliente o el ciclo de limpieza de tambor si tu lavadora lo tiene. Al terminar, listo.' },
      { q: '¿Cada cuánto se usan?', a: 'Una vez al mes para mantenerla limpia. Si hace mucho que no la limpias, puedes usar 2 tabletas la primera vez.' },
      { q: '¿Sirven para mi lavadora?', a: 'Sí, sirven para lavadoras de carga superior y de carga frontal.' },
      { q: '¿Se puede lavar ropa al mismo tiempo?', a: 'No. Se usan con la lavadora vacía, sin ropa, para que limpien el tambor por dentro.' },
      { q: '¿Cuántas tabletas trae cada caja?', a: 'Cada caja trae 12 tabletas envueltas una por una. El pack de 48 son 4 cajas, el de 72 son 6 cajas y el de 120 son 10 cajas.' },
      { q: '¿Cómo pago?', a: 'Pagas cuando las recibes, en efectivo o con tarjeta de débito. El envío es gratis a todo Chile.' },
    ],
    formulaRotulo: 'Cómo se usa',
    formulaTitulo: 'Una tableta, un ciclo y listo.',
    formulaSub: 'Sin desarmar nada: la tableta hace el trabajo sola.',
    formula: [
      ['agua', 'Al tambor vacío', 'Echas 1 tableta directo al tambor, sin ropa.'],
      ['rayo', 'Un ciclo largo', 'Agua caliente o el ciclo de limpieza de tambor de tu lavadora.'],
      ['cepillo', 'Suelta la mugre', 'La tableta burbujea y despega los restos de detergente y el sarro.'],
      ['sol', 'Adiós al mal olor', 'La lavadora vuelve a oler a limpio y tu ropa también.'],
      ['escudo', 'Una vez al mes', 'Con una tableta al mes la mantienes limpia todo el año.'],
      ['casa', 'Carga superior o frontal', 'Sirven para los dos tipos de lavadora.'],
    ],
    comparaTitulo: 'Por qué en tabletas',
    compara: [
      'Ya vienen medidas: una tableta por lavado de tambor, sin calcular nada.',
      'Vienen envueltas una por una: no se humedecen ni se desarman.',
      'Con el pack de 72 tienes para años de lavadora limpia.',
    ],
    nombre: 'Tabletas Limpia Lavadora',
    sub: 'Una tableta al tambor vacío y tu lavadora queda limpia por dentro',
    categoria: 'Hogar',
    foto: 'img/tab-heroe.webp?v=1',
    fotos: ['img/tab-poster.webp?v=1'],
    acento: '#16A34A', acento2Manual: '#0369A1',   /* skill ui-ux-pro-max 09-10: verde CTA sobre azul profundo */
    desc: 'Tabletas efervescentes para limpiar la lavadora por dentro. Con la lavadora vacía echas una tableta al tambor, haces un ciclo largo y la tableta burbujea y suelta los restos de detergente, el sarro y la mugre que se juntan en el tambor y causan mal olor. Sirven para lavadoras de carga superior y frontal. Cada caja trae 12 tabletas envueltas una por una.',
    puntos: [
      'Limpian el tambor por dentro, sin desarmar nada',
      'Sacan restos de detergente, sarro y mal olor',
      'Para lavadoras de carga superior y frontal',
      'Una tableta al mes basta',
      'Envueltas una por una: no se humedecen',
    ],
    packs: [
      { cant: 48, precio: 19500, antes: 27900, texto: '48 tabletas · 4 cajas' },
      { cant: 72, precio: 24500, antes: 36900, texto: '72 tabletas · 6 cajas' },
      { cant: 120, precio: 29500, antes: 49900, texto: '120 tabletas · 10 cajas' },
    ],
    popular: 1,   /* James 09-10: impulsar el de 72, el que deja más margen */
  },
  {
    /* 15-10 · SOPAPO DESTAPADOR A PRESIÓN DE AIRE — Dropi 142343 (Chamos / Carlos, 13113), costo $5.500, 64 cm, copa de 9 cm.
       Lo recomendó Carlos ("se vende bastante") y James dijo "vamos con todo". Competencia en Meta Chile (15-10): BuyPepo 1 $27.990 ·
       2 $39.990 · 3 $52.990; El Mundo de Piter $27.990; Mercachile $25.990. Escalera APROBADA por James 15-10 ("dale"):
       1 $25.500 · 2 $37.500 · 3 $49.500 (la más barata en los tres packs). Ganancia por entrega sin pauta ~12.000 / 18.500 / 25.000.
       Diseño (sopapo.css/.js) = skill ui-ux-pro-max "construction architecture" (Hero-Centric · Minimalismo suizo · gris industrial)
       con el naranja REAL del cuerpo del sopapo #E5431E y letras Barlow Condensed / Barlow (aprobado por James 15-10).
       🔴 No prometer "120 PSI" ni "acero inoxidable" (la ficha de Chamos no lo sostiene). No destapa objetos duros caídos: decirlo.
       Tachados: sin "antes" hasta que James apruebe. */
    id: 'sopapo', unidad: 'sopapo', promo: 2, promoAntesDelPack: true,
    dropiId: 142343,
    etiqueta: 'Nuevo en Chile', etiquetaOro: true,
    video: 'img/sopapo-ficha.mp4?v=1',
    resenasRotulo: 'Lo que dicen quienes ya lo usaron',
    resenasFuente: 'Opiniones reales de compradores de destapadores a presión de aire, tal como las escribieron.',
    resenasMas: 'Más opiniones',
    /* 15-10: REALES (sin las que hablan de cocina/lavaplatos o de accesorios que este no trae, James 15-10) (Falabella CL/PE/CO —algunas vienen de Sodimac— y AliExpress como 'Anónimo · país'), destapadores a presión de aire.
       Fuente: _kn_scratch/sopapo/_resenas_*.js → _resenas_pagina.json. NINGUNA escrita por nosotros. */
    resenasReales: [
      { nombre: 'Anónimo · España', comuna: '', fecha: '2026-04-02', estrellas: 5, texto: 'la he probado,, y la verdad me a sorprendido,, tiene fuerza la bestia.... hasta me da miedo que rompa las tuberías con solo presión 2 lanza un chorro de aire que da miedo!!!' },
      { nombre: 'Anónimo · Chile', comuna: '', fecha: '2026-03-21', estrellas: 5, texto: 'llegó muy rápido el plástico no se ve como el mejor pero funcionó excelente a la tercera vez de usarlo pude desatascar mi bañera' },
      { nombre: 'Anónimo · Chile', comuna: '', fecha: '2026-04-07', estrellas: 5, foto: 'img/resenas-sopapo/r4.webp?v=1', texto: 'Buen producto' },
      { nombre: 'Paola', comuna: '', fecha: '2023-02-14', estrellas: 4, texto: 'Tal cual en su descripción' },
      { nombre: 'Roberta', comuna: '', fecha: '2023-05-05', estrellas: 5, texto: 'Tenía muy tapado el inodoro, al segundo disparo quedó perfecto. Cabe mencionar que había intentado dos horas con sopapo y otros y nada, cumple, sin esfuerzo ni botar agua por todos lados' },
      { nombre: 'Franco', comuna: '', fecha: '2023-04-14', estrellas: 5, texto: 'Muy bueno. Destapó el WC al primer intento. Intentamos de todo llevada 12 días tapado y nada lo destapaba hasta que compramos y usamos este artículo' },
      { nombre: 'Cecilia', comuna: '', fecha: '2023-05-28', estrellas: 5, texto: 'Tenía tapado el baño una semana y no resultaba con ninguna sopapo, solo basto una vez y me destapó el baño lo recomiendo 100%' },
      { nombre: 'Julian', comuna: '', fecha: '2024-02-23', estrellas: 5, texto: 'Recibí el producto ofertado igual a la foto y del tamaño correspondiente, buenas calidad y muy buen funcionamiento' },
      { nombre: 'Wendy', comuna: '', fecha: '2023-12-26', estrellas: 5, texto: 'Igual a la foto es fácil de usar, llego en el momento que especificaron super satisfecha con mi compra' },
      { nombre: 'Jude Joseph', comuna: 'Santiago', fecha: '2021-11-26', estrellas: 5, texto: 'Muy bueno el producto, recomiendo a todaa personas que tiene problema de canarelía para comprarle.' },
      { nombre: 'Estefanía', comuna: '', fecha: '2022-07-27', estrellas: 5, texto: 'Es un buen producto, cumple su función, sólo que hay que hacerlo más veces de las que pensaba.' },
      { nombre: 'Hugo Lutz', comuna: '', fecha: '2026-08-25', estrellas: 5, texto: 'soluciono sin problemas el atasco que llevaba dias tratando de solucionar, excelente producto' },
      { nombre: 'Patricia Muñoz Castro', comuna: '', fecha: '2022-12-10', estrellas: 5, texto: 'Características y descripcion acordes, incluso mas higienico que el tradicional sopapo' },
      { nombre: 'Cavalde', comuna: 'Curico', fecha: '2019-04-30', estrellas: 5, texto: 'Excelente producto... buena calidad y muy util en caso de ser necesario....' },
      { nombre: 'Pedro', comuna: 'Santiago', fecha: '2021-03-16', estrellas: 5, texto: 'Cumple es funcional, fue utilizada para la pileta en patio de mi madre.' },
      { nombre: 'Lukas', comuna: '', fecha: '2023-09-21', estrellas: 5, texto: 'Producto excelente, tal cual como se describe y observa en las fotos.' },
      { nombre: 'Andrés Osorio', comuna: 'San Joaquín', fecha: '2022-06-05', estrellas: 5, texto: 'Excelente, al cuarto intento destapó mi wc, totalmente recomendable' },
      { nombre: 'Faby', comuna: '', fecha: '2024-07-24', estrellas: 5, texto: 'Lo he usado una vez y es muy práctico y mejor que otros implementos' },
      { nombre: 'Igt', comuna: '', fecha: '2023-12-12', estrellas: 5, texto: 'Me gusto la calidad y el tamaño es como indican en la descripción' },
      { nombre: 'Aiguense', comuna: 'Las Piedras', fecha: '2020-10-29', estrellas: 5, texto: 'muy bueno y muy util siendo muy pracxtica para el hogar' },
      { nombre: 'Sabrina', comuna: 'Santiago', fecha: '2020-06-04', estrellas: 5, texto: 'Lo compré para destapar la tina y me funcionó perfecto.' },
      { nombre: 'Jdoom', comuna: 'Puerto montt', fecha: '2021-09-02', estrellas: 5, texto: 'Fácil de usar , cumple ampliamente las expectativas' },
      { nombre: 'Carolina', comuna: '', fecha: '2024-05-17', estrellas: 5, texto: 'Producto de excelente calidad....de mucha utilidad' },
      { nombre: 'Peggy', comuna: '', fecha: '2024-03-28', estrellas: 5, texto: 'Cumple,con el objetivo destapar wc' },
      { nombre: 'Maila', comuna: '', fecha: '2023-09-21', estrellas: 5, texto: 'Es de buena calidad el producto' },
      { nombre: 'Johanna', comuna: '', fecha: '2022-06-08', estrellas: 5, texto: 'funciona maravillosamente bien' },
      { nombre: 'Sheila', comuna: '', fecha: '2024-10-16', estrellas: 5, texto: 'Excelente. Super efectivo.' },
      { nombre: 'Lnavaz', comuna: '', fecha: '2024-05-07', estrellas: 5, texto: 'Es de buena calidad.' },
      { nombre: 'Juan', comuna: '', fecha: '2023-09-22', estrellas: 5, texto: 'Excelente calidad' },
      { nombre: 'Cesar', comuna: '', fecha: '2025-12-29', estrellas: 5, texto: 'Excelente…!!!' },
      { nombre: 'Erika', comuna: '', fecha: '2024-03-28', estrellas: 4, texto: 'Igual a la foto, es de buena calidad, bastante práctico cumple la función de destapar las cañería.' },
      { nombre: 'Cecilia', comuna: '', fecha: '2024-03-08', estrellas: 4, texto: 'Tamaño bien es igual a la foto y de buena calidad Lo recomiendo' },
      { nombre: 'MMRC', comuna: 'santiago', fecha: '2019-05-06', estrellas: 4, texto: 'Buen producto,un gran paso del sopapo tradicional.' },
      { nombre: 'Chriss', comuna: 'MELIPILLA', fecha: '2021-02-19', estrellas: 4, texto: 'si, cumple su propósito destape de WC' },
      { nombre: 'Hernan', comuna: '', fecha: '2023-01-28', estrellas: 4, texto: 'De buena calidad e igual a la foto' },
      { nombre: 'Fernanda', comuna: '', fecha: '2023-09-21', estrellas: 4, texto: 'Es igual a la foto, funciona bien' },
      { nombre: 'JOSE MARIO ALEJANDRO GONZ', comuna: '', fecha: '2026-08-26', estrellas: 4, texto: 'Muy práctico y de fácil uso.' },
      { nombre: 'Carolina Valderrama', comuna: '', fecha: '2023-07-23', estrellas: 4, texto: 'Es facil de usar y funciona' },
      { nombre: 'Anónimo · México', comuna: '', fecha: '2026-06-07', estrellas: 5, texto: 'excelente producto había intentado de todo para destapar el inodoro, este fue el único producto to q me funcionó recomiendo 100%' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2025-12-17', estrellas: 5, texto: 'A mi me ha funcionado bien, puedes cargar a la presión que necesites y el atasco lo quita sin problemas.' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2026-05-06', estrellas: 5, texto: 'funsiona de maravilla un año con uno de mis servicios atascado y ahora esta funcionando correctamente.' },
      { nombre: 'Anónimo · Perú', comuna: '', fecha: '2026-04-28', estrellas: 5, texto: 'con este producto me permitio, dejar de contratra una persona para desatorar el baño.' },
      { nombre: 'Anónimo · México', comuna: '', fecha: '2026-09-26', estrellas: 5, texto: 'llego rapido y muy efectivo, con una sola descarga se destapó el inodoro recomendable' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2025-12-06', estrellas: 5, texto: 'muy bien producto recomiendo calidad precio hace bien su función' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2025-12-13', estrellas: 5, texto: 'funciona correctamente, me ha servido para desatascar cañerias' },
      { nombre: 'Anónimo · Colombia', comuna: '', fecha: '2026-07-13', estrellas: 5, texto: 'producto de buena calidad, cumple su función con lo descrito' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2026-03-15', estrellas: 5, texto: 'Según la descripción, muy efectivo en lavabos y fregaderas.' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2026-03-29', estrellas: 5, texto: 'esta buena calidad y muy útil como desatacador de inodoro.' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2025-11-24', estrellas: 5, texto: 'Muy bien funciona bien este cacharro de plástico!!' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2026-01-29', estrellas: 5, texto: 'Es estupendo para pequeños atascos lo recomiendo' },
      { nombre: 'Anónimo · Perú', comuna: '', fecha: '2026-06-07', estrellas: 5, texto: 'llego todo bien. es mi 2da compra. funciona!' },
      { nombre: 'Anónimo · Chile', comuna: '', fecha: '2026-03-19', estrellas: 5, texto: 'esta muy bien sirve mucho exelente producto' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2026-03-17', estrellas: 5, texto: 'Realmente funciona, lo recomiendo comprar.' },
      { nombre: 'Anónimo · México', comuna: '', fecha: '2026-07-28', estrellas: 5, texto: 'excelente, funciona muy bien' },
      { nombre: 'Anónimo · Colombia', comuna: '', fecha: '2026-03-02', estrellas: 5, texto: 'muy buena herramienta' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '2025-12-10', estrellas: 5, texto: 'Funciona muy bien' },
    ],
    resenasResumen: { total: 56, nota: 4.8, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 47, 4: 9 } },
    preguntas: [
      { q: '¿Cómo se usa?', a: 'Pones la copa de goma sobre el desagüe, con un poco de agua para que selle, y empujas el mango con fuerza: el aire a presión empuja el tapón cañería abajo. Se repite 3 a 5 veces hasta que el agua baja.' },
      { q: '¿Dónde sirve?', a: 'En el baño: el WC, el lavamanos y la ducha, donde la copa pueda sellar bien sobre el desagüe.' },
      { q: '¿Qué tamaño tiene?', a: 'Mide 64 cm de largo y la copa tiene 9 cm de diámetro. Se guarda parado en un rincón del baño.' },
      { q: '¿Necesita pilas o químicos?', a: 'No. Funciona solo con aire a presión, sin pilas, sin cables y sin químicos que dañen las cañerías.' },
      { q: '¿Y si no destapa?', a: 'Sirve para tapones de papel, pelo y residuos. Si se cayó un objeto duro, como un juguete o un frasco, lo recomendable es llamar a un gasfíter.' },
      { q: '¿Por qué comprarlo antes de que se tape?', a: 'Porque el WC se tapa cuando menos lo esperas: de noche, un domingo o con visitas en casa. Con el sopapo guardado en el baño lo resuelves en minutos, sin esperar ni pagar una visita.' },
      { q: '¿Cómo pago?', a: 'Pagas cuando lo recibes, en efectivo o con tarjeta de débito. El envío es gratis a todo Chile.' },
    ],
    /* 15-10 James: "¿dónde está el antes y después?" — imagen ilustrativa (OpenAI, línea del héroe), textos escritos con PIL */
    antesDespues: 'img/sopapo-ba.webp?v=2',
    antesDespuesSub: 'Antes: el agua sube y no baja. Después: destapado en minutos, sin químicos y sin gasfíter.',
    formulaRotulo: 'Lo que trae',
    formulaTitulo: 'Por qué tenerlo en casa.',
    formulaSub: 'Lo usas una vez y ya se pagó: una visita del gasfíter cuesta más.',
    formula: [
      ['rayo', 'Destapa al primer intento', 'Empujas el mango y el aire a presión empuja el tapón cañería abajo.'],
      ['agua', 'Todo el baño', 'WC, lavamanos, ducha y tina: donde la copa selle sobre el desagüe.'],
      ['escudo', 'Sin químicos', 'No daña las cañerías ni deja olor. Sin pilas y sin cables.'],
      ['llave', 'Sin gasfíter', 'Lo resuelves tú en minutos, aunque sea domingo en la noche.'],
      ['casa', 'Siempre a mano', 'Se guarda parado en un rincón del baño para la próxima vez.'],
      ['ondas', 'No salpica', 'La copa sella el desagüe: el aire empuja hacia abajo, no el agua hacia arriba.'],
    ],
    comparaTitulo: 'Por qué a presión y no el sopapo de siempre',
    compara: [
      'El sopapo de siempre empuja agua hacia arriba y salpica. Este empuja aire hacia abajo, directo al tapón.',
      'Menos fuerza y menos intentos: el aire a presión hace el trabajo.',
      'Sin químicos que dañen las cañerías y sin esperar horas a que actúen.',
    ],
    nombre: 'Sopapo Destapador a Presión',
    sub: 'Destapa el WC, el lavamanos y la ducha con aire a presión · 64 cm · sin químicos',
    categoria: 'Hogar',
    foto: 'img/sopapo-heroe.webp?v=2',
    fotos: ['img/sopapo-promo.webp?v=2'],
    acento: '#E5431E', acento2Manual: '#334155',   /* James 15-10: botón = naranja real del cuerpo del sopapo; gris industrial de la skill como primario */
    desc: 'Sopapo destapador a presión de aire para el WC, el lavamanos y la ducha. Se pone la copa de goma sobre el desagüe y se empuja el mango: el aire a presión empuja el tapón cañería abajo. Mide 64 cm, copa de 9 cm. Sin químicos, sin pilas y sin cables.',
    puntos: [
      'Destapa con aire a presión, sin químicos',
      'Para el WC, el lavamanos y la ducha',
      'Menos esfuerzo que el sopapo de siempre',
      '64 cm de largo, copa de goma de 9 cm',
      'Sin pilas, sin cables, siempre listo',
    ],
    packs: [
      { cant: 1, precio: 25500, texto: '1 sopapo' },
      { cant: 2, precio: 37500, texto: '2 sopapos · uno para cada baño' },
      { cant: 3, precio: 49500, texto: '3 sopapos · uno para cada baño y para regalar' },
    ],
    popular: 1,   /* se impulsa el de 2, como "el más llevado" de la competencia */
  },
  {
    /* 14-10 · SHAMPOO CUBRE CANAS DEXE, caja de 10 sobres de 25 ml, negro — Dropi 51293 (Chamos / Carlos, 13113), costo $2.000.
       Producto "nuevo para Chile": nadie lo pautea en la Biblioteca de Meta CL (los 16 anunciantes de la categoría venden el
       FRASCO de 400 ml a 19.990-30.990). Escalera de James 14-10: NO hay caja suelta. Dos ganchos, no "packs":
         "Paga 1 y llévate 2" = 2 cajas $24.500 (la que se impulsa) · "Paga 2 y llévate 3" = 3 cajas $29.500.
       Flete real sept-2026: $8.000 (promedio de 2.475 pedidos). Ganancia por entrega sin pauta: 12.500 / 15.500.
       Diseño (dexe.css/.js) = OPCIÓN B de la skill ui-ux-pro-max elegida por James 14-10: patrón "historia por capítulos al bajar",
       estilo vidrio líquido, negro #1C1917 / #44403C, fondo #FAFAF9, letras Cormorant + Montserrat; botón con el verde real del logo Dexe #84B348.
       🔴 Es un COSMÉTICO semipermanente: cubre canas y se va desvaneciendo con los lavados. No decir "permanente", "para siempre"
       ni cifras de duración que el fabricante no declare. Nada de marcas de la competencia en la página. */
    id: 'dexe', unidad: 'caja', promo: 3, promoAntesDelPack: true,
    dropiId: 51293,
    etiqueta: 'Nuevo en Chile', etiquetaOro: true,
    /* video REAL del producto (TikTok, sin marcas ajenas): pendiente de elegir; mientras no exista, la ficha lo salta sola */
    video: 'img/dexe-ficha.mp4?v=1',
    resenasRotulo: 'Lo que dicen quienes ya lo usaron',
    resenasFuente: 'Opiniones reales de compradores de shampoo tinte negro en sobres y frasco, tal como las escribieron.',
    resenasMas: 'Más opiniones',
    /* 14-10 James: "mínimo 50 reseñas, mínimo 3 con imágenes". 57 REALES de Falabella Chile/Perú/Colombia y AliExpress (en AliExpress el
       comprador sale como 'Anónimo': se deja así, con su país). Fotos: Isabel, Barbara, Johany con el pack Dexe. Textos TAL CUAL.
       Fuente: _kn_scratch/dexe/_resenas_50.js + _resenas_aliexpress.js → _resenas_seleccion.js. NINGUNA escrita por nosotros. */
    resenasResumen: { total: 57, nota: 4.8, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 47, 4: 10 } },
    resenasReales: [
      { nombre: 'Isabel', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-dexe/r1.webp?v=1', texto: 'Llegó rápido a la ciudad destino, sin ningún contratiempo.' },
      { nombre: 'Barbara', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-dexe/r2.webp?v=1', texto: 'Buena calidad, si me pintó el cabello 😁' },
      { nombre: 'Johany', comuna: '', fecha: '', estrellas: 4, foto: 'img/resenas-dexe/r3.webp?v=1', texto: 'Es bueno producto, el dura más tiempo, y deja el cabello suave.' },
      { nombre: 'Isabel', comuna: '', fecha: '', estrellas: 4, texto: 'Muy bien .es igual ala foto' },
      { nombre: 'Elena', comuna: '', fecha: '', estrellas: 5, texto: 'Es un producto maravilloso cumple con su promesa de cubrir canas sin dañar el cabello libre de químicos que traen los tintes normalmente que encuentras en el mercado. Fácil aplicación, excelente producto.' },
      { nombre: 'Anónimo · Venezuela', comuna: '', fecha: '', estrellas: 5, texto: 'excelente producto ya es 3 que he comprado. es fabuloso. dura 1 mes aproximadamente el efecto. .atiza las canas perfecto como si fuera natural. genial. Gracias.' },
      { nombre: 'Percy', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es el tamaño, igual a la foto y se ve de buena calidad. También que es de fácil uso' },
      { nombre: 'Pamela Jarabran', comuna: '', fecha: '', estrellas: 5, texto: 'Se pone y a los minutos lo enjuagas..y listo.. dura un par de meses.. para mi es excelente.' },
      { nombre: 'Fredd', comuna: '', fecha: '', estrellas: 5, texto: 'Recomendable no olvidar que para que dure más el color lavarse con shampoo sin sal' },
      { nombre: 'Anónimo · México', comuna: '', fecha: '', estrellas: 5, texto: 'buen producto lo recomiendo Ampliamente igual a la descripción funciona excelente' },
      { nombre: 'Julio Ignacio', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto , perdura bastante tiempo antes de volver a ocupar el shampoo' },
      { nombre: 'Anónimo · Venezuela', comuna: '', fecha: '', estrellas: 5, texto: 'bien. cumple con las especificaciones lo he probado y bien. es duradero.' },
      { nombre: 'Valeria', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde a la foto y la descripción del producto igual' },
      { nombre: 'Pedro', comuna: '', fecha: '', estrellas: 5, texto: 'Es la segunda vez que compro el producto, mi mamá está muy contenta' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '', estrellas: 5, texto: 'Tal como la imagen. Todavia no lo he probado . envio super rapido' },
      { nombre: 'Pedro', comuna: '', fecha: '', estrellas: 5, texto: 'Corresponde al tamaño de la foto, excelente producto' },
      { nombre: 'Jorge', comuna: '', fecha: '', estrellas: 5, texto: 'anteriormente compre este producto y es muy bueno.' },
      { nombre: 'Diana', comuna: '', fecha: '', estrellas: 5, texto: 'La presentación es exacta y la cobertura muy buena' },
      { nombre: 'Sally', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, dw buena calidad y es como la foto' },
      { nombre: 'Selene', comuna: '', fecha: '', estrellas: 5, texto: 'Esta correcto todo, buen empaque, buen servicio' },
      { nombre: 'Luis', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno, de buena duración y fácil de usar.' },
      { nombre: 'Mara', comuna: '', fecha: '', estrellas: 5, texto: 'Me toma bien las canas y no me daña el pelo' },
      { nombre: 'Anónimo · Chile', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buen producto tiñe muy bien el cabello.' },
      { nombre: 'Oscar', comuna: '', fecha: '', estrellas: 5, texto: 'Buena calidad de producto y envío rápido' },
      { nombre: 'Wilman', comuna: '', fecha: '', estrellas: 5, texto: 'Buenas calidad, es el producto esperado' },
      { nombre: 'Giancarlo', comuna: '', fecha: '', estrellas: 5, texto: 'Idéntico a la foto y de buena calidad' },
      { nombre: 'Federico', comuna: '', fecha: '', estrellas: 5, texto: 'Bueno,cumple como dice la indicación' },
      { nombre: 'Victor', comuna: '', fecha: '', estrellas: 5, texto: 'Si corresponde y el tamaño es igual' },
      { nombre: 'Federico', comuna: '', fecha: '', estrellas: 5, texto: 'Igual que la foto, todo conforme.' },
      { nombre: 'Ernesto', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, es igual ala foto' },
      { nombre: 'Anónimo · México', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buen producto, lo recomiendo' },
      { nombre: 'Anónimo · Perú', comuna: '', fecha: '', estrellas: 5, texto: 'excelente producto llego rapido' },
      { nombre: 'Estefania', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, funciona bien.' },
      { nombre: 'Edwin', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, recomendado' },
      { nombre: 'Julissa', comuna: '', fecha: '', estrellas: 5, texto: 'Estupendo muchas gracias' },
      { nombre: 'Andres', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde' },
      { nombre: 'Soledad', comuna: '', fecha: '', estrellas: 5, texto: 'Es de buena calidad.' },
      { nombre: 'Pedro', comuna: '', fecha: '', estrellas: 5, texto: 'Es de buena calidad' },
      { nombre: 'Ricardo', comuna: '', fecha: '', estrellas: 5, texto: 'Bien buen producto' },
      { nombre: 'William', comuna: '', fecha: '', estrellas: 5, texto: 'Fácil y rápido' },
      { nombre: 'Eduardo', comuna: '', fecha: '', estrellas: 5, texto: 'Bueno y rapido' },
      { nombre: 'Federico', comuna: '', fecha: '', estrellas: 5, texto: 'Lo recomiendo' },
      { nombre: 'Fiorella', comuna: '', fecha: '', estrellas: 5, texto: 'Buen material' },
      { nombre: 'Oscar', comuna: '', fecha: '', estrellas: 5, texto: 'Buen calidad' },
      { nombre: 'Gabriela', comuna: '', fecha: '', estrellas: 5, texto: 'Es muy bueno' },
      { nombre: 'Alan', comuna: '', fecha: '', estrellas: 5, texto: 'Es exelente' },
      { nombre: 'Anónimo · Rep. Dominicana', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente!' },
      { nombre: 'Anónimo · España', comuna: '', fecha: '', estrellas: 5, texto: 'excelente' },
      { nombre: 'Wendy', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buen' },
      { nombre: 'Anónimo · Perú', comuna: '', fecha: '', estrellas: 4, texto: 'producto muy bueno , llegó todo bien , ahora falta probar y entonces agregaré más comentarios' },
      { nombre: 'Jesusa', comuna: '', fecha: '', estrellas: 4, texto: 'Buen tinte pero primero se echa séco el chamou luego recién se enjuaga sino no agarra' },
      { nombre: 'Erick', comuna: '', fecha: '', estrellas: 4, texto: 'Si corresponde tal como dice la imagen' },
      { nombre: 'Victor', comuna: '', fecha: '', estrellas: 4, texto: 'Todo esta como se mira en la foto' },
      { nombre: 'Luis', comuna: '', fecha: '', estrellas: 4, texto: 'Cumple lo indicado' },
      { nombre: 'Paula', comuna: '', fecha: '', estrellas: 4, texto: 'Si, todo conforme' },
      { nombre: 'Anthony', comuna: '', fecha: '', estrellas: 4, texto: 'buena experiencia' },
      { nombre: 'Wilder', comuna: '', fecha: '', estrellas: 4, texto: 'Buenas calidad' },
    ],
    antesDespues: 'img/dexe-ba.webp?v=1',   /* pendiente: foto real antes/después del mismo producto */
    antesDespuesSub: 'Un sobre sobre las canas, cinco minutos de espera y enjuague. El color negro cubre las canas visibles en una sola aplicación.',
    preguntas: [
      { q: '¿Cómo se usa?', a: 'Con el cabello húmedo, abres un sobre, lo repartes sobre las zonas con canas como si fuera shampoo, esperas 5 a 10 minutos y enjuagas con agua. Un sobre alcanza para cabello corto o medio; si es largo o grueso, usa dos.' },
      { q: '¿Cuánto trae cada caja?', a: 'Cada caja trae 10 sobres de 25 ml. Un sobre es una aplicación, así que con "Paga 1 y llévate 2" tienes 20 aplicaciones.' },
      { q: '¿Cuánto dura el color?', a: 'Es un shampoo cubre canas semipermanente: el color se va desvaneciendo poco a poco con los lavados y lo retocas con otro sobre cuando lo necesites.' },
      { q: '¿Sirve para hombres y mujeres?', a: 'Sí. Lo usan hombres y mujeres, en cabello y también en barba, siempre que se quiera cubrir canas con color negro.' },
      { q: '¿Tiene amoníaco?', a: 'El fabricante lo declara sin amoníaco. No necesita mezclas ni medidas: el sobre ya viene listo para usar.' },
      { q: '¿Mancha la piel?', a: 'Como todo cubre canas, puede teñir levemente la piel o las uñas si no se enjuaga bien. Conviene usar guantes y enjuagar la frente y las orejas al terminar.' },
      { q: '¿Cómo pago?', a: 'Pagas cuando lo recibes, en efectivo o con tarjeta de débito. El envío es gratis a todo Chile.' },
    ],
    formulaRotulo: 'Lo que trae',
    formulaTitulo: 'Un sobre, un retoque, cinco minutos.',
    formulaSub: 'Shampoo cubre canas negro en sobres de 25 ml, listos para usar. Caja de 10 sobres.',
    formula: [
      ['reloj', '5 minutos', 'Se aplica como un shampoo, se deja actuar 5 a 10 minutos y se enjuaga.'],
      ['gota', 'Dosis exacta', 'Cada sobre es una aplicación. No se seca, no se derrama y no se desperdicia.'],
      ['escudo', 'Sin amoníaco', 'Así lo declara el fabricante. Sin mezclas, sin medidas, sin olor fuerte.'],
      ['fibra', 'Cabello y barba', 'Color negro para cubrir canas en el cabello y en la barba.'],
      ['casa', 'En tu casa', 'Sin ir a la peluquería cada vez que asoman las canas.'],
      ['sol', 'Para él y para ella', 'Lo usan hombres y mujeres que quieren verse con el color parejo.'],
    ],
    comparaTitulo: 'Por qué en sobres y no en frasco',
    compara: [
      'Cada sobre es una dosis exacta: usas lo justo y el resto queda sellado, sin secarse ni derramarse.',
      'Cabe en el bolso o en la maleta: te lo llevas de viaje sin cargar un frasco.',
      'Con "Paga 1 y llévate 2" tienes 20 retoques; con "Paga 2 y llévate 3", 30.',
    ],
    nombre: 'Shampoo Cubre Canas Dexe',
    sub: 'Cubre las canas en 5 minutos, en tu casa · caja de 10 sobres de 25 ml · color negro',
    categoria: 'Belleza',
    foto: 'img/dexe-heroe.webp?v=1',
    fotos: ['img/dexe-caja.webp?v=1'],
    acento: '#84B348', acento2Manual: '#18181B',   /* James 14-10: botón con el color del producto = verde real del logo Dexe (medido en la foto); negro #18181B de la caja como primario */
    desc: 'Shampoo cubre canas Dexe en sobres de 25 ml, color negro. Se aplica como un shampoo sobre el cabello húmedo, se deja actuar 5 a 10 minutos y se enjuaga. Cada sobre es una aplicación; la caja trae 10. Sin amoníaco según el fabricante. Para hombres y mujeres, en cabello y barba.',
    puntos: [
      'Cubre las canas en una sola aplicación de 5 minutos',
      '10 sobres de 25 ml por caja: un sobre, un retoque',
      'Sin amoníaco, sin mezclas, listo para usar',
      'Color negro para cabello y barba',
      'Para hombres y mujeres',
    ],
    /* "antes" = lo que valdrían las cajas a $24.500 cada una (el gancho dice "paga una"). Tachados a la espera del OK de James. */
    packs: [
      { cant: 2, precio: 24500, antes: 49000, texto: 'Paga 1 y llévate 2 · 2 cajas, 20 sobres' },
      { cant: 3, precio: 29500, antes: 73500, texto: 'Paga 2 y llévate 3 · 3 cajas, 30 sobres' },
    ],
    popular: 0,   /* James 14-10: se impulsa "Paga 1 y llévate 2" */
  },
  {
    /* 13-10 · COLÁGENO NEOCELL Bio-Peptides 567 g — Dropi 142607 (VITALCOM), costo $6.500. Lo trajo James (Dropdata 27/30 días
       con venta, ~70/día) y 11 anunciantes lo pautan en Meta Chile. Escalera APROBADA por James 13-10 ("dale"): 1 frasco $22.500 ·
       2 $34.500 (la que se impulsa: deja $13.800) · 3 $42.500 = $500 bajo el más barato (Clicka 22.990 · Tu compra segura 34.990/42.990).
       Diseño propio (neocell.css/.js), catálogo de la skill ui-ux-pro-max 13-10: celeste #0EA5E9 / #38BDF8 (el del frasco), botón naranja
       #EA580C, letra Outfit + Work Sans; para hombres y mujeres (James: "el rosado no queda bien").
       🔴 SUPLEMENTO ALIMENTARIO (D.S. 977/96, igual que la clorofila): nada de "cura", "trata" ni "previene" enfermedades. */
    id: 'neocell', unidad: 'frasco', promo: 2, promoAntesDelPack: true,   /* la promo usa el tachado del pack de 2 ($49.900), no el +80 % */
    /* video REAL (TikTok @sam_orellana_ 7610255091370626317: el mismo pote celeste de círculos blancos), sin textos ni marcas
       ajenas: abre el pote, saca la medida, el cabello y el frasco de frente. NADA con IA. */
    video: 'img/neo-ficha.mp4?v=1',
    /* 13-10 · reseñas REALES de Falabella Chile y Perú de colágeno en polvo (+ 1 del NeoCell, Susana), copiadas tal cual,
       sin foto (eran envases de otras marcas) y sin las de cápsulas, sobres, sabores u otras marcas
       (_kn_scratch/neocell/_resenas_a_pagina.js). NINGUNA escrita por nosotros. */
    resenasRotulo: 'Lo que dicen quienes toman colágeno en polvo',
    resenasFuente: 'Opiniones reales de compradores de colágeno en polvo, tal como las escribieron.',
    resenasMas: 'Más opiniones de quienes toman colágeno',
    resenasResumen: { total: 99, nota: 4.9, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 90, 4: 9 } },
    /* 14-10 · James: "mínimo 100… unos tres con imágenes… nombres latinos". 3 con foto = personas reales con NUESTRO pote en TikTok
       (Verónica @vero.sin.filtro, Mike Narváez @oneredmike, Sam Orellana @sam_orellana_), con sus palabras y un cuadro de su video;
       el resto, reseñas reales de Falabella CL/CO/PE de colágeno en polvo (_kn_scratch/neocell/_resenas_100_a_pagina.js). Tal cual. */
    resenasReales: [
      { nombre: 'Verónica', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-neocell/n01.webp?v=1', texto: 'Es este de NeoCell porque es hidrolizado y tiene 20 gramos de colágeno, que es lo más que yo he visto en un colágeno. Además de los 20 gramos de colágeno, también tiene 18 gramos de proteína.' },
      { nombre: 'Mike Narváez', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-neocell/n02.webp?v=1', texto: 'Yo el que uso es el NeoCell, el grass-fed, no sabe a nada, no huele a nada, lo puedes añadir en café, jugo, agua, lo que te dé la gana.' },
      { nombre: 'Sam Orellana', comuna: '', fecha: '', estrellas: 5, foto: 'img/resenas-neocell/n03.webp?v=1', texto: 'Este colágeno no te trae sabor, no te trae color, por eso lo puedes disolver en tu bebida favorita. Yo en lo particular me lo tomo con café y esto sabe delicioso.' },
      { nombre: 'Compra verificada', comuna: 'AliExpress', fecha: '', estrellas: 5, foto: 'img/resenas-neocell/n04.webp?v=1', texto: 'Primero, es muy fácil de usar. Se disuelve bien, especialmente en bebidas calientes como el café, y no tiene un sabor fuerte, lo cual valoro mucho. He notado que mi piel se ve más hidratada y se siente más suave. No es un producto milagroso, pero con consistencia, sí noto una diferencia.' },
      { nombre: 'Compra verificada', comuna: 'AliExpress', fecha: '', estrellas: 5, foto: 'img/resenas-neocell/n05.webp?v=1', texto: 'Excelente collagen me encanta tiene muchos bendicios' },
      { nombre: 'Romina rivera', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, desde que lo tomo ya no se rompen mis uñas lo compre por los buenos comentarios que tiene el producto veremos con el tiempo si cumple con lo que promete :)' },
      { nombre: 'Patricia', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente producto e notado un cambio muy notorio en mi piel y en el dolor de las articulaciones además y no se si tendrá que ver,pero no me e resfriado' },
      { nombre: 'Anita', comuna: '', fecha: '', estrellas: 5, texto: 'Adquirí este producto para que ayude a mi madre con su problema en las rodillas y está teniendo resultados favorables por su consumo diario.' },
      /* 14-10 James: "cinco con imagen… búscalas en AliExpress". Reseñas REALES del NeoCell Collagen Bio-Peptides en AliExpress
         (artículo 1005012194402082, _kn_scratch/neocell/_ali_neocell.json), foto del cliente; texto traducido por AliExpress, frases tal cual. */
      { nombre: 'Patricia', comuna: '', fecha: '', estrellas: 5, texto: 'Tamaño real, sabor agradable y lo mejor es que las molestias en mis articulaciones de los pies están en franca regresión Lo máximo' },
      { nombre: 'Caro', comuna: '', fecha: '', estrellas: 5, texto: 'Después de 7 días usándolo noté que mis uñas ya no se quebraban, si hace eso por ellas imagino lo que hará por mís articulaciones' },
      { nombre: 'Mary', comuna: '', fecha: '', estrellas: 5, texto: 'Colágeno hidrolizado es muy bueno por sus propiedades hay ser constante para seguir adelante y tener una piel hermosa y fuerte' },
      { nombre: 'Melany', comuna: '', fecha: '', estrellas: 5, texto: 'Me encanta desde que comencé a tomarlo automáticamente deje de sentir dolor de rodillas y hombros al entrenar 1000/10' },
      { nombre: 'Mara', comuna: '', fecha: '', estrellas: 5, texto: 'desde que lo tomo,ya no se me cae el pelo y mis uñas están más fuertes, además me sirve para mí dolor de huesos' },
      { nombre: 'Angela', comuna: '', fecha: '', estrellas: 5, texto: 'Este colageno es de facil absorción y mi padre ha sentido mejoría en sus rodillas, lo recomiendo totalmente.' },
      { nombre: 'Jackelin', comuna: '', fecha: '', estrellas: 5, texto: 'El producto cumple con su función. Se lo regalé a mi papá y el dolor en la articulacion de la rodilla' },
      { nombre: 'María Teresa', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es de buena calidad, ayuda mucho con las articulaciones y fortifica todos los ligamentos' },
      { nombre: 'Maria', comuna: '', fecha: '', estrellas: 5, texto: 'Es un producto que otorga resultados inmediatos dejando la piel súper hidratada con un glow up lindo' },
      { nombre: 'Esther', comuna: '', fecha: '', estrellas: 5, texto: 'Es muy bueno desde la primera toma me bajó un montón el dolor de rodilla … se los recomiendo' },
      { nombre: 'Andrea', comuna: '', fecha: '', estrellas: 5, texto: 'no tiene Mal savor y me a quitado las molestias dela rodilla y mi piel se ve mas radiante' },
      { nombre: 'Miguelon', comuna: '', fecha: '', estrellas: 5, texto: 'Rodillas nuevas, como las tenía hace 20años. Me va súper bien. Reecontra recomendado.' },
      { nombre: 'Luis', comuna: '', fecha: '', estrellas: 5, texto: 'Desde que tomo con cafecito todos los días me he sentido mejor y más firme de huesos' },
      { nombre: 'Franco', comuna: '', fecha: '', estrellas: 5, texto: 'luego de unos meses de tomarlo ya no me tronan la rodilla y cadera' },
      { nombre: 'Monica Rosales', comuna: '', fecha: '', estrellas: 5, texto: 'Maravilloso, me calmó mi dolor de cadera!! me siento muy bien!!' },
      { nombre: 'Marcelo', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente Producto, estoy viendo cambios en mi piel excelentes' },
      { nombre: 'Lidia', comuna: '', fecha: '', estrellas: 5, texto: 'Muy bueno ; ayuda a mantener sanas las articulaciones' },
      { nombre: 'Alfredo', comuna: '', fecha: '', estrellas: 5, texto: 'Anoche lo tomé y me siento mucho mejor de la rodilla.' },
      { nombre: 'Michelle', comuna: '', fecha: '', estrellas: 5, texto: 'Buena calidad, me ayuda con los dolores articulares' },
      { nombre: 'Camila', comuna: '', fecha: '', estrellas: 4, texto: 'Buen producto, no tiene sabor asiq se puede mezclar con batido de proteinas o jugo sin cambiar consistencia o el sabor inicial del batido. Si lo volvería a comprar. Le doy 4 estrellas porque fué enviado en una caja de fruna, lo que le quota seriedad a la empresa que vende' },
      { nombre: 'GLORITA', comuna: '', fecha: '', estrellas: 5, texto: 'UN POCO GRANDE EL ENVASE, NO VIENE CON CUCHARA DOSIFICADORA, PERO TIENE BONITA PRESENTACIÓN Y LO TOME CON LECHE, NO SE SIENTE NINGUN SABOR DESAGRADABLE Y SE DISUELVE BIEN, ESPERARE LOS RESULTADOS AHORA' },
      { nombre: 'Dayan', comuna: '', fecha: '', estrellas: 5, texto: 'Viene en tarro, si lo consumen traten de hacerlo con yogurt porque yo lo probé con te o cafe y no es rico el sabor :/ . Pero con yogurt te queda una sensación con gusto a poco.' },
      { nombre: 'Rocio', comuna: '', fecha: '', estrellas: 5, texto: 'Me encanta, no me animaba a comprar porque dicen que el colageno sabe mal, pero este lo mezclo con leche en la mañana y no sabe a nada, me encanta' },
      { nombre: 'Gaby', comuna: '', fecha: '', estrellas: 4, texto: 'Tal cual la descripción. Tiene un sabor aceptable, se disuelve fácil. No se si se notará el efecto pero hasta ahora bien.' },
      { nombre: 'Eduardo', comuna: '', fecha: '', estrellas: 5, texto: 'El producto tiene buen sabor, se disuelve bien, y rinde harto. Por lo cual es uno de los más convenientes del mercado' },
      { nombre: 'Pilar', comuna: '', fecha: '', estrellas: 5, texto: 'Me tomo uno diario, con jugo o leche con platano, también lo agrego al yogurt queda muy rico, me lo tomo con gusto!' },
      { nombre: 'Daniela', comuna: '', fecha: '', estrellas: 5, texto: 'Primer colageno que efectivamente no tiene sabor. Muy versátil.. veremos los resultados en el futuro..' },
      { nombre: 'Miriam', comuna: '', fecha: '', estrellas: 5, texto: 'Me gusto el formato, ideal para viajes y sin sabor para pinerlo en jugos cafe y leche.. Gracias' },
      { nombre: 'Stephanie', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente producto muy buena calidad sabor exquisito cremoso no se siente en los batidos' },
      { nombre: 'Carolaine', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde a la foto exelente calidad, se disuelve rápido' },
      { nombre: 'Romina Rubilar', comuna: '', fecha: '', estrellas: 5, texto: 'Me gusto es fácil de disolver y lo puedes mezclar con yogurt o café' },
      { nombre: 'Mario', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto se disuelve sin ningún problema. Feliz con la compra' },
      { nombre: 'María José', comuna: '', fecha: '', estrellas: 5, texto: 'Se disuelve facil y tiene muy buen sabor' },
      { nombre: 'María', comuna: '', fecha: '', estrellas: 5, texto: 'Producto sin sabor . Recomendable.' },
      { nombre: 'Leslie', comuna: '', fecha: '', estrellas: 5, texto: 'Se diluye bien Buen sabor' },
      { nombre: 'Valentina', comuna: '', fecha: '', estrellas: 5, texto: 'Lo bueno q no tiene sabor' },
      { nombre: 'PAMELA', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño es igual al mostrado en la foto , de muy buena calidad, facil de disolver , facil de preparar y sobre todo muy , muy bueno ...es mi segundo pote ..' },
      { nombre: 'Juan', comuna: '', fecha: '', estrellas: 5, texto: 'El producto conforme a lo indicado la experiencia muy fluida en tamaño correspondiente de lo indicado en foto y la calidad del producto muy buena' },
      { nombre: 'Estefania', comuna: '', fecha: '', estrellas: 5, texto: 'Son los mejores peptidos de colágeno ya es segunda oportunidad que los compro y me encantan, los sabores son ricos y suaves por eso me gustan' },
      { nombre: 'Carolina', comuna: '', fecha: '', estrellas: 5, texto: 'Tiene rico sabor y me a Ayudado a no comer tanto Recién llevo tomándolo 2 semanas así que no veo más resultados por ahora' },
      { nombre: 'Angela', comuna: '', fecha: '', estrellas: 5, texto: 'Segunda compra, hago la reseña después de casi tres meses de uso, muy eficaz, altamente recomendado.' },
      { nombre: 'Valeska', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño es igual a la foto de muy buena calidad El tamaño es igual a la foto de muy buena calidad' },
      { nombre: 'Camila', comuna: '', fecha: '', estrellas: 5, texto: 'Me gustó… es super liviano, no tiene olor, tampoco sabor. Yo lo mezclo con un scooo de proteína' },
      { nombre: 'Marco', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño es cual indica el producto, su calidad es la ideal y me viene funcionando genial' },
      { nombre: 'Marcela', comuna: '', fecha: '', estrellas: 4, texto: 'Es igual a la foto, lo único es que el sabor no es muy rico igual que todos los colágenos' },
      { nombre: 'Gianmarco', comuna: '', fecha: '', estrellas: 4, texto: 'Aún no tengo resultados ya que voy tomando casi dos semanas pero si siento una mejoría' },
      { nombre: 'Diego', comuna: '', fecha: '', estrellas: 5, texto: 'Tamaño y producto, excelente calidad muy aparte de lo que aporta y ayuda a uno' },
      { nombre: 'Barbara', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente producto 100% recomendado exquisito sabor lo recomiendo al 1000%' },
      { nombre: 'Susana', comuna: '', fecha: '', estrellas: 5, texto: 'Si el tamaño es buenísimo porque dura el mes Y la calidad lo estoy viendo' },
      { nombre: 'Andrea', comuna: '', fecha: '', estrellas: 5, texto: 'Si es igual al de la foto el tamaño, increible colágeno... Yo quede feliz' },
      { nombre: 'Adriana Ruiz', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la foto, el tamaño corresponde, y la descripcion corresponde.' },
      { nombre: 'Lucila', comuna: '', fecha: '', estrellas: 5, texto: 'Es buena Calidad. pero el tarro es muy grande para la cantidad que trae' },
      { nombre: 'Raúl Junior', comuna: '', fecha: '', estrellas: 5, texto: 'Te rejuvenece y te da fuerza en todo el cuerpo. Muy bueno y recomendado' },
      { nombre: 'Amparito', comuna: '', fecha: '', estrellas: 5, texto: 'Muy buen producto. Igual al de la foto muy bueno me a echo muy BN' },
      { nombre: 'Nicol', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde y su sabor es súper rico, lo recomiendo' },
      { nombre: 'Carmen', comuna: '', fecha: '', estrellas: 5, texto: 'Todavía no puedo ver los resultados, pero debiese fincionar.' },
      { nombre: 'Marco', comuna: '', fecha: '', estrellas: 5, texto: 'Cumple la calidad, cumple la capacidad y eficiente en su uso' },
      { nombre: 'Mariannys', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente tamaño producto facilidad de usar y buena calidad' },
      { nombre: 'Susana Urzua', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual a la de la foto, cumple con su función. Lo ame 😍' },
      { nombre: 'Lourdes Pinto', comuna: '', fecha: '', estrellas: 5, texto: 'Lo estoy tomando hace poco espero que tenga los resultados' },
      { nombre: 'Angela', comuna: '', fecha: '', estrellas: 5, texto: 'TERCERA VEZ QUE COMPRO Y ESTOY CONTENTA CON LOS RESULTADOS' },
      { nombre: 'Sebastian', comuna: '', fecha: '', estrellas: 5, texto: 'Producto de buena calidad, buen sabor, volveré a comprar' },
      { nombre: 'Loreto', comuna: '', fecha: '', estrellas: 5, texto: 'Muy rico su sabor y cumple todo lo k buscaba recomendado' },
      { nombre: 'Janet', comuna: '', fecha: '', estrellas: 5, texto: 'Los resultados los percibí a partir de la segunda semana' },
      { nombre: 'Valeria', comuna: '', fecha: '', estrellas: 5, texto: 'Tiene mejor sabor que otros colagenos que he probado' },
      { nombre: 'Franccesca', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño corresponde espero tener buenos resultados' },
      { nombre: 'Luis Gelvez', comuna: '', fecha: '', estrellas: 5, texto: 'Buen tamaño, es el mismo ofrecido en la publicacion' },
      { nombre: 'Valeska', comuna: '', fecha: '', estrellas: 4, texto: 'El tamaño es igual a la foto de muy buena calidad' },
      { nombre: 'Luciano', comuna: '', fecha: '', estrellas: 5, texto: 'Es un buen producto ,,ya probado hace un tiempo..' },
      { nombre: 'Josefina', comuna: '', fecha: '', estrellas: 5, texto: 'Me encantó, tiene buen sabor, esperaré los resuy' },
      { nombre: 'Vanessa', comuna: '', fecha: '', estrellas: 5, texto: 'Super bueno, de alta calidad y buenos resultados' },
      { nombre: 'Ricardo', comuna: '', fecha: '', estrellas: 5, texto: 'Siempre lo consumo y si cumple con lo prometido' },
      { nombre: 'Macarena', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño corresponde, y es excelente calidad' },
      { nombre: 'Julia', comuna: '', fecha: '', estrellas: 5, texto: 'Es un excelente producto y de agradable sabor' },
      { nombre: 'Luis', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto, buen tamaño de la presentación' },
      { nombre: 'Evelyn', comuna: '', fecha: '', estrellas: 5, texto: 'El tamaño es igual a la foto y buena calidad' },
      { nombre: 'Ricardo', comuna: '', fecha: '', estrellas: 5, texto: 'Lo acabo de abrir y cumple con lo prometido' },
      { nombre: 'Fredy', comuna: '', fecha: '', estrellas: 5, texto: 'Es un producto excelente que me ayuda mucho' },
      { nombre: 'Esteban', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente producto, cumple con su función' },
      { nombre: 'Celeste', comuna: '', fecha: '', estrellas: 5, texto: 'Es muy buen producto exelentes resultados' },
      { nombre: 'Claudia', comuna: '', fecha: '', estrellas: 5, texto: 'Me encantó 💕 lo voy recomendar..saludos' },
      { nombre: 'Victor', comuna: '', fecha: '', estrellas: 5, texto: 'Producto tal cual la foto y de calidad' },
      { nombre: 'Elvira', comuna: '', fecha: '', estrellas: 5, texto: 'Tamaño corresponde y muy buena calidad' },
      { nombre: 'Camila', comuna: '', fecha: '', estrellas: 4, texto: 'Lo consumo hace tiempo. Buen producto.' },
      { nombre: 'Cynthya', comuna: '', fecha: '', estrellas: 5, texto: 'Es igual al de la foto y buena calidad' },
      { nombre: 'Jeannette', comuna: '', fecha: '', estrellas: 5, texto: 'Es excelente calidad igual a la foto' },
      { nombre: 'Faviola', comuna: '', fecha: '', estrellas: 5, texto: 'Fácil de preparar y sabor exquisito.' },
      { nombre: 'Elizabeth', comuna: '', fecha: '', estrellas: 5, texto: 'Buen producto es igual al de la foto' },
      { nombre: 'Mary', comuna: '', fecha: '', estrellas: 5, texto: 'He probado con varios, y es el mejor' },
      { nombre: 'Benjanin', comuna: '', fecha: '', estrellas: 5, texto: 'El producto es de muy buena calidad' },
      { nombre: 'Carolina', comuna: '', fecha: '', estrellas: 4, texto: 'buen producto. feliz con mi compra' },
      { nombre: 'Claudia Zapata Mora', comuna: '', fecha: '', estrellas: 5, texto: 'Excelente el tamaño y dura el mes' },
      { nombre: 'Viviana Palomino', comuna: '', fecha: '', estrellas: 5, texto: 'lo tomo hace 2 meses , muy bueno' },
    ],
    antesDespues: 'img/neo-ba-hombre.webp?v=1',   /* 14-10 James: "deja la del señor" (v4: rodillas rígidas → más movimiento). Imagen ilustrativa */
    antesDespuesSub: 'Con los años el cuerpo produce menos colágeno y se nota al moverse, en la piel y en la energía del día.',
    preguntas: [
      { q: '¿Cómo se toma?', a: 'Una medida al día (20 g) disuelta en café, agua, jugo, leche o un batido. No tiene sabor, así que no cambia el gusto de lo que tomas.' },
      { q: '¿Cuánto dura un frasco?', a: 'Cada frasco trae 567 g: alrededor de 28 porciones, casi un mes tomando una medida diaria.' },
      { q: '¿Sirve para hombres y mujeres?', a: 'Sí. Lo pueden tomar hombres y mujeres adultos como parte de su alimentación diaria.' },
      { q: '¿Tiene sabor?', a: 'No. Es colágeno en polvo sin sabor que se disuelve fácil, en frío o en caliente.' },
      { q: '¿Cuándo se notan los cambios?', a: 'Depende de cada persona. Lo importante es tomarlo todos los días: por eso conviene el pack de 2 o 3 frascos.' },
      { q: '¿Cómo pago?', a: 'Pagas cuando lo recibes, en efectivo o con tarjeta de débito. El envío es gratis a todo Chile.' },
    ],
    formulaRotulo: 'Lo que aporta',
    formulaTitulo: '20 g de colágeno en cada medida.',
    formulaSub: 'Colágeno hidrolizado en polvo, sin sabor, para tomar todos los días.',
    formula: [
      ['sol', 'Piel', 'El colágeno es parte de la piel: ayuda a que se vea más firme y luminosa.'],
      ['fibra', 'Cabello', 'Un aporte diario de proteína para un cabello que se ve más fuerte.'],
      ['escudo', 'Uñas', 'Para uñas que se ven más resistentes.'],
      ['rayo', 'Articulaciones y huesos', 'El colágeno también forma parte de articulaciones y huesos.'],
      ['agua', 'Sin sabor', 'Se disuelve en café, agua, jugo o batido sin cambiar el gusto.'],
      ['casa', 'Una medida al día', '20 g por porción · 567 g, unas 28 porciones por frasco.'],
    ],
    comparaTitulo: 'Por qué en polvo',
    compara: [
      'Una medida trae 20 g de colágeno: lo que en cápsulas serían muchas pastillas al día.',
      'Sin sabor: lo agregas al café de la mañana y listo, sin cambiar tu rutina.',
      'Con el pack de 2 frascos tienes para casi dos meses seguidos.',
    ],
    nombre: 'Colágeno NeoCell Bio-Peptides',
    sub: 'Una medida al día en tu café: 20 g de colágeno para piel, cabello, uñas y articulaciones',
    categoria: 'Salud',
    foto: 'img/neo-heroe.webp?v=1',
    fotos: ['img/neo-pasos.webp?v=1'],   /* 14-10: imágenes nuevas (James), solo el héroe se mantiene */
    acento: '#EA580C', acento2Manual: '#0EA5E9',   /* catálogo de la skill ui-ux-pro-max 13-10: botón naranja sobre celeste */
    desc: 'Colágeno hidrolizado en polvo NeoCell Collagen Bio-Peptides, frasco de 567 g. Cada medida aporta 20 g de colágeno. No tiene sabor: se disuelve en café, agua, jugo, leche o batidos, en frío o en caliente. Suplemento alimentario para hombres y mujeres adultos; trae alrededor de 28 porciones.',
    puntos: [
      '20 g de colágeno en cada medida',
      'Para piel, cabello, uñas y articulaciones',
      'Sin sabor: en café, agua o batido',
      'Frasco de 567 g, unas 28 porciones',
      'Para hombres y mujeres',
    ],
    packs: [
      { cant: 1, precio: 22500, antes: 29900, texto: '1 frasco · 567 g' },
      { cant: 2, precio: 34500, antes: 49900, texto: '2 frascos · casi 2 meses' },
      { cant: 3, precio: 42500, antes: 64900, texto: '3 frascos · casi 3 meses' },
    ],
    popular: 1,   /* James 13-10: impulsar el de 2, el que deja $13.800 */
  },
  {
    /* Clorofila Líquida Benevolent 60 ml — Dropi 118999 · VITALCOM (Recoleta)
       🔴 OJO CON EL LENGUAJE. Es un SUPLEMENTO ALIMENTARIO y en Chile lo rige el
       Reglamento Sanitario de los Alimentos (D.S. 977/96). El art. 536 prohibe
       promocionarlo "para fines de diagnostico, prevencion o tratamiento de las
       enfermedades", y el art. 110 prohibe sugerir "efectos terapeuticos,
       curativos ni posologias".
       PROHIBIDO en esta ficha y en los copys: desintoxica, elimina toxinas,
       limpia la sangre o el higado, quema grasa, bajas de peso, cura, previene,
       y tambien decir cuantas gotas tomar. La competencia lo publica igual;
       ese es su riesgo, no el nuestro.
       PERMITIDO: "ayuda a", "favorece", "apoya", y los hechos del producto
       (sabor menta, sin alcohol, sin gluten, 60 ml, en gotas). */
    id: 'clorofila', unidad: 'frasco', promo: 2,
    video: 'img/clorofila.mp4?v=1',
    antesDespues: 'img/cl-ba.webp?v=1',
    antesDespuesSub: 'Cómo se siente el día con la digestión pesada e hinchada, y cómo se siente cuando el estómago está liviano y el aliento fresco desde la mañana.',
    preguntas: [
      { q: '¿Para qué sirve?', a: 'La gente la pide sobre todo por tres cosas: la digestión pesada después de comer, la hinchazón de la tarde y el aliento de la mañana. Se toma en un vaso de agua, todos los días. Es un suplemento alimentario: acompaña la rutina y no reemplaza una alimentación balanceada ni un tratamiento médico.' },
      { q: '¿En cuánto tiempo se nota?', a: 'Cada persona es distinta. Lo que más nos cuentan es que lo primero que sienten es el aliento fresco y la sensación de estar más livianos después de comer, con el uso diario constante.' },
      { q: '¿Cómo se toma?', a: 'Se disuelve en un vaso de agua fría y queda de un verde intenso. Puedes tomarlo en la mañana o en cualquier momento del día. La dosis sugerida viene indicada en la etiqueta del frasco.' },
      { q: '¿A qué sabe?', a: 'A menta suave. No sabe a pasto ni deja regusto amargo, que es lo que la mayoría teme antes de probarla.' },
      { q: '¿Cuánto dura un frasco?', a: 'El frasco trae 60 ml con gotero dosificador. Con un uso diario normal te rinde alrededor de un mes.' },
      { q: '¿Tiene alcohol o gluten?', a: 'No. Es libre de alcohol y libre de gluten, así viene declarado en el envase del fabricante.' },
      { q: '¿Se puede llevar en la cartera?', a: 'Sí. Son 60 ml en un frasco de vidrio con gotero, así que cabe en cualquier bolso y lo usas donde estés.' },
      { q: '¿Quién no debería tomarlo?', a: 'Por norma chilena, los suplementos alimentarios no se recomiendan para menores de 8 años, embarazadas ni mujeres amamantando, salvo indicación de un profesional. Y no reemplaza una alimentación balanceada.' },
    ],
    formulaRotulo: 'Para qué la usan',
    formulaTitulo: 'Para sentirte liviano después de comer, y con el aliento fresco desde la mañana.',
    formulaSub: 'Suplemento alimentario en formato líquido. Se disuelve en agua y no reemplaza una alimentación balanceada.',
    formula: [
      ['hoja', 'Digestión pesada', 'Ayuda a sentirte liviano después de las comidas abundantes, en vez de andar con el estómago cargado toda la tarde.'],
      ['gota', 'Hinchazón', 'Muchos la toman por la tarde, cuando el abdomen se siente inflado después de comer.'],
      ['hoja', 'Aliento fresco', 'Clorofila con sabor menta: la toman en la mañana para empezar el día con el aliento limpio.'],
      ['pluma', 'Un vaso verde al despertar', 'La rutina de la mañana de quienes ya la usan: agua fría, unas gotas y a arrancar el día liviano.'],
      ['escudo', 'Sin alcohol ni gluten', 'Declarado en el envase del fabricante. Se disuelve al instante, sin grumos.'],
      ['gota', 'Sabor menta, no a pasto', 'Es lo primero que preguntan. Un frasco de 60 ml con gotero rinde alrededor de un mes.'],
    ],
    comparaTitulo: 'Por qué en gotas y no en polvo ni en cápsulas',
    compara: [
      'Un vaso de agua verde en la mañana: se disuelve al instante, sin grumos ni batidora.',
      'El gotero dosifica solo y el frasco cabe en la cartera: la rutina no se rompe.',
      'Sabor menta que acompaña el aliento fresco, sin alcohol y sin gluten.',
    ],
    nombre: 'Clorofila Líquida Benevolent',
    sub: 'Para la digestión pesada, la hinchazón y el aliento de la mañana',
    categoria: 'Bienestar',
    foto: 'img/prod-clorofila.webp?v=1',
    fotos: ['img/prod-clorofila.webp?v=1', 'img/prod-clorofila-2.webp?v=1', 'img/prod-clorofila-3.webp?v=1'],
    /* Fotos de clientes (James, 10-sep). De las seis que mando entraron TRES.
       Las otras tres quedaron fuera por DOS motivos, no uno:
         1) son de OTRO frasco: etiqueta blanca con hojas y 1.500MG 30 DAY
            SUPPLY, no el Benevolent de banda verde que despachamos.
         2) esa etiqueta trae DETOX AND CLEANSE, WEIGHT MANAGEMENT SUPPORT,
            IMMUNE SUPPORT y SKIN HEALTH escritos y legibles. Publicar la foto
            es publicar el claim, y eso es justo lo que prohibe el D.S. 977/96. */
    fotosResenas: ['img/resenas-clorofila/rcl1.webp?v=1', 'img/resenas-clorofila/rcl2.webp?v=1', 'img/resenas-clorofila/rcl3.webp?v=1'],
    acento: '#5A9E2F',   /* el verde de la etiqueta Benevolent */
    desc: 'La clorofila líquida se toma en un vaso de agua, y la gente la pide por tres cosas: sentirse liviana después de comer, la hinchazón de la tarde y el aliento fresco de la mañana. Viene en frasco de 60 ml con gotero: unas gotas, el agua queda de un verde intenso y sabe a menta suave, no a pasto. Libre de alcohol y de gluten, declarado por el fabricante. Un frasco rinde alrededor de un mes. Es un suplemento alimentario: acompaña tu rutina diaria y no reemplaza una alimentación balanceada.',
    puntos: [
      'Digestión liviana después de comer',
      'Ayuda con la sensación de hinchazón de la tarde',
      'Aliento fresco desde la mañana, con sabor menta',
      'Un vaso de agua verde al día: se disuelve al instante',
      'Sin alcohol y sin gluten, declarado por el fabricante',
      'Frasco de 60 ml con gotero, rinde alrededor de un mes',
    ],
    packs: [
      /* mismo criterio del Organizador: el "antes" del primer pack es un 30%
         sobre el precio, y los de 2 y 3 son lo que costaria comprarlos sueltos.
         Escalera aprobada por James el 10-sep: 24.500 / 34.500 / 44.500. */
      { cant: 1, precio: 24500, antes: 31900, texto: '1 frasco · 60 ml' },
      { cant: 2, precio: 29500, antes: 49000, texto: '2 frascos · 120 ml' },
      { cant: 3, precio: 41500, antes: 73500, texto: '3 frascos · 180 ml' },
    ],
    popular: 2,
  },
  {
    /* Lymphoria Drenaje Linfático 60 ml — Dropi 159173 · VITALCOM (Recoleta)
       Precio aprobado por James el 11-sep: 24.500 / 29.500 / 39.500.
       🔴 LIMITE LEGAL. Suplemento alimentario (D.S. 977/96, arts. 110 y 536).
       TODA la competencia vende con «desinflama / adios hinchazon / elimina
       liquidos / en 7 dias», doctores falsos y antes/despues. Aca NO: ni
       hinchazon, ni retencion, ni celulitis, ni adelgaza, ni desintoxica, ni
       defensas, ni cuantas gotas tomar. Solo hechos del producto y de la compra.
       SELLOS: solo los que salen en TODAS las versiones del envase: vegano,
       sin gluten, sin transgenicos. «Sin alcohol» sale en la foto de Dropi y
       «sin alergenos» en el metraje; como no coinciden, no se afirma ninguno.
       El sabor a miel sale del sello «Tastes Like Honey» de la caja.
       SIN antes y despues, a proposito.
       OJO NOMBRE: «drenaje» ya lo atrapa el DRAINPRO en el panel, el bot de
       redes y la clasificacion por pagina. Por eso el nombre EMPIEZA con
       «Lymphoria», y en cada uno de esos sitios su regla va antes que la del polvo. */
    id: 'lymphoria', unidad: 'frasco', promo: 2,
    video: 'img/lymphoria.mp4?v=2',
    /* fotos REALES de clientes (las mando James, 11-sep). Hay manos de hombre
       y de mujer a proposito: el producto es unisex y la pagina no puede
       verse como algo solo para mujeres. */
    fotosResenas: ['img/resenas-lymphoria/rly1.webp?v=1', 'img/resenas-lymphoria/rly2.webp?v=1',
      'img/resenas-lymphoria/rly3.webp?v=1', 'img/resenas-lymphoria/rly4.webp?v=1',
      'img/resenas-lymphoria/rly5.webp?v=1'],
    /* La seccion «El cambio» de la tienda, en el mismo lugar que en la clorofila:
       despues de la garantia y antes de las preguntas. La foto compara la RUTINA
       (polvos y capsulas contra unas gotas), NUNCA el cuerpo: es suplemento y el
       D.S. 977/96 no deja prometer que desinflama, y Meta rechaza esos antes/despues. */
    antesDespues: 'img/ly-cambio.webp?v=1',
    antesDespuesSub: 'Cómo era la rutina con polvos y cápsulas, y cómo es con unas gotas en el vaso.',
    preguntas: [
      { q: '¿Para qué sirve?', a: 'Es un drenaje linfático en gotas. Está pensado para apoyar el funcionamiento del sistema linfático, acompañar el equilibrio natural de líquidos del organismo y sumarse a una rutina de alimentación equilibrada y actividad física. Así lo declara su envase, que lo presenta como «traditional lymphatic support». Es un suplemento alimentario: acompaña tu alimentación y no la reemplaza.' },
      { q: '¿Cómo se toma?', a: 'Se agregan unas gotas a un vaso de agua o de jugo, en el momento del día que prefieras. La dosis sugerida viene indicada en la etiqueta del frasco.' },
      { q: '¿A qué sabe?', a: 'A miel. Así lo declara la propia caja con su sello «Tastes Like Honey».' },
      { q: '¿Qué trae dentro?', a: 'Una mezcla de 300 mg de extractos de cuatro hierbas: cleavers (Galium aparine), flor de trébol rojo (Trifolium pratense), raíz de stillingia (Stillingia sylvatica) y corteza de fresno espinoso (Zanthoxylum americanum). La base es agua purificada, glicerina, maltitol y saborizante, con sorbato de potasio como conservante. Todo eso viene declarado en la etiqueta del frasco.' },
      { q: '¿Cuánto me dura?', a: 'Depende de la dosis que indica la etiqueta. Por eso la mayoría se lleva el pack de 2 frascos: sale más conveniente y no se queda sin.' },
      { q: '¿Es vegano?', a: 'Sí. El envase lo declara vegano, sin gluten y sin transgénicos.' },
      { q: '¿Se puede llevar en la cartera?', a: 'Sí. Es un frasco de 60 ml con gotero, así que cabe en cualquier bolso y lo usas donde estés.' },
      { q: '¿Quién no debería tomarlo?', a: 'Por norma chilena, los suplementos alimentarios no se recomiendan para menores de 8 años, embarazadas ni mujeres amamantando, salvo indicación de un profesional. No reemplaza una alimentación balanceada.' },
    ],
    /* Las cuatro hierbas SALEN DE LA ETIQUETA del frasco (Supplement Facts,
       leida cuadro por cuadro del metraje real): mezcla de 300 mg con extractos
       de cleavers, trebol rojo, stillingia y fresno espinoso. Se dice QUE trae
       y de donde viene cada una; NO se dice que curen ni que desinflamen, y la
       posologia de la etiqueta (1-2 goteros) NO se publica: el D.S. 977/96 la
       prohibe en publicidad. */
    formulaRotulo: 'Qué trae dentro',
    formulaTitulo: 'Cuatro hierbas en una misma mezcla.',
    formulaSub: 'Lo que declara la etiqueta del fabricante: 300 mg de extractos herbales por porción, en base líquida con sabor a miel.',
    formula: [
      ['hoja', 'Cleavers · Galium aparine', 'Se usa la parte aérea. Es la hierba que le da nombre a este tipo de fórmulas en la herbolaría europea.'],
      ['hoja', 'Trébol rojo · Trifolium pratense', 'Se usa la flor. Clásica de las mezclas herbales de primavera.'],
      ['hoja', 'Stillingia · Stillingia sylvatica', 'Se usa la raíz, de uso tradicional en la herbolaría del sur de Estados Unidos.'],
      ['hoja', 'Fresno espinoso · Zanthoxylum americanum', 'Se usa la corteza. Es la cuarta del grupo en la etiqueta.'],
      ['gota', 'La base líquida', 'Agua purificada, glicerina, maltitol y saborizante, con sorbato de potasio como conservante.'],
      ['escudo', 'Vegano, sin gluten y sin transgénicos', 'Los tres sellos que trae impresos la caja del fabricante.'],
    ],
    comparaTitulo: 'Por qué en gotas y no en cápsulas',
    compara: [
      'Se mezcla en tu agua o tu jugo: no hay que tragar pastillas.',
      'El gotero dosifica solo: nada de contar cápsulas.',
      'Sabor a miel, vegano y sin gluten.',
    ],
    nombre: 'Lymphoria Drenaje Linfático',
    sub: 'Extractos de hierbas en gotas, con sabor a miel',
    categoria: 'Bienestar',
    foto: 'img/prod-lymphoria.webp?v=1',
    fotos: ['img/prod-lymphoria.webp?v=1', 'img/ly-llega1.webp?v=1'],
    acento: '#1E4D3B',   /* el verde bosque de la caja; distinto al verde de la clorofila */
    /* OJO con el lenguaje (D.S. 977/96, arts. 110 y 536): un suplemento no puede
       prometer que desinflama, que baja la hinchazon o la retencion, que adelgaza,
       desintoxica o sube las defensas, ni dar la posologia. Lo que SI se puede
       decir es que es, como se toma y QUE DECLARA EL FABRICANTE en su envase.
       Por eso lo del sistema linfatico va citado como declaracion de la caja
       («traditional lymphatic support»), no como promesa nuestra. */
    /* Corto a proposito (James, 11-sep: «muy cargada de texto, haz un mix»):
       el parrafo cuenta que es y como se toma, y los puntos NO lo repiten. */
    /* PARA QUE SIRVE va PRIMERO (James, 11-sep: «es una landing de venta,
       tiene que convertir»). Lo que se promete es lo que declara el proveedor
       en su ficha, citado como suyo. NO se dice que desinflama, que baja la
       hinchazon o la retencion, ni se da la dosis: eso lo prohibe el
       D.S. 977/96 y Meta rechaza los anuncios que lo dicen. */
    /* CORTO (James, 11-sep: «esa seccion esta demasiado larga»). El detalle
       —las cuatro hierbas, los 300 mg y como se toma— vive en «Que trae
       dentro» y en las preguntas frecuentes, no aca. */
    desc: 'Un drenaje linfático en gotas, pensado para apoyar el funcionamiento del sistema linfático y acompañar el equilibrio natural de líquidos del organismo. Así lo declara su envase: «traditional lymphatic support». Es un suplemento alimentario, no un medicamento.',
    puntos: [
      'Apoya el funcionamiento del sistema linfático',
      'Acompaña el equilibrio natural de líquidos del organismo',
      'Cuatro hierbas: cleavers, trébol rojo, stillingia y fresno espinoso',
      'Se toma en gotas: nada de cápsulas ni de polvos con grumos',
      'Sabor a miel · vegano, sin gluten y sin transgénicos',
      'Pagas al recibir, con envío gratis a todo Chile',
    ],
    packs: [
      /* mismo criterio de la clorofila: el «antes» del primer pack es un 30%
         sobre el precio, y los de 2 y 3 son lo que costaria comprarlos sueltos */
      { cant: 1, precio: 24500, antes: 31900, texto: '1 frasco · 60 ml' },
      { cant: 2, precio: 29500, antes: 49000, texto: '2 frascos · 120 ml' },
      { cant: 3, precio: 39500, antes: 73500, texto: '3 frascos · 180 ml' },
    ],
    popular: 1,   /* el pack de 2, el MAS VENDIDO de la placa de James */
  },
  {
    /* promo = el `cant` del pack que se destaca, NO la posicion.
       Aqui cant va en CAJAS de 10, asi que el pack de 60 parches es cant 6. */
    id: 'kinoki', unidad: 'caja de 10', promo: 6,
    fotosResenas: ['img/resenas-kinoki/rk1.webp?v=1','img/resenas-kinoki/rk2.webp?v=1','img/resenas-kinoki/rk3.webp?v=1','img/resenas-kinoki/rk4.webp?v=1','img/resenas-kinoki/rk5.webp?v=1','img/resenas-kinoki/rk6.webp?v=1','img/resenas-kinoki/rk7.webp?v=1','img/resenas-kinoki/rk8.webp?v=1','img/resenas-kinoki/rk9.webp?v=1'],
    antesDespues: 'img/prod-kinoki-ba.webp?v=1',
    antesDespuesSub: 'El mismo día largo de pie: cómo terminas la jornada y cómo amaneces después de usarlos.',
    /* OJO con el lenguaje: nada de curar ni de limpiar la sangre. Los que llevan
       95-98 dias pauteando esto en Chile venden por descanso y pies ligeros. */
    preguntas: [
      { q: '¿Cómo se usan?', a: 'Sobre la piel limpia y seca, pegas un parche en la planta de cada pie antes de dormir y lo dejas toda la noche. En la mañana lo retiras y lo botas.' },
      { q: '¿Cuántos trae cada caja?', a: '10 parches por caja, o sea cinco noches completas para los dos pies. Cada parche viene sellado por separado.' },
      { q: '¿Por qué amanece oscuro?', a: 'Es la reacción de los extractos de bambú y hierbas con la humedad y el calor del pie durante la noche. Que cambie de color es señal de que estuvo bien puesto.' },
      { q: '¿Se pueden usar todas las noches?', a: 'Sí. La mayoría los usa dos o tres veces por semana, sobre todo los días en que estuvo mucho rato de pie.' },
    ],
    formulaRotulo: "Qué llevan dentro",
    formulaTitulo: "Se pegan solos y actúan de noche.",
    formulaSub: "Vinagre de bambú y hierbas prensadas en una almohadilla sellada. Uso externo: no se toma nada.",
    formula: [["hoja","Vinagre de bambú","El ingrediente base, usado hace siglos en Asia."],["hoja","Polvo de bambú","Absorbe la humedad del pie durante la noche."],["sol","Tourmalina","Aporta la sensación de calor suave en la planta."],["hoja","Loquat y hierbas","Extractos vegetales de aroma herbal."],["llave","Adhesivo en todo el borde","Se queda firme aunque te muevas durmiendo."],["escudo","Sellado uno por uno","Cada parche en su sobre: no se humedece antes de usarlo."]],
    comparaTitulo: "¿Qué los hace diferentes?",
    compara: ["Adhesivo en todo el borde: no se sueltan a media noche.","Vienen sellados uno por uno, así no pierden fuerza en la caja.","Uso externo y directo: no hay que tomar nada ni mojar el pie."],
    nombre: 'Parches Kinoki para Pies',
    sub: 'Te los pones al dormir y amaneces con los pies ligeros',
    categoria: 'Bienestar',
    foto: 'img/prod-kinoki.webp?v=1',
    fotos: ['img/prod-kinoki.webp', 'img/prod-kinoki-2.webp', 'img/prod-kinoki-3.webp'],
    acento: '#1F7A3D',   /* el verde de la caja Kinoki */
    desc: 'Son parches de uso nocturno con vinagre de bambú, polvo de bambú, tourmalina y extractos de hierbas. Se pegan en la planta de cada pie antes de dormir y se dejan toda la noche: no hay que mojarlos, ni untar nada, ni esperar. En la mañana los retiras y los botas. Cada caja trae 10 parches, o sea cinco noches para los dos pies, y cada uno viene sellado por separado. Pensados para quien pasa el día de pie y termina la jornada con los pies pesados y calientes. Son de uso externo: se aplican sobre la piel, no se ingiere nada.',
    puntos: [
      'Un parche en cada planta, antes de dormir',
      '10 parches por caja: cinco noches para los dos pies',
      'Se pegan solos, sin mojar ni untar nada',
      'Vinagre de bambú, tourmalina y extractos de hierbas',
      'Uso externo: no se ingiere nada',
    ],
    packs: [
      { cant: 3, precio: 19500, antes: 29900, texto: '30 parches' },
      { cant: 6, precio: 25500, antes: 45900, texto: '60 parches' },
      { cant: 9, precio: 32500, antes: 62900, texto: '90 parches' },
    ],
    popular: 2,
  },
  {
    /* 28-10 · NEURAZENX NERVE SUPPORT — Dropi 147557 (NIBRESMA; "neil" en Dropdata), costo $5.500, 60 cápsulas, alfa lipoico 600.
       Dropdata 28-10: ~110/día la última semana, 6 semanas subiendo. Meta CL: ~10 anunciantes; el más barato VentaClick
       23.990 / 2×29.990 / 3×37.990. Escalera APROBADA por James 28-10 ("si"): 22.990 / 28.990 / 36.990; anticipado −10 % lo calcula la ficha.
       Diseño propio (nerve.css/.js) del script ui-ux-pro-max 28-10, opción 73 (James: "yo quiero unos diseños diferentes" y "si"
       al que la skill eligió de su catálogo): Dark Mode (OLED), noche #0F172A + índigo #4338CA + botón violeta #7C3AED, Inter.
       Héroe = PRODUCTO SOLO (James 28-10). Tachados: el de 2 y 3 = lo que costarían sueltos (2×22.990, 3×22.990).
       🔴 SUPLEMENTO ALIMENTARIO (D.S. 977/96): nada de "cura", "trata" ni "previene"; no reemplaza medicamentos. */
    id: 'nerve', unidad: 'frasco', promo: 2, promoAntesDelPack: true,
    /* video REAL (TikTok @neurazenx.ecuador 7645760288893209877, primeros 22 s: cápsulas, frasco en la mesa y en la mano),
       sin textos ni marcas ajenas; lo de después eran capturas de su perfil y se cortó. OJO: ese frasco dice 1200 / 120 cápsulas. */
    video: 'img/nerve-ficha.mp4?v=1',
    /* antes y después: la misma señora y la misma pieza (de noche sin dormir / de mañana descansando con su frasco en el velador).
       La imagen NO trae letras (James 28-10): "Antes / Después" y los puntos los pone nerve.js en la página. Imagen ilustrativa. */
    antesDespues: 'img/nerve-ba.webp?v=1',
    antesDespuesSub: 'La misma noche, dos maneras de vivirla: con el hormigueo que no deja dormir, y con una ayuda diaria para tus nervios.',
    resenasRotulo: 'Lo que dicen quienes lo toman',
    resenasFuente: 'Opiniones reales, tal como las escribieron: personas con este mismo frasco en TikTok (algunas en colaboración con TikTok Shop) y compradores de cápsulas para los nervios en AliExpress.',
    resenasMas: 'Más opiniones de quienes toman cápsulas para los nervios',
    resenasResumen: { total: 50, nota: 4.9, rotulo: 'opiniones de 4 y 5 estrellas', barras: { 5: 46, 4: 4 } },
    /* 28-10 James: mínimo 50, las 4 o 5 primeras con foto. Foto = cuadro del video de cada persona en TikTok (algunas son
       colaboraciones pagadas de TikTok Shop) y la foto de sus cápsulas de un comprador de AliExpress. Anita tiene el frasco de 600. */
    resenasReales: [
      {nombre: "Valentina",comuna: "TikTok @valentinarecomienda3",fecha: "21 abr 2026",estrellas: 5,foto: "img/resenas-nerve/rn1.webp?v=1",texto: "¡me encanto se los recomiendo!"},
      {nombre: "Miguelito",comuna: "TikTok @miguelbravougc",fecha: "6 oct 2025",estrellas: 5,foto: "img/resenas-nerve/rn2.webp?v=1",texto: "Así es como lo integro en mi rutina diaria, me resulta práctico y sencillo de tomar."},
      {nombre: "Anita",comuna: "TikTok @anitalove869",fecha: "4 feb 2025",estrellas: 5,foto: "img/resenas-nerve/rn3.webp?v=1",texto: "Aprobar lo q le llego del TikTok shop 🙈✨"},
      {nombre: "Paso a Paso",comuna: "TikTok @percyclau",fecha: "23 sep 2025",estrellas: 5,foto: "img/resenas-nerve/rn4.webp?v=1",texto: "Neurazenx Neuropathy Support Suplemento que apoya los nervios desde la cabeza a los pies"},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "5 ago 2026",estrellas: 5,foto: "img/resenas-nerve/rn5.webp?v=1",texto: "Las cápsulas son de tamaño moderado y lisas, muy fáciles de tragar con agua durante las comidas."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "30 jul 2026",estrellas: 5,foto: "",texto: "Sigo estrictamente las instrucciones de la etiqueta: 2 cápsulas cada mañana con el desayuno. En dos semanas, el hormigueo nocturno intenso que solía despertarme disminuyó significativamente. Después de 30 días, mis pies casi nunca se sienten adormecidos al caminar, y la rigidez en mis manos después de escribir todo el día ha desaparecido. Me encanta que combine vitaminas activas de alta potencia con hierbas suaves y calmantes, sin efectos secundarios fuertes incluso con un consumo diario a largo plazo. Ya he vuelto a pedir una segunda botella para la protección continua de los nervios."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "1 jul 2026",estrellas: 5,foto: "",texto: "Este complejo integral para el soporte nervioso ofrece un alivio específico para las molestias nerviosas gracias a vitaminas B de alta potencia, ácido R-alfa lipoico y extractos herbales calmantes. Cada frasco contiene 60 cápsulas vegetales (30 porciones diarias completas); la porción recomendada es de 2 cápsulas al día con agua. Su fórmula rica en antioxidantes nutre el tejido nervioso, alivia el hormigueo, el entumecimiento y la tensión, con potencia antioxidante garantizada. Después de una ingesta diaria constante, el persistente hormigueo en mis manos y pies se redujo drásticamente. Cápsulas de origen vegetal fáciles de tragar, sin irritación agresiva en el estómago. ¡Seguiré comprándolas para el bienestar nervioso a largo plazo!"},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "30 jul 2026",estrellas: 5,foto: "",texto: "Mi mamá a menudo siente un hormigueo incómodo en los nervios de las manos, así que le compré este suplemento para el soporte nervioso. Ella toma dos cápsulas con las comidas diariamente, y la sensación incómoda ha disminuido después de un mes. El servicio al cliente explicó con paciencia la función de las vitaminas ALA y B. Los pedidos se envían rápidamente, y el frasco viene bien sellado para proteger las cápsulas."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "20 oct 2026",estrellas: 5,foto: "",texto: "Mis pantorrillas solían sentirse tensas e incómodas por la noche, especialmente después de un largo día de estar de pie. Desde que comencé a tomar estas cápsulas, mis músculos se sienten más relajados por la tarde, y esa sensación de rigidez me molesta mucho menos. Ha hecho que mis noches sean más agradables, y estoy realmente satisfecho con la diferencia."},
      {nombre: "Q***k",comuna: "AliExpress · Estados Unidos",fecha: "4 jun 2026",estrellas: 5,foto: "",texto: "Estoy muy satisfecho con este producto; cumplió exactamente con lo que prometía. Literalmente, no siento ningún dolor en los nervios."},
      {nombre: "Compra verificada",comuna: "AliExpress · Perú",fecha: "4 jun 2026",estrellas: 5,foto: "",texto: "mi madre con 75 años las toma y segun me dice le ha ayudado bastante con los calambres y los nervios en general"},
      {nombre: "M***o",comuna: "AliExpress · México",fecha: "4 feb 2026",estrellas: 4,foto: "",texto: "Tiene una semana que lo estoy tomando y puedo decir que he notado menos dolor en mis pies ."},
      {nombre: "m***r",comuna: "AliExpress · Estados Unidos",fecha: "3 sep 2026",estrellas: 5,foto: "",texto: "Ahora lo tomo a diario y puedo decir honestamente que la fatiga se ha reducido significativamente, y mis músculos ya no son tan propensos a calambres como antes."},
      {nombre: "I***y",comuna: "AliExpress · Canadá",fecha: "13 sep 2026",estrellas: 4,foto: "",texto: "La primera noche dormí toda la noche, algo que nunca había logrado antes. Para tu información: tomé 2 antes de acostarme. Lee las instrucciones y decide. Definitivamente compraré más pronto."},
      {nombre: "n***o",comuna: "AliExpress · México",fecha: "27 mar 2026",estrellas: 5,foto: "",texto: "Es una maravilla! En la primera toma redujo el 50% el dolor, muchas gracias ☺️"},
      {nombre: "Compra verificada",comuna: "AliExpress · Colombia",fecha: "25 mar 2026",estrellas: 5,foto: "",texto: "Muy buen producto, he mejorado mucho mis calambres"},
      {nombre: "Compra verificada",comuna: "AliExpress · México",fecha: "7 ago 2026",estrellas: 5,foto: "",texto: "Excelente producto,desde que lo utilizo hace 3 meses no me duelen mis piernas!"},
      {nombre: "Compra verificada",comuna: "AliExpress · Nueva Zelanda",fecha: "8 mar 2026",estrellas: 5,foto: "",texto: "Noté una diferencia en mis pies al día siguiente después de tomar la mitad de la dosis máxima diaria."},
      {nombre: "Compra verificada",comuna: "AliExpress · Alemania",fecha: "23 jun 2026",estrellas: 4,foto: "",texto: "Estoy entusiasmado con estas cápsulas; he notado pequeñas mejoras después de 4 días y espero que siga así."},
      {nombre: "Compra verificada",comuna: "AliExpress · Colombia",fecha: "25 sep 2026",estrellas: 5,foto: "",texto: "a mi papá le gustó le dio mas energía y se siente con mas bienestar"},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "13 dic 2025",estrellas: 5,foto: "",texto: "Me encantan mis pastillas para la neuropatía AAA++++"},
      {nombre: "Compra verificada",comuna: "AliExpress · Australia",fecha: "18 sep 2026",estrellas: 5,foto: "",texto: "El estrés laboral me dejaba agotado todos los días después del trabajo. Escuché que ALA apoya la energía celular, así que decidí probarlo. Después de casi un mes, el cambio más notable es que mi energía ha mejorado: no es un empuje nervioso, sino una base sólida y constante. Ya no me siento agotado por la tarde."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "30 jul 2026",estrellas: 5,foto: "",texto: "¡Estas maravillosas pastillas son un excelente suplemento para el apoyo antioxidante, el refuerzo de la inmunidad, el aumento de energía y el cuidado del corazón! ¡Un gran descubrimiento!"},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "27 sep 2026",estrellas: 5,foto: "",texto: "Gran energía y ayuda a mejorar la concentración. ¡Lo he regalado a otras personas!"},
      {nombre: "Compra verificada",comuna: "AliExpress · Australia",fecha: "23 oct 2026",estrellas: 5,foto: "",texto: "Siempre me siento somnoliento al programar por la tarde y mi mente se bloquea. Después de aproximadamente una semana usando este R-ALA, no me siento tan agotado y puedo mantenerme concentrado hasta la hora de salir. Las cápsulas son pequeñas y fáciles de tragar."},
      {nombre: "Compra verificada",comuna: "AliExpress · Bosnia",fecha: "16 may 2026",estrellas: 5,foto: "",texto: "Todo perfecto. Llegó bastante rápido también. Recomendado."},
      {nombre: "Compra verificada",comuna: "AliExpress · Perú",fecha: "15 sep 2026",estrellas: 5,foto: "",texto: "el producto llegó en buen estado llegó lo requerido llegó con sus respectivo sello, es cuestión de esperar resultados"},
      {nombre: "Compra verificada",comuna: "AliExpress · Polonia",fecha: "8 jul 2026",estrellas: 5,foto: "",texto: "Tal como se describe. Lo recomiendo a todos."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "24 oct 2026",estrellas: 5,foto: "",texto: "¡Este producto realmente funciona si tienes calambres en las piernas! Justo la otra noche tuve uno terrible. Tomé dos de estos y, en cuestión de minutos, ¡se resolvió por completo! Esta es mi segunda compra. Seguiré comprándolos porque ¡funcionan!"},
      {nombre: "v***r",comuna: "AliExpress · Canadá",fecha: "20 jun 2026",estrellas: 5,foto: "",texto: "Este es mi segundo pedido. El producto reduce el dolor sin causar molestias en el estómago. Gracias."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "12 oct 2026",estrellas: 5,foto: "",texto: "Me ayudó con un pequeño problema de salud. Calambres en las piernas."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "22 oct 2026",estrellas: 5,foto: "",texto: "Con tu sistema nervioso para calmarte... Lo recomiendo."},
      {nombre: "Compra verificada",comuna: "AliExpress · Australia",fecha: "4 sep 2026",estrellas: 5,foto: "",texto: "Solía tener calambres dolorosos en los pantalones en medio de la noche que me despertaban, y al día siguiente me quedaba muy dolorido. La mayor sorpresa después de empezar con esto es que los calambres casi han desaparecido por completo. Mis músculos y nervios finalmente sienten que pueden relajarse. ¡Con solo 2 cápsulas al día, unas piernas felices significan una noche de sueño tranquilo!"},
      {nombre: "Compra verificada",comuna: "AliExpress · Australia",fecha: "24 oct 2026",estrellas: 5,foto: "",texto: "Sentado en un escritorio todo el día, mis manos a menudo se entumecen y mis piernas se vuelven rígidas por la tarde. Después de aproximadamente una semana tomando estas cápsulas para el soporte nervioso, el hormigueo y el entumecimiento similar a picaduras de agujas han mejorado considerablemente. Fáciles de tragar, sin sabor extraño."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "15 oct 2026",estrellas: 5,foto: "",texto: "Como alguien que escribe todo el día, mis manos solían estar rígidas y con hormigueo para el mediodía. ¡Estas cápsulas han sido un cambio total para la circulación en mis manos! La fórmula parece realmente enfocarse en esos pequeños nervios en los dedos. Puedo escribir por más tiempo sin necesidad de sacudir mis manos constantemente. La afirmación de \"Circulación Saludable en Manos y Pies\" es completamente acertada: me siento más ágil y menos torpe. Una opción sólida y confiable para trabajadores de oficina o cualquier persona con sobrecarga repetitiva."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "17 sep 2026",estrellas: 5,foto: "",texto: "Compré estos productos porque quería un apoyo diario suave para mi sistema nervioso y circulación a medida que envejezco. Después de usarlos durante 3 semanas, tomar las cápsulas se convirtió en una parte sencilla de mi rutina. Me gusta que se sienta como una pequeña y constante incorporación, en lugar de un cambio drástico. Me siento un poco más cómodo en mis rutinas diarias, y mis manos y pies parecen menos notables. Lo recomendaría como un apoyo modesto para el día a día, si eso es lo que estás buscando."},
      {nombre: "Compra verificada",comuna: "AliExpress · Emiratos Árabes",fecha: "15 ago 2026",estrellas: 5,foto: "",texto: "Parece legítimo. Llevo tomando esto una semana y he notado un aumento en la energía."},
      {nombre: "Compra verificada",comuna: "AliExpress · México",fecha: "7 jun 2026",estrellas: 5,foto: "",texto: "Sí, funciona. Me quedo dormido muy relajado."},
      {nombre: "p***r",comuna: "AliExpress · México",fecha: "8 may 2026",estrellas: 5,foto: "",texto: "Excelente suplemento para la salud nerviosa. He notado una energía más constante durante todo el día, y es suave para mi cuerpo. Fácil de tomar a diario, sencillo y útil."},
      {nombre: "e***r",comuna: "AliExpress · México",fecha: "27 sep 2026",estrellas: 5,foto: "",texto: "He lidiado con molestias en el nervio ciático que me recorren desde la cadera hasta la pierna durante un tiempo. Probé este suplemento durante unas semanas. La tensión en mi muslo se ha aliviado, lo que me ayuda a moverme con mayor comodidad. Sin molestias estomacales."},
      {nombre: "Compra verificada",comuna: "AliExpress · Nueva Zelanda",fecha: "21 ago 2026",estrellas: 4,foto: "",texto: "Parece estar funcionando bien, reduce el dolor, especialmente por la noche."},
      {nombre: "Compra verificada",comuna: "AliExpress · Australia",fecha: "29 sep 2026",estrellas: 5,foto: "",texto: "Después de aproximadamente una semana, el cambio más evidente es que me duermo más fácilmente. Antes solía dar vueltas en la cama, pero ahora me siento somnoliento simplemente deslizando mi teléfono, y no me despierto tanto durante la noche. Las cápsulas son fáciles de tragar y no tienen un sabor extraño."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "10 ago 2026",estrellas: 5,foto: "",texto: "Paso la mayor parte de mi jornada laboral sentado frente a una computadora, por lo que he estado prestando más atención al cuidado de los nervios y al bienestar general. Estas cápsulas son fáciles de incorporar a mi rutina matutina, y valoro mucho su fórmula sencilla y directa."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "27 oct 2026",estrellas: 5,foto: "",texto: "Funciona en una semana y ha reducido significativamente mi neuropatía. Muy satisfecho."},
      {nombre: "Compra verificada",comuna: "AliExpress · España",fecha: "13 jul 2026",estrellas: 5,foto: "",texto: "Las pastillas son muy buenas , yo tenía una ciatica severa y me fue bajando el dolor punzante y el agarrotamiento , en unas semanas note mejoría notable , pero en una se va notando 🙏 gracias 💗"},
      {nombre: "J***i",comuna: "AliExpress · México",fecha: "14 sep 2026",estrellas: 5,foto: "",texto: "Me siento mejor después de una semana de tomarlo. Cada día tengo más fuerza. El entumecimiento de las piernas está mejorando, ya que sufro de mala circulación. Tras una semana de uso, siento alivio en la parte inferior de las piernas al estar mucho tiempo de pie; ya no tengo dolor. Deberías probar este producto tú también."},
      {nombre: "Compra verificada",comuna: "AliExpress · Emiratos Árabes",fecha: "19 jul 2026",estrellas: 5,foto: "",texto: "Compré el producto porque tenía una distensión persistente en la pierna y los dedos. Lo probé y, afortunadamente, el resultado fue excelente."},
      {nombre: "Compra verificada",comuna: "AliExpress · Estados Unidos",fecha: "13 oct 2026",estrellas: 5,foto: "",texto: "Lo compré para mi mamá. Está envejeciendo y a menudo dice que por la noche se le entumecen las manos, se le encoge el cuello, se le entumecen los pies y que no puede dormir bien. El doctor le sugirió complementar con vitaminas del grupo B, así que elegí estas cápsulas de soporte neural compuestas, que contienen B6 y B12. Después de tomarlas durante unas seis semanas, mi madre comentó que tiene más energía que antes, no se siente somnolienta por la tarde y duerme más profundamente por la noche. Los sentimientos personales no reemplazan el consejo de un médico. Las cápsulas son fáciles de tragar y no tienen ningún olor extraño. Seguiremos comprándolas."},
      {nombre: "Compra verificada",comuna: "AliExpress · Canadá",fecha: "22 abr 2026",estrellas: 5,foto: "",texto: "El producto parece aliviar mi dolor de espalda."},
      {nombre: "v***k",comuna: "AliExpress · Israel",fecha: "8 dic 2025",estrellas: 5,foto: "",texto: "Esta no es la primera vez que lo compro; me ayuda con el dolor de cuello y espalda, gracias."},
    ],
    preguntas: [
      { q: '¿Cómo se toma?', a: 'Con un vaso de agua, junto a una comida, en la dosis que indica la etiqueta del frasco. Lo importante es tomarlo todos los días.' },
      { q: '¿Cuánto dura un frasco?', a: 'Cada frasco trae 60 cápsulas vegetales: alrededor de un mes. Por eso el pack de 2 es el que más se lleva.' },
      { q: '¿Es un medicamento?', a: 'No. Es un suplemento alimentario y no reemplaza ningún tratamiento ni medicamento. Si tomas remedios, estás embarazada o tienes una enfermedad, consulta a tu médico antes de tomarlo.' },
      { q: '¿Cuándo se notan los cambios?', a: 'Depende de cada persona. Lo que sí cuenta es la constancia: tomarlo todos los días, sin saltarse.' },
      { q: '¿Quién lo puede tomar?', a: 'Personas adultas, hombres y mujeres. No es para niños.' },
    ],
    formulaRotulo: 'Lo que trae',
    formulaTitulo: 'Fórmula 20 en 1 con ácido alfa lipoico 600.',
    formulaSub: 'Cápsulas vegetales para tomar todos los días, en casa o fuera.',
    formula: [
      ['rayo', 'Ácido alfa lipoico 600', 'El antioxidante que más se usa para apoyar el bienestar de los nervios.'],
      ['sol', 'Fórmula 20 en 1', 'Varios nutrientes juntos en una sola cápsula.'],
      ['agua', 'Con Bioperine', 'Extracto de pimienta negra que ayuda a absorber mejor la fórmula.'],
      ['pluma', 'Cápsulas vegetales', 'Lisas y fáciles de tragar con un vaso de agua.'],
      ['escudo', 'Sello de seguridad', 'El frasco llega sellado de fábrica.'],
      ['casa', '60 cápsulas por frasco', 'Alrededor de un mes de uso diario.'],
    ],
    comparaTitulo: '¿Por qué NeuraZenx?',
    compara: ['Ácido alfa lipoico 600 y 20 nutrientes en una sola cápsula, no cinco frascos distintos.', 'Con Bioperine, para que la fórmula se absorba mejor.', 'Frasco sellado de 60 cápsulas vegetales, con envío gratis y pago al recibir.'],
    nombre: 'NeuraZenx Nerve Support',
    sub: 'Cápsulas para el bienestar de los nervios de pies y manos',
    categoria: 'Salud',
    foto: 'img/prod-nerve.webp?v=5',
    fotos: ['img/prod-nerve.webp?v=5', 'img/prod-nerve-2.webp?v=1', 'img/prod-nerve-3.webp?v=1', 'img/prod-nerve-4.webp?v=1', 'img/prod-nerve-5.webp?v=1'],
    acento: '#7C3AED',
    botonAlt: '#4338CA',
    desc: 'NeuraZenx Nerve Support es un suplemento alimentario en cápsulas vegetales con ácido alfa lipoico 600, en una fórmula 20 en 1 con Bioperine (extracto de pimienta negra) para una mejor absorción. Pensado para quienes sienten hormigueo, ardor o adormecimiento en pies y manos y quieren apoyar sus nervios todos los días. Cada frasco trae 60 cápsulas y llega con sello de seguridad.',
    puntos: [
      'Ácido alfa lipoico 600 en fórmula 20 en 1',
      'Con Bioperine para una mejor absorción',
      '60 cápsulas vegetales por frasco',
      'Frasco con sello de seguridad',
    ],
    packs: [
      { cant: 1, precio: 22990, antes: 34990, texto: '1 frasco · 60 cápsulas' },
      { cant: 2, precio: 28990, antes: 45980, texto: '2 frascos · 120 cápsulas' },
      { cant: 3, precio: 36990, antes: 68970, texto: '3 frascos · 180 cápsulas' },
    ],
    popular: 1,
  },
];

/* Preguntas frecuentes. Salen de lo que los clientes preguntan DE VERDAD por
   WhatsApp: se midieron sobre 7 dias de conversaciones y estan en orden de
   cuanto se repiten (la de cuando llega es de lejos la mas frecuente). */
window.PREGUNTAS = [
  { q: '¿Cuándo me llega?', a: 'En Santiago llega en 2 a 3 días hábiles y en regiones entre 2 y 4 días hábiles. Apenas se despacha te mandamos el número de guía por WhatsApp para que lo sigas.' },
  { q: '¿Tiene garantía?', a: 'Sí, 30 días: te garantizamos que funciona como lo describe esta página; si no, te lo cambiamos sin costo. Si llega dañado por el envío o no es lo que pediste, avísanos en las primeras 48 horas, con una foto, y te lo reponemos. Revisa la Política de Garantía y Devoluciones.' },
  { q: '¿Cómo pago?', a: 'Pagas en efectivo cuando recibes el producto, en tu propia dirección. No pagas nada por adelantado ni dejas datos de tarjeta.' },
  { q: '¿Llegan a mi comuna?', a: 'Despachamos a todo Chile, a todas las regiones y comunas. Si tu comuna es de zona lejana puede demorar un poco más.' },
  { q: '¿Puedo revisarlo antes de pagar?', a: 'Sí. Recibes el paquete, lo revisas y recién ahí pagas.' },
  { q: '¿El envío tiene costo?', a: 'No. El envío es gratis a todo Chile. Solo pagas el valor del producto.' },
  { q: '¿Puedo pedir más de uno?', a: 'Sí, y sale más barato: los packs de 2, 3 o más bajan bastante el precio por unidad.' },
];

/* Candado de precios: la escalera aprobada por el dueno. Si un pack tiene un
   precio que no esta aca, la ficha NO lo vende. Antes esta lista no existia en
   ninguna parte y el candado nunca sirvio.
   Máscara 23.500 / 34.900 / 44.900 · Lentes 18.500 / 24.500 / 29.500
   Antena 24.500 / 34.500 / 44.500 · Cargador 28.500 / 38.500 / 49.500
   Foco 22.500 / 24.500 / 29.990 · Almohada 29.500 / 39.500 / 49.500 */
/* 28-12 James: orden de la portada = ventas reales del panel (14 días al 28-12: organizador 493 · NeuraZenx 114 ·
   pelador 66 · tabletas 38 · cuaderno 18 · hidrolavadora 16). Los demás van después, en el orden de este archivo.
   Producto nuevo que empiece a vender: se agrega aquí y queda arriba. */
window.ORDEN_INICIO = ['organizador', 'nerve', 'pelador', 'tabletas', 'cuaderno', 'hidrolavadora'];

window.PRECIOS_APROBADOS = [
  23500, 34900, 44900,
  18500, 24500, 29500,
  24500, 34500, 44500,
  28500, 38500, 49500,
  22500, 24500, 29990,
  22990, 29990, 36990,   /* cabezal de ducha */
  37500, 54500,          /* cepillo electrico parrilla */
  19500, 25500, 32500,   /* parches kinoki: 30 · 60 · 90 parches */
  29500, 39500, 49500,   /* almohada cervical: 1 · 2 · 3 unidades */
  24500, 29500, 41500,   /* clorofila liquida: 1 · 2 · 3 frascos (James, 10-sep) */
  24500, 29500, 39500,   /* lymphoria drenaje: 1 · 2 · 3 frascos (James, 11-sep) */
  24990, 34990, 44990,   /* guirnalda solar: 1 · 2 · 3 guirnaldas (la placa de James, 22-09) */
  21500, 31500, 39500,   /* guirnalda solar desde el 09-10 (James): 500 bajo Latam Prime y Flash Store */
  20500, 27500, 36500,   /* bálsamo de colágeno Rosetimes: 1 · 2 · 3 unidades (James, 29-09) */
  22500, 31500, 44500,   /* zapatero organizador colgador 4 niveles: 1 · 2 · 3 unidades (James, 01-10) */
  24500, 34500, 44500,   /* desengrasante en espuma: combos de 2 · 4 · 6 espumas, con 2 regalos (James, 03-10) */
  21490, 33490, 45490,   /* cámara ampolleta WiFi: 1 · 2 · 3 cámaras, 500 bajo CheliExpress (James, 06-10) */
  23900, 29500, 37900, 59000,   /* organizador desde el 05-11 (James): MEIBO se acabo, Chamos 24921; 12 cajas = dos packs de 6 */
  19500, 24500, 34500, 49000,   /* organizador desde el 22-10 (James): de vuelta a MEIBO 56932 ($4.500 el pack) y a los precios que vendian */
  23000, 31500, 45000, 63000,   /* organizador 13-10 a 22-10 (Chamos 24921): se dejan para los pedidos que ya estaban abiertos con ese precio */
  22500, 34500, 42500,   /* colágeno NeoCell: 1 · 2 · 3 frascos, 500 bajo Clicka y Tu compra segura (James, 13-10) */
  25500, 37500, 49500,   /* sopapo destapador a presión: 1 · 2 · 3 sopapos, bajo BuyPepo y Mercachile (James, 15-10) */
  22990, 28990, 36990,   /* NeuraZenx Nerve Support: 1 · 2 · 3 frascos, bajo VentaClick 23.990 / 29.990 / 37.990 (James, 28-10) */
  19990, 27990, 34990,   /* pelador multiuso 3 en 1 200489 (pack x2): 1 · 2 · 3 packs, bajo ANVI 20.990 y SmartShip/Trendo 22.990 (James, 11-12) */
  19500, 27990, 34990,   /* proyector navideño LED 187712: 1 · 2 · 3, bajo Kikora/Nochebuena 19.990 y Anugus 2 x 29.990 (James, 05-11) */
  19990, 26990, 31990,   /* cuchillo de chef fino 111820: 1 · 2 · 3 cuchillos (James, 16-12) */
  28990, 49990, 69990,   /* hidrolavadora inalámbrica 186596 (CompraFacil): 1 · 2 · 3, bajo Eden 29.990 y Nidú 2 x 69.990 (James, 22-12) */
  18990, 26990, 32990,   /* cuaderno mágico 27301 (Zaga): 1 · 2 · 3 kits, bajo Me lo merezco 19.990 (James, 21-12) */
];
