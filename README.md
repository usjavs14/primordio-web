# Primordio — Landing Page Oficial

> **Un refugio para lo que no puedes cargar solo.**

Landing page oficial de [Primordio](https://primordio.us-javs14.workers.dev?utm_source=landing&utm_medium=cta) alineada con la **Etapa 1 (Beta gratuita de 21 días, PWA v4.2.1)**. Diseñada con dirección de arte editorial 2027, cumplimiento Google Play (`#privacidad`), optimización SEO/GEO (`JSON-LD @graph`, `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`) y medios WebP ligeros sin build pesado.

## Estructura

- `index.html`: Semántica HTML5 + Schema.org (`Organization`, `WebSite`, `SoftwareApplication` con oferta Beta $0, `HowTo`, `FAQPage`), Hero con fallback WebP y soporte opcional de `<video>`, galería **Filosofía visual** (3 láminas 4:5), mockup v4.2.1 (`#telefono-vivo`), viaje de 21 días (`#camino`), postales compartibles (`#postales`), planes Etapa 1 / Etapa 2 (`#iglesias`), FAQ accesible (`#preguntas`) y política de privacidad Google Play (`#privacidad`).
- `styles.css`: Vanilla CSS con la paleta oficial (`#132018`, `#2A4B42`, `#FAF8F4`, `#C5B26E`), vidrio esmerilado `rgba(250, 248, 244, 0.78)`, contraste WCAG AA (`#6b5825` sobre fondos claros) y `:focus-visible`.
- `app.js`: Coreografía interactiva sin frameworks con `prefers-reduced-motion`, Verse Sheet accesible, 3 fases en `#camino` vía `IntersectionObserver`, contacto pastoral configurable (`data-wa-phone` / `mailto:`), FAQ con `aria-expanded` y revelación instantánea en URLs con hash (`#privacidad`).
- `favicon.ico`: Icono raíz multi-tamaño (`16x16`, `32x32`).
- `assets/`: Medios optimizados WebP `< 150 KB` e iconos UI `< 8 KB` (`hero-sanctuary.webp`, `quiet-morning.webp`, `filosofia-01.webp`, `filosofia-02.webp`, `filosofia-03.webp`, `emblem-64.webp`, `emblem-96.webp`, `emblem-384.webp`, `icon-96.webp`, `logo-296.webp`, `og-primordio.jpg`, `og-primordio.webp`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`).
- `llms.txt` / `llms-full.txt`: Contexto estructurado para motores de IA reflejando Beta v4.2.1 y `#privacidad`.
- `sitemap.xml` / `robots.txt` / `manifest.webmanifest`: Indexación y metadatos PWA actualizados.

## Dominio propio (cuando esté listo)

1. Crea un archivo `CNAME` en la raíz con tu dominio (por ejemplo `primordio.app`).
2. Actualiza la URL canónica y `og:url` en `index.html`, `sitemap.xml`, `llms.txt` y `llms-full.txt`.
3. En Settings → Pages de GitHub, confirma el dominio y activa **Enforce HTTPS**.

© 2026 Primordio · Un proyecto de Jonathan Vázquez. Todos los derechos reservados.
