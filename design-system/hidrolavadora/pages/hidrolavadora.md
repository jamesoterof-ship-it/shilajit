# Hidrolavadora Page Overrides

> **PROJECT:** Hidrolavadora
> **Generated:** 2026-12-22 16:01:21
> **Page Type:** General

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file (`design-system/MASTER.md`).
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## Page-Specific Rules

### Layout Overrides

- **Max Width:** 1200px
- **Layout:** Responsive grid

### Spacing Overrides

- No overrides — use Master spacing

### Typography Overrides

- No overrides — use Master typography

### Color Overrides

- No overrides — use Master colors

### Component Overrides

- Avoid: Auto-advance slides without a stop control
- Avoid: Auto-play high-resolution loops without pause or captions

---

## Page-Specific Components

- No unique components for this page

---

## Plano de composición

- Patrón: #9 Video-First Hero · País: CL · páginas vivas comparadas: 25
- Héroe: video-fondo — video a pantalla completa de fondo y el titular encima
- Secciones propias, en este orden (cada <section> lleva data-sec="<nombre>:<forma>"):
-   1. Beneficios sobre el video — cifras: fila de números grandes con su rótulo
-   2. Beneficios — tarjetas: cuadrícula de 3 a 6 tarjetas con ícono o foto chica
-   3. Cierre — cierre-cta: franja de cierre con titular, precio y botón
- Después de las propias sigue la ficha común de la tienda en su orden de siempre (descripción, promo, pago anticipado, qué incluye, resultados, comparación, reseñas, garantía, antes/después, preguntas, despacho, formulario), sin cambiarle el estilo (James 11-12).
- Se diferencia de "cuchillo" (parecido 0,392): héroe video-fondo en vez de video-vertical; secciones propias cifras → tarjetas → cierre-cta en vez de capitulos → cierre-cta

<!-- PLANO-COMPOSICION
{
 "pagina": "hidrolavadora",
 "pais": "CL",
 "patron": {
  "id": 9,
  "nombre": "Video-First Hero"
 },
 "heroe": "video-fondo",
 "heroe_desc": "video a pantalla completa de fondo y el titular encima",
 "secciones": [
  {
   "n": 1,
   "nombre": "Beneficios sobre el video",
   "forma": "cifras",
   "cuantas": null,
   "forma_desc": "fila de números grandes con su rótulo"
  },
  {
   "n": 2,
   "nombre": "Beneficios",
   "forma": "tarjetas",
   "cuantas": null,
   "forma_desc": "cuadrícula de 3 a 6 tarjetas con ícono o foto chica"
  },
  {
   "n": 3,
   "nombre": "Cierre",
   "forma": "cierre-cta",
   "cuantas": null,
   "forma_desc": "franja de cierre con titular, precio y botón"
  }
 ],
 "comunes": "Después de las propias sigue la ficha común de la tienda en su orden de siempre (descripción, promo, pago anticipado, qué incluye, resultados, comparación, reseñas, garantía, antes/después, preguntas, despacho, formulario), sin cambiarle el estilo (James 11-12).",
 "difiere_de": {
  "pagina": "cuchillo",
  "parecido": 0.392,
  "en": "héroe video-fondo en vez de video-vertical; secciones propias cifras → tarjetas → cierre-cta en vez de capitulos → cierre-cta"
 },
 "vivas_revisadas": 25,
 "aviso": null,
 "generado": "2026-12-22 16:01:21"
}
PLANO-COMPOSICION -->

---

## Recommendations

- Animation: Provide previous next and play/pause; stop on focus or hover and when reduced motion is requested
- Sustainability: Prefer click-to-play; provide pause and captions; stop off-screen and honor reduced motion
