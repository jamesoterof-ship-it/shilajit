# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Hidrolavadora
**Generated:** 2026-12-22 16:01:21
**Category:** General

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#1E40AF` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#3B82F6` | `--color-secondary` |
| On Secondary | `#000000` | `--color-on-secondary` |
| Accent/CTA | `#16A34A` | `--color-accent` |
| On Accent/CTA | `#000000` | `--color-on-accent` |
| Background | `#EFF6FF` | `--color-background` |
| Foreground | `#1E3A8A` | `--color-foreground` |
| Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#1E3A8A` | `--color-card-foreground` |
| Muted | `#E9EFF5` | `--color-muted` |
| Muted Foreground | `#475569` | `--color-muted-foreground` |
| Border | `#BFDBFE` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#1E40AF` | `--color-ring` |

**Color Notes:** Professional blue + service green + accessibility

### Typography

- **Heading Font:** Abril Fatface
- **Body Font:** Merriweather
- **Mood:** retro, vintage, nostalgic, dramatic, decorative, bold
- **Google Fonts:** [Abril Fatface + Merriweather](https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Merriweather:wght@300;400;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Merriweather:wght@300;400;700&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #16A34A;
  color: #000000;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #1E40AF;
  border: 2px solid #1E40AF;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #EFF6FF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #1E40AF;
  outline: none;
  box-shadow: 0 0 0 3px #1E40AF20;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Glassmorphism

**Keywords:** Frosted glass, transparent, blurred background, layered, vibrant background, light source, depth, multi-layer

**Best For:** Modern SaaS, financial dashboards, high-end corporate, lifestyle apps, modal overlays, navigation

**Key Effects:** Backdrop blur (10-20px), subtle border (1px solid rgba white 0.2), light reflection, Z-depth

### Page Pattern

**Pattern Name:** Video-First Hero

- **Conversion Strategy:** Use video only when it demonstrates value better than static media. Add captions for accessibility. Compress video for performance. Provide captions and a visible pause control; use a static poster when reduced motion is requested. Pause video when offscreen or hidden; the reduced-motion poster must preserve the final message and CTA.
- **CTA Placement:** Overlay on video (center/bottom) + Bottom section
- **Section Order:** Hero with video background > Key features overlay > Benefits section > CTA

---

## Plano de composición (James 17-12: patrón, héroe y forma de cada sección salen de aquí)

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

## Anti-Patterns (Do NOT Use)


### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
