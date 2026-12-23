/**
 * Comportamiento del sitio — Agustinos Bolivia
 * Cada página declara <body data-page="…" data-base="…">; aquí se inyectan header,
 * footer y modales, y se ejecuta el inicializador de esa página (PAGE_INIT).
 */

const BASE = document.body.dataset.base || '';
const PAGE = document.body.dataset.page || '';
window.SITE_BASE = BASE;
document.documentElement.classList.remove('no-js');

function escapeHtml(text) {
  if (text === undefined || text === null) return '';
  return String(text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

const DATA = typeof AGUSTINOS_DATA !== 'undefined' ? AGUSTINOS_DATA : { communities: [], news: [], saints: [], quotes: [], faqs: [] };
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* --------------------------------------------------------------------------
   Utilidades de formato
   -------------------------------------------------------------------------- */
const MONTHS = { ene: 'enero', jan: 'enero', feb: 'febrero', mar: 'marzo', abr: 'abril', apr: 'abril', may: 'mayo', jun: 'junio', jul: 'julio', ago: 'agosto', aug: 'agosto', sep: 'septiembre', oct: 'octubre', nov: 'noviembre', dic: 'diciembre', dec: 'diciembre' };

// "18 Oct 2026" -> "18 de octubre de 2026"
function longDate(d) {
  const m = /^(\d{1,2})\s+(\w{3})\w*\s+(\d{4})$/.exec(String(d).trim());
  const month = m && MONTHS[m[2].toLowerCase()];
  return month ? `${Number(m[1])} de ${month} de ${m[3]}` : d;
}

// Para buscar sin que importen mayúsculas ni tildes: "educacion" encuentra "Educación"
const plain = text => String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// "28 de Agosto" lleva el prefijo "Fiesta:"; "Memoria Histórica" se muestra tal cual
const feastLabel = feast => (/^\d/.test(feast) ? `Fiesta: ${feast}` : feast);

const SAINTS_SHOWN = 6;

/** Santos con fiesta («28 de agosto»), del más próximo a `today` al más lejano, dando la vuelta al año. */
function saintsByFeast(today) {
  const names = Object.values(MONTHS).filter((m, i, all) => all.indexOf(m) === i);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return DATA.saints.flatMap(s => {
    const [, day, month] = s.feast.match(/^(\d+) de (\S+)$/) || [];
    if (!day) return [];
    let date = new Date(start.getFullYear(), names.indexOf(month), Number(day));
    if (date < start) date = new Date(start.getFullYear() + 1, names.indexOf(month), Number(day));
    return [{ ...s, days: Math.round((date - start) / 864e5) }];
  }).sort((a, b) => a.days - b.days);
}

const telHref = phone => String(phone).replace(/[^\d+]/g, '');

/* --------------------------------------------------------------------------
   Estructura compartida
   -------------------------------------------------------------------------- */
function injectChrome() {
  const slots = [
    ['headerPlaceholder', () => renderInstitutionalHeader(PAGE, BASE)],
    ['footerPlaceholder', () => renderInstitutionalFooter(BASE)],
    ['modalsPlaceholder', () => renderModalsAndOverlays()]
  ];
  // outerHTML: el header no queda envuelto en un div (sticky necesita al body como padre)
  for (const [id, render] of slots) { const el = document.getElementById(id); if (el) el.outerHTML = render(); }
}

/* Fotos que aún no existen: se oculta la <img> y queda el marcador */
function markMissing(img) { img.closest('.media')?.classList.add('is-missing'); }
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') markMissing(e.target); }, true);
function checkMedia(root = document) {
  $$('.media img', root).forEach(img => { if (img.complete && img.naturalWidth === 0) markMissing(img); });
}

/* --------------------------------------------------------------------------
   Modales (buscador, lector) con foco atrapado y devuelto al disparador
   -------------------------------------------------------------------------- */
let openLayer = null;
let lastFocus = null;

function openLayerEl(el, focusTarget) {
  if (!openLayer) lastFocus = document.activeElement;
  else openLayer.hidden = true;
  el.hidden = false;
  openLayer = el;
  document.body.classList.add('is-locked');
  (focusTarget || $('[data-close]', el) || el).focus();
}

function closeLayer(restoreFocus = true) {
  if (!openLayer) return;
  openLayer.hidden = true;
  openLayer = null;
  document.body.classList.remove('is-locked');
  if (restoreFocus && lastFocus) lastFocus.focus();
}

document.addEventListener('keydown', e => {
  if (!openLayer) return;
  if (e.key === 'Escape') { closeLayer(); return; }
  if (e.key !== 'Tab') return;
  const focusables = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex="0"]', openLayer).filter(n => n.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0], last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

function initLayers() {
  document.addEventListener('click', e => {
    if (e.target.closest('[data-close]') || e.target.classList.contains('modal')) closeLayer();
    const news = e.target.closest('[data-news-id]');
    if (news) openNewsModal(news.dataset.newsId);
    const saint = e.target.closest('[data-saint-id]');
    if (saint) openSaintModal(saint.dataset.saintId);
  });
}

function showContent(html) {
  const body = $('#contentBody');
  body.innerHTML = html;
  checkMedia(body);
  openLayerEl($('#contentModal'));
}

function openNewsModal(id) {
  const n = DATA.news.find(x => String(x.id) === String(id));
  if (!n) return;
  showContent(`
    <p class="news-meta"><span class="cat">${escapeHtml(n.categoryLabel)}</span> · ${escapeHtml(longDate(n.date))} · ${escapeHtml(n.readTime)}</p>
    <h2 id="contentTitle">${escapeHtml(n.title)}</h2>
    ${media(n.thumb, n.title, '3x2')}
    <div class="article">${escapeHtml(n.content)}</div>
    <div class="modal-foot"><a class="text-link" href="${BASE}pages/contacto.html">¿Quieres más información o colaborar? Escríbenos</a></div>`);
}

function openSaintModal(id) {
  const s = DATA.saints.find(x => x.id === id);
  if (!s) return;
  if (s.page) { location.href = BASE + s.page; return; }
  showContent(`
    <p class="news-meta">${escapeHtml(feastLabel(s.feast))}</p>
    <h2 id="contentTitle">${escapeHtml(s.name)}</h2>
    <p class="lead">${escapeHtml(s.title)}</p>
    ${s.quote ? `<blockquote class="quote"><p>«${escapeHtml(s.quote)}»</p></blockquote>` : ''}
    <p>${escapeHtml(s.bio)}</p>`);
}

function communityFacts(c) {
  return `<dl class="facts">
    <div><dt>Dirección</dt><dd>${escapeHtml(c.address)}</dd></div>
    <div><dt>Horario</dt><dd>${escapeHtml(c.schedule)}</dd></div>
    <div><dt>Teléfono</dt><dd><a href="tel:${telHref(c.phone)}">${escapeHtml(c.phone)}</a></dd></div>
    <div><dt>Correo</dt><dd><a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a></dd></div>
  </dl>`;
}

function openCommunityModal(c) {
  showContent(`
    <p class="news-meta">${escapeHtml(c.city)}</p>
    <h2 id="contentTitle">${escapeHtml(c.name)}</h2>
    <p class="lead">${escapeHtml(c.role)}</p>
    ${media(c.image, c.name, '3x2')}
    <p>${escapeHtml(c.description)}</p>
    <div class="modal-foot">${communityFacts(c)}</div>`);
}

/* --------------------------------------------------------------------------
   Menú móvil
   -------------------------------------------------------------------------- */
function initMenu() {
  const menu = $('#siteMenu'), toggle = $('#menuToggle'), close = $('#menuClose');
  if (!menu || !toggle) return;
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    if (open) openLayerEl(menu, close);
    else closeLayer();
  };
  toggle.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  $$('a', menu).forEach(a => a.addEventListener('click', () => closeLayer(false)));
  window.addEventListener('resize', () => { if (window.innerWidth >= 1200 && openLayer === menu) setOpen(false); });
  new MutationObserver(() => { if (menu.hidden) toggle.setAttribute('aria-expanded', 'false'); }).observe(menu, { attributes: true, attributeFilter: ['hidden'] });
}

/* --------------------------------------------------------------------------
   Buscador global
   -------------------------------------------------------------------------- */
function initSearch() {
  const modal = $('#searchModal'), input = $('#searchInput'), results = $('#searchResults');
  if (!modal) return;
  const hint = '<p class="search-hint">Escribe al menos dos letras: «Cochabamba», «colegio», «noviciado», «San Nicolás»…</p>';
  results.innerHTML = hint;

  $$('[data-open-search]').forEach(b => b.addEventListener('click', () => openLayerEl(modal, input)));

  let matches = [];
  input.addEventListener('input', () => {
    const q = plain(input.value.trim());
    if (q.length < 2) { results.innerHTML = hint; return; }
    const has = (...fields) => fields.some(f => plain(f).includes(q));
    matches = [
      ...DATA.communities.filter(c => has(c.name, c.city, c.description)).map(c => ({ type: 'Comunidad', title: c.name, sub: `${c.city} — ${c.role}`, run: () => openCommunityModal(c) })),
      ...DATA.news.filter(n => has(n.title, n.excerpt, n.categoryLabel)).map(n => ({ type: 'Noticia', title: n.title, sub: `${longDate(n.date)} — ${n.categoryLabel}`, run: () => openNewsModal(n.id) })),
      ...DATA.saints.filter(s => has(s.name, s.title, s.bio)).map(s => ({ type: 'Santos', title: s.name, sub: s.title, run: () => openSaintModal(s.id) }))
    ];
    results.innerHTML = matches.length
      ? matches.map((m, i) => `<button class="search-result" type="button" data-i="${i}"><span><span class="search-title">${escapeHtml(m.title)}</span><span class="search-sub">${escapeHtml(m.sub)}</span></span><span class="search-type">${m.type}</span></button>`).join('')
      : `<p class="search-hint">No hay resultados para «${escapeHtml(input.value.trim())}». Prueba con el nombre de una ciudad o de una comunidad.</p>`;
  });

  results.addEventListener('click', e => {
    const b = e.target.closest('.search-result');
    if (b) matches[b.dataset.i].run();
  });
}

/* --------------------------------------------------------------------------
   Formularios, aviso y aparición
   -------------------------------------------------------------------------- */
function showToast(message, duration = 5000) {
  const t = $('#siteToast');
  if (!t) return;
  t.textContent = message;
  t.classList.add('is-shown');
  setTimeout(() => t.classList.remove('is-shown'), duration);
}

function initForms() {
  const forms = {
    contactForm: n => `Gracias, ${n}. Tu mensaje ha sido enviado a la secretaría del Vicariato de Bolivia.`,
    vocacionForm: n => `Paz y bien, ${n}. El equipo de Pastoral Vocacional se contactará contigo para acompañar tu discernimiento.`
  };
  for (const [id, msg] of Object.entries(forms)) {
    const f = document.getElementById(id);
    if (!f) continue;
    f.addEventListener('submit', e => {
      e.preventDefault();
      showToast(msg(f.elements.nombre?.value.trim() || 'hermano/a'));
      f.reset();
    });
  }
}

function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-visible')); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

/* --------------------------------------------------------------------------
   Piezas por página
   -------------------------------------------------------------------------- */
function newsCard(n, lead = false) {
  return `<article class="news-item${lead ? ' news-item--lead' : ''}">
    ${media(n.thumb, n.title, '3x2')}
    <div>
    <p class="news-meta"><span class="cat">${escapeHtml(n.categoryLabel)}</span> · ${escapeHtml(longDate(n.date))} · ${escapeHtml(n.readTime)}</p>
    <h3><button class="news-open" type="button" data-news-id="${n.id}">${escapeHtml(n.title)}</button></h3>
    <p>${escapeHtml(n.excerpt)}</p>
    </div>
  </article>`;
}

function initQuoteCycle() {
  const btn = $('#quoteNext'), text = $('#quoteText'), src = $('#quoteSource');
  if (!btn || !DATA.quotes.length) return;
  let i = 0;
  btn.addEventListener('click', () => {
    i = (i + 1) % DATA.quotes.length;
    text.textContent = `«${DATA.quotes[i].text}»`;
    src.textContent = DATA.quotes[i].source;
  });
}

function placeCard(c) {
  return `<article class="place">
    ${media(c.image, c.name, '3x2')}
    <div class="place-body">
      <p class="place-city">${escapeHtml(c.city)}</p>
      <h3>${escapeHtml(c.name)}</h3>
      <p class="place-role">${escapeHtml(c.role)}</p>
      <p>${escapeHtml(c.description)}</p>
      ${communityFacts(c)}
    </div>
  </article>`;
}

/** Video de portada: botón de pausa, y detenido de entrada si la persona pidió menos movimiento. */
function initHeroVideo() {
  const video = $('#heroVideo');
  const toggle = $('#heroToggle');
  if (!video || !toggle) return;
  const label = () => { toggle.textContent = video.paused ? 'Reproducir video' : 'Pausar video'; };
  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  toggle.addEventListener('click', () => { if (video.paused) video.play().catch(label); else video.pause(); });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { video.autoplay = false; video.pause(); }
  toggle.hidden = false;
  label();
}

const PAGE_INIT = {
  inicio() {
    const list = $('#homeNews');
    if (list) list.innerHTML = DATA.news.slice(0, 3).map(n => newsCard(n)).join('');
    const map = $('#homeMap');
    if (map) map.innerHTML = renderBoliviaMap(false, BASE);
    const regions = $('#homeRegions');
    if (regions) regions.innerHTML = REGIONS.map(r => `
      <li><a href="${BASE}pages/presencia.html#${r.id}">
        <span class="region-list-name">${r.name}</span>
        <span class="region-list-works">${DATA.communities.filter(c => c.dept === r.id).map(c => escapeHtml(c.name)).join('<br>')}</span>
      </a></li>`).join('');
    initQuoteCycle();
    initHeroVideo();
  },

  presencia() {
    const list = $('#presenceList'), mapBox = $('#presenceMap');
    if (!list) return;
    mapBox.innerHTML = renderBoliviaMap(true, BASE);
    const structure = $('#structureList');
    if (structure) structure.innerHTML = DATA.communities.map(c => `
      <div><dt>${escapeHtml(c.role)}</dt><dd><a href="#${c.dept}" data-jump="${c.dept}">${escapeHtml(c.name)}</a><span>${escapeHtml(c.city)}</span></dd></div>`).join('');
    const valid = ['all', ...REGIONS.map(r => r.id)];

    const apply = (filter, updateHash) => {
      if (!valid.includes(filter)) filter = 'all';
      list.innerHTML = REGIONS.filter(r => filter === 'all' || r.id === filter).map(r => `
        <section class="region" id="${r.id}" aria-labelledby="region-${r.id}">
          <h2 class="region-name rule" id="region-${r.id}">${r.name}</h2>
          <div class="places">${DATA.communities.filter(c => c.dept === r.id).map(placeCard).join('')}</div>
        </section>`).join('');
      checkMedia(list);
      $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
      $$('.map-pt', mapBox).forEach(p => p.setAttribute('aria-pressed', String(p.dataset.dept === filter)));
      if (updateHash) history.replaceState(null, '', filter === 'all' ? location.pathname : `#${filter}`);
    };

    $$('[data-filter]').forEach(b => b.addEventListener('click', () => apply(b.dataset.filter, true)));
    $$('[data-jump]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      apply(a.dataset.jump, true);
      $('#comunidades').scrollIntoView();
    }));
    $$('.map-pt', mapBox).forEach(p => {
      const go = () => apply(p.getAttribute('aria-pressed') === 'true' ? 'all' : p.dataset.dept, true);
      p.addEventListener('click', go);
      p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    apply(location.hash.slice(1) || 'all', false);
    // Al llegar con #region, recolocar cuando ya cargaron fuentes y fotos
    window.addEventListener('load', () => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    });
    // Enlaces del footer a otra región estando ya en esta página
    window.addEventListener('hashchange', () => {
      const dept = location.hash.slice(1);
      if (!REGIONS.some(r => r.id === dept)) return;
      apply(dept, false);
      document.getElementById(dept).scrollIntoView();
    });
  },

  'quienes-somos'() {
    const list = $('#saintsList');
    if (!list) return;
    // La primera es la fiesta de hoy o la más próxima; después sigue el resto del año
    const [next, ...rest] = saintsByFeast(new Date());
    $('#saintNext').innerHTML = `
      <p class="saint-feast">${next.days === 0 ? 'Hoy celebramos' : 'Próxima celebración'}: ${escapeHtml(next.feast)}</p>
      <h3 class="h-display">${escapeHtml(next.name)}</h3>
      <p class="saint-title">${escapeHtml(next.title)}</p>
      <p>${escapeHtml(next.bio)}</p>
      ${next.page ? `<a class="text-link" href="${BASE}${next.page}">Conocer su vida</a>` : ''}`;
    const show = saints => {
      list.innerHTML = saints.map(s => `
      <li class="saint">
        <h4>${s.page
          ? `<a class="news-open" href="${BASE}${s.page}">${escapeHtml(s.name)}</a>`
          : `<button class="news-open" type="button" data-saint-id="${s.id}">${escapeHtml(s.name)}</button>`}</h4>
        <p class="saint-title">${escapeHtml(s.title)}</p>
        <p class="saint-feast">${escapeHtml(feastLabel(s.feast))}</p>
      </li>`).join('');
    };
    const more = $('#saintsMore');
    show(rest.slice(0, SAINTS_SHOWN));
    more.addEventListener('click', () => {
      const open = more.getAttribute('aria-expanded') !== 'true';
      more.setAttribute('aria-expanded', String(open));
      more.textContent = open ? 'Ver menos' : 'Ver todo el año';
      show(open ? rest : rest.slice(0, SAINTS_SHOWN));
    });
  },

  'ser-agustino'() {
    const box = $('#faqList');
    if (!box) return;
    box.innerHTML = DATA.faqs.map((f, i) => `
      <div class="faq-item">
        <h3><button class="faq-q" type="button" id="faq-q-${i}" aria-expanded="${i === 0}" aria-controls="faq-a-${i}">${escapeHtml(f.q)}${icon('caret-down')}</button></h3>
        <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"${i === 0 ? '' : ' hidden'}><p>${escapeHtml(f.a)}</p></div>
      </div>`).join('');
    box.addEventListener('click', e => {
      const q = e.target.closest('.faq-q');
      if (!q) return;
      const open = q.getAttribute('aria-expanded') !== 'true';
      $$('.faq-q', box).forEach(o => { o.setAttribute('aria-expanded', 'false'); $('#' + o.getAttribute('aria-controls')).hidden = true; });
      q.setAttribute('aria-expanded', String(open));
      $('#' + q.getAttribute('aria-controls')).hidden = !open;
    });
  },

  noticias() {
    const list = $('#newsList'), empty = $('#newsEmpty'), search = $('#newsSearch');
    if (!list) return;
    let filter = 'all', query = '';
    const render = () => {
      const items = DATA.news.filter(n => (filter === 'all' || n.category === filter) &&
        (!query || plain(n.title).includes(query) || plain(n.excerpt).includes(query)));
      // La más reciente va destacada solo en la vista completa, sin filtros
      const featured = filter === 'all' && !query;
      list.classList.toggle('news-grid--featured', featured);
      list.innerHTML = items.map((n, i) => newsCard(n, featured && i === 0)).join('');
      empty.hidden = items.length > 0;
      checkMedia(list);
    };
    $$('[data-news-filter]').forEach(b => b.addEventListener('click', () => {
      filter = b.dataset.newsFilter;
      $$('[data-news-filter]').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
      render();
    }));
    search.addEventListener('input', () => { query = plain(search.value.trim()); render(); });
    render();
  }
};

/* --------------------------------------------------------------------------
   Arranque (los scripts van al final del body: el DOM ya existe)
   -------------------------------------------------------------------------- */
injectChrome();
$$('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });
initLayers();
initMenu();
initSearch();
initForms();
PAGE_INIT[PAGE]?.();
checkMedia();
initReveal();
