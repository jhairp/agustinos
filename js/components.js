/**
 * Componentes compartidos — Agustinos Bolivia
 * Íconos, fotos con marcador, header, menú móvil, footer, modales y mapa de Bolivia.
 */

/* --------------------------------------------------------------------------
   Íconos: set único, trazo Phosphor "light" (viewBox 256, stroke 12)
   -------------------------------------------------------------------------- */
const ICONS = {
  list: '<line x1="40" y1="64" x2="216" y2="64"/><line x1="40" y1="128" x2="216" y2="128"/><line x1="40" y1="192" x2="216" y2="192"/>',
  x: '<line x1="200" y1="56" x2="56" y2="200"/><line x1="200" y1="200" x2="56" y2="56"/>',
  search: '<circle cx="112" cy="112" r="80"/><line x1="168.57" y1="168.57" x2="224" y2="224"/>',
  phone: '<path d="M164.39,145.34a8,8,0,0,1,7.59-.69l47.16,21.13a8,8,0,0,1,4.8,8.3A48.33,48.33,0,0,1,176,216,136,136,0,0,1,40,80,48.33,48.33,0,0,1,81.92,32.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L89.32,117a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59Z"/>',
  envelope: '<path d="M32,56H224V192a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V56Z"/><polyline points="224 56 128 144 32 56"/>',
  pin: '<circle cx="128" cy="104" r="32"/><path d="M208,104c0,72-80,128-80,128S48,176,48,104a80,80,0,0,1,160,0Z"/>',
  clock: '<circle cx="128" cy="128" r="96"/><polyline points="128 72 128 128 184 128"/>',
  facebook: '<circle cx="128" cy="128" r="96"/><path d="M168,88H152a24,24,0,0,0-24,24V224"/><line x1="96" y1="144" x2="160" y2="144"/>',
  instagram: '<circle cx="128" cy="128" r="40"/><rect x="32" y="32" width="192" height="192" rx="48"/><circle cx="180" cy="76" r="6" fill="currentColor" stroke="none"/>',
  youtube: '<polygon points="160 128 112 96 112 160 160 128"/><path d="M24,128c0,29.91,3.07,47.45,5.41,56.47A16,16,0,0,0,39,195.42C72.52,208.35,128,208,128,208s55.48.35,89-12.58a16,16,0,0,0,9.63-10.95c2.34-9,5.41-26.56,5.41-56.47s-3.07-47.45-5.41-56.47a16,16,0,0,0-9.63-11C183.48,47.65,128,48,128,48s-55.48-.35-89,12.58a16,16,0,0,0-9.63,11C27.07,80.54,24,98.09,24,128Z"/>',
  'arrow-right': '<line x1="40" y1="128" x2="216" y2="128"/><polyline points="144 56 216 128 144 200"/>',
  'arrow-up-right': '<line x1="64" y1="192" x2="192" y2="64"/><polyline points="88 64 192 64 192 168"/>',
  'caret-down': '<polyline points="208 96 128 176 48 96"/>'
};

function icon(name, label = '') {
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="icon" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${ICONS[name]}</svg>`;
}

/* --------------------------------------------------------------------------
   Foto local con marcador mientras el archivo no exista
   -------------------------------------------------------------------------- */
const MEDIA_SIZES = { '16x9': [2400, 1350], '21x9': [2400, 1030], '4x5': [1200, 1500], '3x2': [1200, 800] };

function media(file, alt, ratio = '3x2', eager = false) {
  const [w, h] = MEDIA_SIZES[ratio];
  return `<figure class="media media--${ratio}">
    <img src="${window.SITE_BASE || ''}assets/img/${file}" alt="${escapeHtml(alt)}" width="${w}" height="${h}"${eager ? '' : ' loading="lazy"'}>
    <figcaption class="media-ph" aria-hidden="true">${file}</figcaption>
  </figure>`;
}

/* --------------------------------------------------------------------------
   Navegación
   -------------------------------------------------------------------------- */
const NAV = [
  { id: 'inicio', label: 'Inicio', href: 'index.html' },
  { id: 'quienes-somos', label: 'Quiénes somos', href: 'pages/quienes-somos.html', sub: [
    ['Carisma agustiniano', 'pages/quienes-somos.html#carisma'],
    ['Historia en Bolivia', 'pages/quienes-somos.html#historia'],
    ['Organización del Vicariato', 'pages/quienes-somos.html#organizacion'],
    ['Santos y testigos', 'pages/quienes-somos.html#santos'],
    ['Fray Antonio de la Calancha', 'pages/quienes-somos.html#fray-calancha']
  ] },
  { id: 'san-agustin', label: 'San Agustín', href: 'pages/san-agustin.html' },
  { id: 'biblioteca', label: 'Biblioteca', href: 'pages/biblioteca.html' },
  { id: 'presencia', label: 'Presencia', href: 'pages/presencia.html' },
  { id: 'que-hacemos', label: 'Qué hacemos', href: 'pages/que-hacemos.html', sub: [
    ['Colegio Suizo Alemán', 'pages/que-hacemos.html#suizo-aleman'],
    ['Colegio San Agustín', 'pages/que-hacemos.html#colegio-cbba'],
    ['Kínder y CEA Santa Rita', 'pages/que-hacemos.html#santa-rita'],
    ['Teologado', 'pages/que-hacemos.html#teologado'],
    ['Parroquias y pastoral', 'pages/que-hacemos.html#pastoral'],
    ['Misiones y obras sociales', 'pages/que-hacemos.html#misiones']
  ] },
  { id: 'ser-agustino', label: 'Vocaciones', href: 'pages/ser-agustino.html' },
  { id: 'noticias', label: 'Noticias', href: 'pages/noticias.html' },
  { id: 'contacto', label: 'Contacto', href: 'pages/contacto.html' }
];

const SEDE = {
  name: 'Convento San Nicolás de Tolentino',
  address: 'Calle Mercado y Ayacucho, La Paz, Bolivia',
  phone: '+591 63432620',
  phoneHref: '+59163432620',
  email: 'vicariato@agustinosbolivia.org'
};

const SOCIAL = [
  ['Facebook', 'https://facebook.com', 'facebook'],
  ['Instagram', 'https://instagram.com', 'instagram'],
  ['YouTube', 'https://youtube.com', 'youtube']
];

function renderInstitutionalHeader(activePage = 'inicio', basePath = '') {
  const current = id => (id === activePage ? ' aria-current="page"' : '');

  const desktop = NAV.map(item => item.sub ? `
      <li class="nav-item">
        <a class="nav-link" href="${basePath}${item.href}"${current(item.id)}>${item.label}${icon('caret-down')}</a>
        <ul class="nav-sub">${item.sub.map(([l, h]) => `<li><a href="${basePath}${h}">${l}</a></li>`).join('')}</ul>
      </li>` : `
      <li class="nav-item"><a class="nav-link" href="${basePath}${item.href}"${current(item.id)}>${item.label}</a></li>`).join('');

  const mobile = NAV.map(item => `
      <li>
        <a class="menu-link" href="${basePath}${item.href}"${current(item.id)}>${item.label}</a>
        ${item.sub ? `<div class="menu-sub">${item.sub.map(([l, h]) => `<a href="${basePath}${h}">${l}</a>`).join('')}</div>` : ''}
      </li>`).join('');

  const brand = `
    <a class="brand" href="${basePath}index.html">
      <img class="brand-mark" src="${basePath}assets/img/logo-128.png" srcset="${basePath}assets/img/logo-256.png 2x" width="48" height="48" alt="">
      <span><span class="brand-name">Agustinos</span><span class="brand-sub">Vicariato de Bolivia<span class="hide-sm"> · O.S.A.</span></span></span>
    </a>`;

  return `
    <a class="skip-link" href="#main">Saltar al contenido</a>
    <header class="site-header">
      <div class="container header-inner">
        ${brand}
        <nav class="nav" aria-label="Principal"><ul class="nav-list">${desktop}</ul></nav>
        <div class="header-tools">
          <button class="icon-btn" type="button" data-open-search aria-label="Buscar en el sitio">${icon('search')}</button>
          <button class="icon-btn menu-toggle" type="button" id="menuToggle" aria-expanded="false" aria-controls="siteMenu">${icon('list')}<span class="visually-hidden">Abrir menú</span></button>
        </div>
      </div>
    </header>
    <div class="menu" id="siteMenu" role="dialog" aria-modal="true" aria-label="Menú" hidden>
      <div class="container menu-head">
        ${brand}
        <button class="icon-btn" type="button" id="menuClose">${icon('x')}<span class="visually-hidden">Cerrar menú</span></button>
      </div>
      <nav class="container menu-body" aria-label="Principal (móvil)">
        <ul class="menu-list">${mobile}</ul>
        <div class="menu-foot">
          <a href="tel:${SEDE.phoneHref}">${SEDE.phone}</a>
          <a href="mailto:${SEDE.email}">${SEDE.email}</a>
        </div>
      </nav>
    </div>`;
}

function renderInstitutionalFooter(basePath = '') {
  const places = (typeof AGUSTINOS_DATA !== 'undefined' ? AGUSTINOS_DATA.communities : [])
    .map(c => `<li><a href="${basePath}pages/presencia.html#${c.dept}">${escapeHtml(c.shortName || c.name)}</a></li>`).join('');

  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a class="footer-brand" href="${basePath}index.html">
            <img class="footer-logo" src="${basePath}assets/img/logo-256.png" width="64" height="64" alt="">
            <span><span class="brand-name">Agustinos</span><span class="brand-sub">Vicariato de Bolivia · O.S.A.</span></span>
          </a>
          <p class="footer-motto">«Una sola alma y un solo corazón orientados hacia Dios»</p>
          <div class="footer-social">
            ${SOCIAL.map(([l, h, i]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${l}">${icon(i)}</a>`).join('')}
          </div>
        </div>

        <div>
          <h2 class="footer-title">Secciones</h2>
          <ul class="footer-links">
            ${NAV.slice(1).map(i => `<li><a href="${basePath}${i.href}">${i.label}</a></li>`).join('')}
            <li><a href="${basePath}pages/contacto.html#colabora">Colabora</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-title">Presencia en Bolivia</h2>
          <ul class="footer-links">${places}</ul>
        </div>

        <div>
          <h2 class="footer-title">Sede central</h2>
          <ul class="footer-contact">
            <li>${icon('pin')}<span>${SEDE.name}<br>${SEDE.address}</span></li>
            <li>${icon('phone')}<a class="nowrap" href="tel:${SEDE.phoneHref}">${SEDE.phone}</a></li>
            <li>${icon('envelope')}<a href="mailto:${SEDE.email}">${SEDE.email}</a></li>
          </ul>
        </div>
      </div>

      <div class="container footer-bottom">
        © ${new Date().getFullYear()} Orden de San Agustín — Vicariato de Bolivia.
      </div>
    </footer>`;
}

function renderModalsAndOverlays() {
  return `
    <div class="modal" id="searchModal" role="dialog" aria-modal="true" aria-label="Buscar en el sitio" hidden>
      <div class="search-box">
        <div class="search-field">
          ${icon('search')}
          <label class="visually-hidden" for="searchInput">Buscar</label>
          <input type="search" id="searchInput" placeholder="Comunidades, noticias, santos…" autocomplete="off">
          <button class="icon-btn" type="button" data-close>${icon('x')}<span class="visually-hidden">Cerrar buscador</span></button>
        </div>
        <div class="search-results" id="searchResults" aria-live="polite"></div>
      </div>
    </div>

    <div class="modal" id="contentModal" role="dialog" aria-modal="true" aria-labelledby="contentTitle" hidden>
      <div class="modal-box">
        <button class="icon-btn modal-close" type="button" data-close>${icon('x')}<span class="visually-hidden">Cerrar</span></button>
        <div class="modal-body" id="contentBody"></div>
      </div>
    </div>

    <div class="toast" id="siteToast" role="status" aria-live="polite"></div>`;
}

/* --------------------------------------------------------------------------
   Mapa esquemático de Bolivia (proyección simple lon/lat, no a escala exacta)
   -------------------------------------------------------------------------- */
const REGIONS = [
  { id: 'la-paz', name: 'La Paz', x: 55, y: 210, lx: 47, ly: 236, anchor: 'middle' },
  { id: 'yungas', name: 'Yungas', x: 76, y: 200, lx: 86, ly: 188, anchor: 'start' },
  { id: 'cochabamba', name: 'Cochabamba', x: 115, y: 237, lx: 115, ly: 263, anchor: 'middle' },
  { id: 'santa-cruz', name: 'Santa Cruz', x: 205, y: 248, lx: 217, ly: 253, anchor: 'start' }
];
const BOLIVIA_PATH = 'M12 43L39 48L84 27L138 6L141 39L171 84L216 105L270 120L288 132L294 168L351 204L348 234L372 258L357 309L327 294L249 303L231 333L222 381L183 375L168 399L150 378L129 378L111 369L84 399L63 399L54 354L39 327L30 285L15 243L30 204L18 174L36 147L33 105L39 90Z';

function renderBoliviaMap(interactive = false, basePath = '') {
  const point = r => {
    const inner = `<circle class="map-hit" cx="${r.x}" cy="${r.y}" r="16"/><circle class="map-dot" cx="${r.x}" cy="${r.y}" r="6"/>
      <text class="map-label" x="${r.lx}" y="${r.ly}" text-anchor="${r.anchor}">${r.name}</text>`;
    return interactive
      ? `<g class="map-pt" data-dept="${r.id}" tabindex="0" role="button" aria-pressed="false" aria-label="Mostrar ${r.name}">${inner}</g>`
      : `<a class="map-pt" href="${basePath}pages/presencia.html#${r.id}" aria-label="${r.name}">${inner}</a>`;
  };
  return `<svg class="bolivia-map" viewBox="0 0 390 410" role="group" aria-label="Mapa esquemático de Bolivia con la presencia agustiniana">
    <path class="map-land" d="${BOLIVIA_PATH}"/>
    ${REGIONS.map(point).join('')}
  </svg>`;
}
