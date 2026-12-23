# Rediseño rojo y blanco — Plan de implementación

> **Para agentes:** usar superpowers:executing-plans o superpowers:subagent-driven-development. Pasos con casillas (`- [ ]`).

**Objetivo:** rediseñar el sitio estático de Agustinos Bolivia con identidad roja y blanca, criterio editorial (que no parezca plantilla ni IA) y una nueva página *Presencia en Bolivia*, sin cambiar la información.

**Arquitectura:** se conserva el sitio estático (HTML + CSS + JS sin build, abre con doble clic). Header, footer y modales se siguen inyectando desde `js/components.js`. Todo el JS de cada página pasa a `js/main.js`, despachado por `<body data-page="…">`. Las 4 hojas CSS se reescriben desde cero.

**Tecnología:** HTML5, CSS (custom properties, `clamp()`, grid), JS vanilla. Google Fonts. Íconos Phosphor *light* como SVG en línea. Node 22 solo para el script de verificación. Edge headless para capturas.

**Rama:** `rediseno-rojo-blanco`, un commit por fase.

---

## Diseño aprobado (resumen)

- **Información:** textos, nombres, fechas, teléfonos, correos, horarios, cuenta bancaria **se mantienen tal cual** (decisión del usuario, 2026-12-21). Solo se permiten: reorganizar, acortar títulos largos, mayúscula inicial, corregir erratas. Dudas → `docs/pendientes.md`, sin marcar el sitio.
- **Navegación:** Inicio · Quiénes somos · Presencia en Bolivia · Qué hacemos · Vocaciones · Noticias · Contacto. Sin topbar. Desplegables simples (solo Quiénes somos y Qué hacemos). Móvil: menú a pantalla completa. Buscador global se conserva. "Vocaciones" apunta a `pages/ser-agustino.html` (no se renombra el archivo).
- **Portada:** (a) hero de una imagen fija, lema y dos botones; (b) Quiénes somos breve + foto grande; (c) Educación, Formación, Parroquias, Misiones en composición asimétrica con fotos; (d) mapa + lista corta de presencia; (e) cita grande sobre `--rojo` plano (botón "otra cita" se conserva); (f) 3 noticias recientes (filtros de portada se quitan: están en Noticias); (g) doble llamada Vocaciones / Colaborar. Se elimina franja de cifras (datos de relleno) y tarjetas de pilares con ícono.
- **Presencia en Bolivia:** página nueva `pages/presencia.html`. Encabezado con estructura del Vicariato (recuadro "Dependencia y Hermandad" de Quiénes somos, reutilizado). Mapa SVG esquemático de Bolivia (silueta `--rojo-tinte`, 4 puntos rojos: La Paz, Yungas, Cochabamba, Santa Cruz) + botones de filtro equivalentes (teclado). Lista agrupada por región con foto, función, descripción, dirección, horario, teléfono, correo de cada comunidad de `AGUSTINOS_DATA.communities`.
- **Contacto:** solo formulario, sede central y Colabora. El directorio se va a Presencia; `contacto.html#comunidades` deja de existir y sus enlaces apuntan a `presencia.html`.
- **Anclas rotas:** crear `quienes-somos.html#fray-calancha` (bloque destacado del santo de `data.js`) y `#organizacion` (recuadro Dependencia y Hermandad). Quitar enlaces a `ser-agustino.html#testimonios` (no hay contenido) y `#vocaciones` (apuntar a `#llamada`, la sección introductoria, que recibe ese id). `ser-agustino.html#formacion` (footer) → `#etapas`.
- **Visual:** paleta de la tabla del encargo; Libre Caslon Display (títulos grandes), Libre Caslon Text (subtítulos, citas), Libre Franklin (cuerpo, 17–18 px escritorio, 16 px móvil, máx. 70ch). Sin degradados, sin `backdrop-filter`, radios 0–4 px, sin sombras difusas, hover = color/subrayado. `section-eyebrow` como mucho en 2 lugares. `.reveal` solo en 3 momentos (quiénes somos de portada, cita, llamada final) y desactivado con `prefers-reduced-motion`. Detalle gráfico: línea fina roja (`.rule`) como separador, inspirada en el trazo del logo.
- **Íconos:** set Phosphor light en línea, únicos permitidos: list (menú), x (cerrar), magnifying-glass, phone, envelope, map-pin, clock, facebook-logo, instagram-logo, youtube-logo, arrow-right, arrow-up-right, caret-down. Tamaño 20 px, `stroke` 1.5 (light), color `--tinta` o `--rojo`. Sin emojis ni símbolos (📅 ⏱ ✔ ✕ →).
- **Logo:** `assets/img/logo.png` (1238×1271, transparente, 537 KB) → copias redimensionadas con PowerShell System.Drawing: `logo-128.png` (header/menú), `favicon-32.png`, `apple-touch-icon.png` (180). Footer: mismo PNG con `filter: brightness(0) invert(1)` (blanco).
- **Fotos:** locales en `assets/img/` con nombres descriptivos (ver `docs/imagenes.md`). Mientras no existan: marcador `--rojo-tinte` con proporción correcta y nombre del archivo. Todas `loading="lazy"` salvo hero, con `width`/`height` y `object-fit: cover`.
- **Código:** HTML semántico, un `h1` por página, `alt` en todo, foco visible, objetivos táctiles ≥ 44 px, Open Graph + favicon en las 7 páginas. Cero `style="…"` y cero `onclick` en HTML/JS.

## Restricciones globales

- Sin frameworks ni build. Debe funcionar abriendo `index.html` con doble clic.
- No inventar datos. No borrar contenido existente salvo lo listado arriba (cifras de relleno, insignia "+90 Años" que repite un dato ya presente en el texto).
- Fuentes prohibidas: Inter, Poppins, Montserrat, Playfair Display, Roboto, Open Sans, Cormorant Garamond, Plus Jakarta Sans.
- Colores: solo variables de `css/variables.css`. Prohibido azul marino y dorado (`#18243c`, `#c59b27` y familia).
- Sin `linear-gradient`, `radial-gradient`, `backdrop-filter`, `translateY(-` en hover.

## Riesgos a revisar (Review Focus)

1. **Imagen inexistente** → el marcador debe verse (no ícono de imagen rota ni `alt` suelto). Probado por capturas en fase 5.
2. **Móvil 375 px** → sin scroll horizontal en ninguna página (`document.documentElement.scrollWidth <= 375`). Probado en fase 5.
3. **Filtro de Presencia sin resultados o región sin comunidades** → no ocurre con los datos actuales; botón "Todas" siempre restaura la lista.
4. **Teclado** → menú, buscador, modales y mapa operables con Tab/Enter/Escape; foco vuelve al disparador al cerrar modal.
5. **Abrir por `file://`** → nada depende de `fetch` ni de módulos ES; scripts clásicos.

---

## Archivos

| Archivo | Responsabilidad |
|---|---|
| `css/variables.css` | Paleta, fuentes, escala tipográfica, espaciados, radios |
| `css/layout.css` | Reset, tipografía base, contenedores, header, nav, menú móvil, footer, encabezado de página |
| `css/components.css` | Botones, `.media` (foto/marcador), enlaces, formularios, FAQ, modales, buscador, toast, filtros, línea de tiempo |
| `css/pages.css` | Composiciones propias de cada página (portada, presencia, etc.) |
| `js/data.js` | Datos (solo cambian `image`/`thumb` a rutas locales y se añade `region` si hace falta; textos intactos) |
| `js/components.js` | `icon()`, `media()`, header, footer, modales |
| `js/main.js` | Comportamiento común + inicializadores por página |
| `pages/presencia.html` | Nueva |
| `tools/check.mjs` | Verificación estática (enlaces, anclas, reglas de estilo) |
| `docs/imagenes.md`, `docs/pendientes.md` | Entregables |

### Interfaces compartidas (definidas en Fase 1, usadas por todas)

- `icon(name: string, opts?: {size?: number, label?: string}) -> string` — SVG en línea; `aria-hidden="true"` salvo que haya `label`.
- `media(file: string, alt: string, ratio: '16x9'|'4x3'|'3x2'|'4x5'|'1x1', opts?: {eager?: boolean, w?: number, h?: number}) -> string` — `<figure class="media media--{ratio}"><img src="{base}assets/img/{file}" alt width height loading><figcaption class="media-ph">{file}</figcaption></figure>`. Sin `eager` → `loading="lazy"`.
- `window.SITE_BASE` — `''` en `index.html`, `'../'` en `pages/`; se lee de `<body data-base>`.
- `renderInstitutionalHeader(activePage, basePath)`, `renderInstitutionalFooter(basePath)`, `renderModalsAndOverlays()` — mismas firmas que hoy. `activePage` ∈ `inicio|quienes-somos|presencia|que-hacemos|ser-agustino|noticias|contacto`.
- `<body data-page="…" data-base="…">` + `main.js` → `PAGE_INIT[page]?.()`; las páginas ya no tienen `<script>` en línea.
- Marcado de foto inexistente: `main.js` añade `img.addEventListener('error', () => figure.classList.add('is-missing'))` (y comprueba `img.complete && !img.naturalWidth`); `.is-missing img {display:none}` deja visible `.media-ph`.
- `openNewsModal(id)`, `openSaintModal(id)`, `openCommunityModal(comm)` — se conservan; disparadores con `data-news-id` / `data-saint-id` vía delegación de eventos.

---

## Fase 0 — Plan, documentos y verificador

**Archivos:** crear `docs/plan-rediseno.md`, `docs/imagenes.md`, `docs/pendientes.md`, `tools/check.mjs`.

- [x] **0.1** `docs/imagenes.md`: tabla `archivo | dónde se usa | proporción y tamaño | alt | prompt ES | prompt EN | nota`. Estilo común en cabecera (documental, luz natural cálida, colores sobrios con toque de rojo, grano de película, sin texto/logos/rostros definidos/manos deformes). Imágenes que representan un edificio concreto (colegio, convento, teologado) → nota "reemplazar por foto real" y prompt solo de ambiente.
- [x] **0.2** `docs/pendientes.md`: fotos reales a conseguir; datos a confirmar (teléfonos y correos por comunidad, horario de secretaría, cuenta bancaria BNB, misas de Tupuraya "Domingos 9:00 y 19:30" que solo aparecen en Qué hacemos, enlaces de redes sociales hoy genéricos `facebook.com`, enlaces "Privacidad/Términos/Brand Portal" sin destino → se quitan).
- [x] **0.3** `tools/check.mjs` (Node, sin dependencias). Recorre `index.html`, `pages/*.html`, `js/*.js`, `css/*.css` y falla (exit 1, lista de errores) si:
  - un `href` local apunta a un `.html` inexistente, o a `#id` que no existe como `id="id"` en el HTML destino (`href="#x"` → misma página; hrefs de `components.js` con `${basePath}` se resuelven desde raíz);
  - aparece `style="` u `onclick=` en `.html` o `.js`;
  - aparece `gradient(`, `backdrop-filter`, `Cormorant`, `Jakarta`, `#18243c`, `#c59b27` (insensible a mayúsculas) en cualquier archivo;
  - aparece alguno de `📅 ⏱ ✔ ✕ ✓ →` en `.html`/`.js`;
  - una página `.html` tiene ≠ 1 `<h1`;
  - un `<img` en `.html` carece de `alt`, `width` o `height`.
- [x] **0.4** Ejecutar `node tools/check.mjs` → **esperado: FALLA** con decenas de errores (estado actual). Confirma que el verificador detecta.
- [x] **0.5** Commit `docs: plan de rediseño, imágenes, pendientes y verificador`.

## Fase 1 — Base visual y componentes compartidos

**Archivos:** reescribir `css/variables.css`, `css/layout.css`, `css/components.css`, vaciar `css/pages.css` (se rellena por fase); reescribir `js/components.js`, `js/main.js` (núcleo); `<head>` y `<body>` de las 6 páginas; crear `assets/img/logo-128.png`, `favicon-32.png`, `apple-touch-icon.png`.

- [x] **1.1** Logos: script PowerShell (System.Drawing, `HighQualityBicubic`, conserva alfa) genera los 3 PNG. Verificar con `ls -la assets/img`: tamaños < 30 KB.
- [x] **1.2** `variables.css`: las 9 variables de color del encargo con sus valores exactos; `--font-display: 'Libre Caslon Display', Georgia, serif`; `--font-serif: 'Libre Caslon Text', Georgia, serif`; `--font-sans: 'Libre Franklin', system-ui, sans-serif`; escala `--fs-1…--fs-7` con `clamp()` (cuerpo `clamp(1rem, .95rem + .25vw, 1.125rem)`); `--measure: 68ch`; radios `--r: 2px`; `--header-h`.
- [x] **1.3** `layout.css`: reset, foco visible (`outline: 2px solid var(--rojo); outline-offset: 3px`), `.container`, `.rule`, header blanco con borde inferior `--linea` (sin blur), nav escritorio ≥ 1024 px con desplegables por `:hover`/`:focus-within`, menú móvil a pantalla completa (fondo blanco, enlaces `--fs-4` serif, objetivos ≥ 44 px), `.page-head` (migas, h1, entradilla, imagen 16:9 debajo), footer `--rojo-oscuro`.
- [x] **1.4** `components.css`: `.btn` (sólido `--rojo`, hover `--rojo-oscuro`), `.btn--ghost` (borde), `.btn--light` (sobre rojo), `.link-arrow` (subrayado en hover), `.media` + `.media-ph` + `.is-missing`, formularios, FAQ, modal, buscador, toast, `.filters`, `.timeline`, `.reveal` (opacidad + 12 px, 600 ms; `@media (prefers-reduced-motion: reduce)` sin transición y visible).
- [x] **1.5** `components.js`: `icon()` con los 13 trazos Phosphor light; `media()`; header (logo-128 + "Agustinos" / "Vicariato de Bolivia · O.S.A."), nav de 7 entradas, botón buscar, botón menú; menú móvil; footer (logo blanco, sede, enlaces principales, presencia, redes, ©); modales sin `✕` (usar `icon('x')`).
- [x] **1.6** `main.js` núcleo: lee `data-base`/`data-page`, inyecta componentes (sustituye los `<script>` en línea), header, menú móvil (Escape cierra, bloqueo de scroll, foco al botón), buscador (resultados como `<button>` en lista), modales (foco al disparador al cerrar), delegación `[data-news-id]`/`[data-saint-id]`, FAQ (`aria-expanded`), formularios + toast, reveal, `is-missing`, `PAGE_INIT`. `escapeHtml` se conserva.
- [x] **1.7** `<head>` de las 7 páginas: Google Fonts `Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Libre+Franklin:wght@400;500;600`, `og:title`, `og:description`, `og:type=website`, `og:image` (`assets/img/hero-comunidad.jpg`), `og:locale=es_BO`, favicon y apple-touch-icon. `<body data-page data-base>`.
- [x] **1.8** Abrir `index.html` en Edge headless a 1440 y 375 → header, menú y footer correctos (contenido aún sin estilo es aceptable).
- [x] **1.9** Commit `rediseño: base visual, paleta, tipografía, header, footer e íconos`.

## Fase 2 — Portada

**Archivos:** `index.html`, `css/pages.css` (bloque `/* Portada */`), `js/main.js` (`PAGE_INIT.inicio`), `js/data.js` (`thumb` → rutas locales).

- [x] **2.1** `index.html` con las secciones (a)–(g) del diseño, textos existentes con mayúscula inicial. Hero: `hero-comunidad.jpg` 16:9 eager, capa plana `--tinta` 45 %, h1 "Una sola alma y un solo corazón hacia Dios", botones "Quiénes somos" y "Vocaciones". (c): retícula asimétrica 12 col — Educación (grande, 4:5) / Formación / Parroquias / Misiones (3:2), cada una foto + título + 1 frase existente + enlace a su ancla de Qué hacemos. (d): mapa reducido (mismo SVG que Presencia, vía `bolivia-map` en `components.js`) + lista de las 4 regiones con nombre de obras → `presencia.html#{dept}`.
- [x] **2.2** `PAGE_INIT.inicio`: render 3 noticias (`news.slice(0,3)`), fecha y tiempo como texto "18 Oct 2026 · 4 min de lectura", botón otra cita.
- [x] **2.3** `node tools/check.mjs` → sin errores en `index.html`. Captura 375/768/1440.
- [x] **2.4** Commit `rediseño: portada editorial`.

> Nota de interfaz: el SVG del mapa vive en `components.js` como `renderBoliviaMap(opts: {interactive: boolean, base: string}) -> string`; los puntos llevan `data-dept="la-paz|yungas|cochabamba|santa-cruz"`. Silueta simplificada (≈ 40 vértices), etiquetada como "mapa esquemático".

## Fase 3 — Presencia en Bolivia y Contacto

**Archivos:** crear `pages/presencia.html`; modificar `pages/contacto.html`, `css/pages.css`, `js/main.js` (`PAGE_INIT.presencia`, `PAGE_INIT.contacto`), `js/data.js` (`image` → rutas locales).

- [x] **3.1** `presencia.html`: `.page-head`; bloque "Estructura del Vicariato" (`id="estructura"`, texto Dependencia y Hermandad + lista de las 6 obras por tipo: sede, formación, educación, misión, pastoral); mapa interactivo + botones `Todas | La Paz | Yungas | Cochabamba | Santa Cruz`; contenedor `#presenceList`. Secciones por región con `id` = dept (anclas para portada).
- [x] **3.2** `PAGE_INIT.presencia`: agrupa comunidades por `dept` en orden La Paz, Yungas, Cochabamba, Santa Cruz; cada ficha: `media(image, name, '3x2')`, ciudad, nombre (h3), rol, descripción, `dl` con Dirección / Horario / Teléfono (`tel:`) / Correo (`mailto:`). Clic en punto o botón → filtra, marca `aria-pressed`, actualiza hash. Hash al cargar (`#cochabamba`) → aplica filtro.
- [x] **3.3** `contacto.html`: quitar directorio; dejar formulario, sede central (con iconos phone/envelope/map-pin/clock) y Colabora (`id="colabora"`, fondo `--rojo-oscuro` plano). Enlace "Ver todas las comunidades" → `presencia.html`.
- [x] **3.4** Actualizar todos los enlaces `contacto.html#comunidades` → `presencia.html`. `node tools/check.mjs` sin errores en estas dos páginas. Captura 375/768/1440, probar filtro a 375.
- [x] **3.5** Commit `rediseño: página Presencia en Bolivia y contacto simplificado`.

## Fase 4 — Páginas internas

**Archivos:** `pages/quienes-somos.html`, `pages/que-hacemos.html`, `pages/ser-agustino.html`, `pages/noticias.html`, `css/pages.css`, `js/main.js` (`PAGE_INIT` de cada una).

- [x] **4.1** Quiénes somos: `.page-head`; carisma como 3 párrafos numerados tipografiados (sin íconos, sin tarjetas); historia con `.timeline`; recuadro `id="organizacion"` (Dependencia y Hermandad) + enlace a Presencia; santos como lista editorial (nombre, título, fiesta) con botón de semblanza; bloque `id="fray-calancha"`; San Agustín sobre `--rojo-oscuro` plano (`id="san-agustin"`).
- [x] **4.2** Qué hacemos: `.page-head`; secciones `#educacion` (con `#colegio-cbba`), `#teologado`, `#pastoral`, `#misiones` en texto + imagen alternando; listas con raya fina roja en vez de ✔; parroquias como lista con horario.
- [x] **4.3** Vocaciones (`ser-agustino.html`): título "Vocaciones"; `#llamada` texto + cita; `#etapas` `.timeline` numerada; FAQ; `#discernimiento` formulario.
- [x] **4.4** Noticias: filtros + búsqueda en vivo; primera noticia destacada a ancho completo, resto en lista de 2–3 columnas sin sombra; mensaje sin resultados con clase (no `style`).
- [x] **4.5** `node tools/check.mjs` sin errores en estas páginas. Capturas 375/768/1440.
- [x] **4.6** Commit `rediseño: páginas internas`.

## Fase 5 — Limpieza y verificación final

- [x] **5.1** Eliminar CSS sin uso: para cada selector de clase en `css/*.css`, buscarlo en HTML/JS; borrar los que no aparecen.
- [x] **5.2** Recortar `.section-eyebrow` a ≤ 2 usos y `.reveal` a ≤ 3 (`grep -c`).
- [x] **5.3** `node tools/check.mjs` → **esperado: 0 errores**.
- [x] **5.4** Capturas Edge headless de las 7 páginas a 375, 768, 1440 (`--screenshot --window-size=W,H`, página completa vía `--force-device-scale-factor=1`) y revisión visual de cada una; comprobar sin scroll horizontal a 375 (script en consola headless `--dump-dom` no basta → revisar capturas + `overflow-x` en CSS).
- [x] **5.5** Actualizar `docs/pendientes.md` con lo descubierto. Commit `rediseño: limpieza de CSS, verificación y pendientes`.

## Desvíos respecto al plan

- San Agustín (Quiénes somos) y Colabora (Contacto) van sobre `--rojo` y no sobre `--rojo-oscuro`: quedan justo encima del footer, que es `--rojo-oscuro`, y se confundían con él.
- Noticias no lleva foto de cabecera: la noticia más reciente, destacada a todo el ancho, cumple esa función.
- `.section-eyebrow` se eliminó: no se usa en ninguna página.
- El buscador global y el de noticias ignoran tildes («educacion» encuentra «Educación»).
- Las fases 3 a 5 se verificaron con Chromium en lugar de Edge, a 375, 768 y 1440 px.
