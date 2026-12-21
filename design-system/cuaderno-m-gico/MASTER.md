# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Cuaderno Mágico
**Generated:** 2026-12-21 15:47:13
**Category:** General

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#0284C7` | `--color-primary` |
| On Primary | `#000000` | `--color-on-primary` |
| Secondary | `#0891B2` | `--color-secondary` |
| On Secondary | `#000000` | `--color-on-secondary` |
| Accent/CTA | `#DC2626` | `--color-accent` |
| On Accent/CTA | `#FFFFFF` | `--color-on-accent` |
| Background | `#F0F9FF` | `--color-background` |
| Foreground | `#0F172A` | `--color-foreground` |
| Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#0F172A` | `--color-card-foreground` |
| Muted | `#EFF7FB` | `--color-muted` |
| Muted Foreground | `#475569` | `--color-muted-foreground` |
| Border | `#E0F0F8` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#0284C7` | `--color-ring` |

**Color Notes:** Medical blue + alert red

### Typography

- **Heading Font:** Atkinson Hyperlegible
- **Body Font:** Atkinson Hyperlegible
- **Mood:** accessible, readable, inclusive, WCAG, dyslexia-friendly, clear
- **Google Fonts:** [Atkinson Hyperlegible + Atkinson Hyperlegible](https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap');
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
  background: #DC2626;
  color: #FFFFFF;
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
  color: #0F172A;
  border: 2px solid #0284C7;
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
  background: #F0F9FF;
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
  border-color: #0284C7;
  outline: none;
  box-shadow: 0 0 0 3px #0284C720;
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

**Style:** Spatial UI (VisionOS)

**Keywords:** Glass, depth, immersion, spatial, translucent, gaze, gesture, apple, vision-pro

**Best For:** Spatial computing apps, VR/AR interfaces, immersive media, futuristic dashboards

**Key Effects:** Parallax depth, dynamic lighting response, gaze-hover effects, smooth scale on focus

### Page Pattern

**Pattern Name:** Before-After Transformation

- **Conversion Strategy:** Visual proof of value. Measure the outcome with product-specific analytics. Real results. Specific metrics. Guarantee offer. Provide arrow buttons and keyboard steps so dragging is not required. Arrow buttons and keyboard steps expose the same final before/after positions; reduced motion removes reveal animation.
- **CTA Placement:** After transformation reveal + Bottom
- **Section Order:** Hero (problem state) > Transformation slider/comparison > How it works > Results CTA

---

## Plano de composición (James 17-12: patrón, héroe y forma de cada sección salen de aquí)

- Patrón: #21 Before-After Transformation · País: CL · páginas vivas comparadas: 24
- Héroe: titular-gigante — titular tipográfico enorme; el producto aparece al bajar
- Secciones propias, en este orden (cada <section> lleva data-sec="<nombre>:<forma>"):
-   1. La transformación — antes-despues: la misma escena partida en dos
-   2. Cómo funciona — linea-tiempo: hitos sobre una línea vertical
-   3. Resultados — cifras: fila de números grandes con su rótulo
-   4. Cierre — cierre-cta: franja de cierre con titular, precio y botón
- Después de las propias sigue la ficha común de la tienda en su orden de siempre (descripción, promo, pago anticipado, qué incluye, resultados, comparación, reseñas, garantía, antes/después, preguntas, despacho, formulario), sin cambiarle el estilo (James 11-12).
- Se diferencia de "cuchillo" (parecido 0,163): héroe titular-gigante en vez de video-vertical; secciones propias antes-despues → linea-tiempo → cifras → cierre-cta en vez de capitulos → cierre-cta

<!-- PLANO-COMPOSICION
{
 "pagina": "cuaderno",
 "pais": "CL",
 "patron": {
  "id": 21,
  "nombre": "Before-After Transformation"
 },
 "heroe": "titular-gigante",
 "heroe_desc": "titular tipográfico enorme; el producto aparece al bajar",
 "secciones": [
  {
   "n": 1,
   "nombre": "La transformación",
   "forma": "antes-despues",
   "cuantas": null,
   "forma_desc": "la misma escena partida en dos"
  },
  {
   "n": 2,
   "nombre": "Cómo funciona",
   "forma": "linea-tiempo",
   "cuantas": null,
   "forma_desc": "hitos sobre una línea vertical"
  },
  {
   "n": 3,
   "nombre": "Resultados",
   "forma": "cifras",
   "cuantas": null,
   "forma_desc": "fila de números grandes con su rótulo"
  },
  {
   "n": 4,
   "nombre": "Cierre",
   "forma": "cierre-cta",
   "cuantas": null,
   "forma_desc": "franja de cierre con titular, precio y botón"
  }
 ],
 "comunes": "Después de las propias sigue la ficha común de la tienda en su orden de siempre (descripción, promo, pago anticipado, qué incluye, resultados, comparación, reseñas, garantía, antes/después, preguntas, despacho, formulario), sin cambiarle el estilo (James 11-12).",
 "difiere_de": {
  "pagina": "cuchillo",
  "parecido": 0.163,
  "en": "héroe titular-gigante en vez de video-vertical; secciones propias antes-despues → linea-tiempo → cifras → cierre-cta en vez de capitulos → cierre-cta"
 },
 "vivas_revisadas": 24,
 "aviso": null,
 "generado": "2026-12-21 15:47:13"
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
