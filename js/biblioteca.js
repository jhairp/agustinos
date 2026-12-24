/**
 * Biblioteca de San Agustín: estante, animación del libro y lector.
 * Usa las utilidades de main.js ($, $$, plain, escapeHtml, icon, openLayerEl, closeLayer) y el catálogo de obras.js.
 */
(() => {
  const TONES = ['rojo', 'crema', 'vino', 'cuero', 'rojo', 'carbon', 'vino', 'crema', 'cuero'];
  const HEIGHTS = [212, 196, 220, 204, 188, 216, 200];
  const WORKS = OBRAS.flatMap(s => s.works.map(w => ({ ...w, shelf: s.shelf })))
    .map((w, i) => ({ ...w, tone: TONES[i % TONES.length], height: HEIGHTS[i % HEIGHTS.length], art: i % PINTORES.length }));
  const artSrc = w => `${BASE}assets/img/portadas/${String(w.art + 1).padStart(2, '0')}.jpg`;
  const find = id => WORKS.find(w => w.id === id);

  const stage = $('#bookStage'), book = $('#book3d'), lid = $('#bookLid'), cover = $('#bookCover'), reader = $('#reader');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wide = window.matchMedia('(min-width: 760px)');

  /* --- Estante --- */
  const spineTitle = w => `<span class="spine-title">${escapeHtml(w.short || w.title)}</span>`;
  $('#bookcase').innerHTML = OBRAS.map((s, i) => `
    <section class="shelf" aria-labelledby="shelf-${i}">
      <h2 class="shelf-title" id="shelf-${i}">${escapeHtml(s.shelf)}</h2>
      <ul class="shelf-books">${s.works.map(({ id }) => {
        const w = find(id);
        return `<li><button class="spine tone-${w.tone}" type="button" data-work="${w.id}" aria-label="${escapeHtml(w.title)}">${spineTitle(w)}</button></li>`;
      }).join('')}</ul>
    </section>`).join('');
  $$('.shelf').forEach((el, i) => el.style.setProperty('--n', OBRAS[i].works.length));
  const spines = $$('.spine');
  spines.forEach(b => b.parentElement.style.setProperty('--h', `${find(b.dataset.work).height}px`));
  const spineOf = id => spines.find(b => b.dataset.work === id);

  /* --- Repisas con más libros de los que caben: flechas, aviso y un deslizamiento de muestra --- */
  const rows = $$('.shelf-books').map((row, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'shelf-scroll';
    row.before(wrap);
    wrap.append(row);
    const hint = document.createElement('p');
    hint.className = 'shelf-more';
    hint.textContent = `${OBRAS[i].works.length} libros. Desliza para ver más`;
    wrap.before(hint);
    const arrows = [-1, 1].map(dir => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `shelf-arrow shelf-arrow--${dir < 0 ? 'prev' : 'next'}`;
      b.setAttribute('aria-label', `${dir < 0 ? 'Libros anteriores' : 'Más libros'}: ${OBRAS[i].shelf}`);
      b.innerHTML = icon('arrow-right');
      b.addEventListener('click', () => row.scrollBy({ left: dir * row.clientWidth * 0.75, behavior: still.matches ? 'instant' : 'smooth' }));
      wrap.append(b);
      return b;
    });
    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      hint.hidden = max < 2;
      arrows[0].hidden = row.scrollLeft < 2;
      arrows[1].hidden = row.scrollLeft > max - 2;
    };
    row.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(row);
    return row;
  });

  // La primera vez que una repisa aparece, se mueve un poco y vuelve
  if ('IntersectionObserver' in window && !still.matches) {
    const peek = new IntersectionObserver(entries => entries.forEach(({ target: row, isIntersecting }) => {
      if (!isIntersecting) return;
      peek.unobserve(row);
      if (row.scrollWidth - row.clientWidth < 2 || row.scrollLeft || location.hash) return;
      let touched = false;
      row.addEventListener('pointerdown', () => { touched = true; }, { once: true });
      setTimeout(() => { if (!touched) row.scrollTo({ left: 90, behavior: 'smooth' }); }, 350);
      setTimeout(() => { if (!touched) row.scrollTo({ left: 0, behavior: 'smooth' }); }, 1100);
    }), { threshold: 0.8 });
    rows.forEach(row => peek.observe(row));
  }

  /* --- Búsqueda: los libros que no coinciden se apagan --- */
  const count = $('#libraryCount');
  const total = `${WORKS.length} libros en el estante`;
  count.textContent = total;
  $('#librarySearch').addEventListener('input', e => {
    const q = plain(e.target.value.trim());
    const hits = WORKS.filter(w => !q || plain(`${w.title} ${w.about} ${w.shelf}`).includes(q));
    const ids = new Set(hits.map(w => w.id));
    spines.forEach(b => b.classList.toggle('is-dim', !ids.has(b.dataset.work)));
    if (q) $$('.shelf-books').forEach(row => {
      const first = $('.spine:not(.is-dim)', row);
      if (first) row.scrollLeft = first.parentElement.offsetLeft - row.offsetLeft - 12;
    });
    count.textContent = !q ? total
      : hits.length === 0 ? 'Ninguna obra coincide. Prueba con otra palabra.'
      : hits.length === 1 ? `1 obra: ${hits[0].title}` : `${hits.length} obras coinciden`;
  });

  /* --- Animación --- */
  // perspective() va dentro de la pose para que el punto de fuga acompañe al libro
  const THICK = '46px';
  const pose = (x, y, z, angle, scale, bd = THICK) => ({ transform: `translate3d(${x}px, ${y}px, 0px) perspective(1800px) translateZ(${z}px) rotateY(${angle}deg) scale3d(${scale}, ${scale}, ${scale})`, '--bd': bd });
  const REST = pose(0, 0, 0, 14, 1);
  const OPEN_LID = 'translateZ(calc(var(--bd) / 2)) rotateY(-180deg)';
  const SHUT_LID = 'translateZ(calc(var(--bd) / 2)) rotateY(0deg)';
  const openPose = () => pose(wide.matches ? book.offsetWidth / 2 : 0, 0, 0, 0, 1);

  async function play(el, frames, duration, easing = 'ease-in-out') {
    const anim = el.animate(frames, { duration: still.matches ? 0 : duration, easing, fill: 'forwards' });
    await anim.finished.catch(() => {});
    el.style.transform = frames[frames.length - 1].transform;
    anim.cancel();
  }

  /** Poses del libro metido en el estante y recién sacado, calculadas desde el lomo pulsado. */
  function shelfPoses(spine) {
    const r = spine.getBoundingClientRect();
    const W = book.offsetWidth;
    const x = r.left + r.width / 2 - stage.clientWidth / 2;
    const y = r.top + r.height / 2 - stage.clientHeight / 2;
    const s = r.height / book.offsetHeight;
    const bd = `${r.width / s}px`;
    book.style.setProperty('--k', 14 / r.width);
    return { inside: pose(x, y, -W * s / 2, 90, s, bd), out: pose(x, y - 34, 130 - W * s / 2, 80, s, bd) };
  }

  let current = null, isOpen = false;

  async function takeOut(w) {
    const spine = spineOf(w.id);
    const row = spine.closest('.shelf-books');
    // Llegando desde un enlace, el lomo puede estar fuera de la vista
    const r = spine.getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight) window.scrollTo({ top: scrollY + r.top - innerHeight / 2 + r.height / 2, behavior: 'instant' });
    if (r.left < 0 || r.right > innerWidth) row.scrollLeft += r.left - innerWidth / 2;

    current = w;
    stage.className = `book-stage tone-${w.tone}`;
    stage.setAttribute('aria-label', w.title);
    $('#bookSide').innerHTML = spineTitle(w);
    $('.book-page').textContent = w.title;
    cover.innerHTML = `
      <img src="${artSrc(w)}" alt="" width="500" height="650">
      <span class="cover-title${w.title.length > 34 ? ' is-long' : ''}">${escapeHtml(w.title)}</span>
      <span class="cover-author">${escapeHtml(w.author || 'San Agustín')}</span>`;
    cover.setAttribute('aria-label', `Abrir el libro: ${w.title}`);
    lid.style.transform = SHUT_LID;
    book.style.visibility = '';
    spine.focus({ preventScroll: true });
    openLayerEl(stage, cover);
    const { inside, out } = shelfPoses(spine);
    spine.classList.add('is-out');
    stage.classList.add('is-lit');
    await play(book, [inside, { ...out, offset: 0.36 }, REST], 1150);
    stage.classList.add('is-ready');
  }

  async function openBook() {
    if (!current || isOpen) return;
    isOpen = true;
    stage.classList.remove('is-ready');
    renderReader(current);
    await Promise.all([
      play(book, [REST, openPose()], 850),
      play(lid, [{ transform: SHUT_LID }, { transform: OPEN_LID }], 950)
    ]);
    reader.hidden = false;
    reader.scrollTop = 0;
    await reader.animate([{ opacity: 0 }, { opacity: 1 }], { duration: still.matches ? 0 : 260 }).finished;
    book.style.visibility = 'hidden';
    reader.focus({ preventScroll: true });
  }

  async function putBack() {
    if (!current) return;
    const spine = spineOf(current.id);
    stage.classList.remove('is-ready');
    if (isOpen) {
      book.style.visibility = '';
      reader.hidden = true;
      await Promise.all([
        play(book, [openPose(), REST], 420),
        play(lid, [{ transform: OPEN_LID }, { transform: SHUT_LID }], 420)
      ]);
    }
    stage.classList.remove('is-lit');
    const { inside, out } = shelfPoses(spine);
    await play(book, [REST, { ...out, offset: 0.6 }, inside], 650);
    spine.classList.remove('is-out');
    current = null;
    isOpen = false;
    closeLayer();
  }

  /* --- Lector --- */
  const link = (label, href) => `<a class="text-link" href="${href}" target="_blank" rel="noopener">${escapeHtml(label)}${icon('arrow-up-right')}</a>`;

  function renderReader(w) {
    const facts = [['Fecha', w.date], ['Extensión', w.parts]].filter(f => f[1]);
    reader.innerHTML = `
      <div class="reader-left">
        <img src="${artSrc(w)}" alt="" width="500" height="650">
        <p class="reader-credit">Pintura: ${escapeHtml(PINTORES[w.art])}</p>
        <p class="reader-shelf">${escapeHtml(w.shelf)}</p>
        <h2>${escapeHtml(w.title)}</h2>
        <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}</dl>
      </div>
      <div class="reader-right" tabindex="0" role="region" aria-label="Contenido del libro">
        <p class="reader-about dropcap">${escapeHtml(w.about)}</p>
        ${w.reader ? '<div class="reader-book" id="readerBook"></div>' : ''}
        <div class="reader-more">
          <h3>${w.reader ? 'Otra edición' : 'Leer la obra completa'}</h3>
          ${(w.texts || []).map(([label, href]) => link(label, href)).join('')}
          ${DIRECT_LINKS
            ? `${link('Abrir este libro en augustinus.it', w.url || `${AUGUSTINUS}spagnolo/${w.ruta}/index2.htm`)}
               ${w.urlNote ? `<p>${escapeHtml(w.urlNote)}</p>` : ''}`
            : `${link('Ir a www.augustinus.it', AUGUSTINUS)}
               <p>La página de inicio está en italiano. Entra en la versión española de las obras completas y elige «${escapeHtml(w.title)}».</p>`}
        </div>
      </div>`;
    if (w.reader) initBookText($('#readerBook'), w.reader);
  }

  /* Texto de dominio público, pedido a Wikisource libro por libro */
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII'];
  const PARTS = ['Proemio', ...ROMAN];
  const cache = new Map();

  async function fetchPart(page) {
    if (cache.has(page)) return cache.get(page);
    const query = new URLSearchParams({ action: 'parse', prop: 'text', redirects: 1, format: 'json', formatversion: 2, origin: '*', page });
    const res = await fetch(`https://es.wikisource.org/w/api.php?${query}`, { signal: AbortSignal.timeout(20000) });
    const json = await res.json();
    if (!json.parse) throw new Error('Sin texto');
    const text = toPlainBlocks(json.parse.text);
    if (!text.length) throw new Error('Sin texto');
    cache.set(page, text);
    return text;
  }

  /** Del HTML recibido solo se toma el texto: nada de su código llega a esta página. */
  function toPlainBlocks(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    $$('style, link, script, .noprint, .ws-noexport, small', doc).forEach(n => n.remove());
    $$('br', doc).forEach(n => n.replaceWith('\n'));
    const blocks = [];
    $$('h2, h3, p', doc).forEach(n => {
      if (n.tagName !== 'P') { blocks.push(['h3', n.textContent.trim()]); return; }
      n.textContent.split('\n').map(t => t.trim()).filter(Boolean).forEach(t => blocks.push([/^CAP[IÍ]TULO\b/.test(t) ? 'h4' : 'p', t]));
    });
    return blocks.filter(b => b[1]);
  }

  function initBookText(box, title) {
    const label = p => (p === 'Proemio' ? 'Proemio' : `Libro ${p}`);
    box.innerHTML = `
      <div class="field"><label for="partSelect">Leer el texto completo</label>
        <select id="partSelect">${PARTS.map(p => `<option value="${p}">${label(p)}</option>`).join('')}</select></div>
      <div class="reader-text" id="partText" aria-live="polite"></div>
      <div class="reader-nav"><button class="btn btn--ghost" type="button" data-step="-1">Anterior</button><button class="btn btn--ghost" type="button" data-step="1">Siguiente</button></div>
      <p class="source-note">Traducción de José Cayetano Díaz de Beyral, en dominio público. Texto de ${link('Wikisource', `https://es.wikisource.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`)}</p>`;
    const select = $('#partSelect', box), out = $('#partText', box), steps = $$('[data-step]', box);

    const show = async scroll => {
      const part = select.value, i = PARTS.indexOf(part);
      steps[0].disabled = i === 0;
      steps[1].disabled = i === PARTS.length - 1;
      out.innerHTML = '<p class="muted">Abriendo el texto…</p>';
      if (scroll) box.scrollIntoView({ block: 'start' });
      try {
        const blocks = await fetchPart(`${title}/${part}`);
        if (select.value !== part) return;
        out.replaceChildren(...blocks.map(([tag, text]) => Object.assign(document.createElement(tag), { textContent: text })));
      } catch {
        if (select.value !== part) return;
        out.innerHTML = '<p>No se pudo cargar el texto. Revisa tu conexión y vuelve a intentarlo.</p><button class="btn btn--ghost" type="button" data-retry>Reintentar</button>';
        $('[data-retry]', out).addEventListener('click', () => show(false));
      }
    };
    select.addEventListener('change', () => show(false));
    steps.forEach(b => b.addEventListener('click', () => { select.selectedIndex += Number(b.dataset.step); show(true); }));
    show(false);
  }

  /* --- Dirección y botón Atrás: cada libro tiene su enlace (#id) y Atrás lo guarda --- */
  let queue = Promise.resolve();
  const enqueue = step => { queue = queue.then(step).catch(console.error); };

  function sync() {
    const w = find(location.hash.slice(1));
    enqueue(async () => {
      if (current && current !== w) await putBack();
      if (w && !current) await takeOut(w);
    });
  }
  function select(id) {
    if (location.hash.slice(1) === id) return;
    history.pushState({ libro: true }, '', `#${id}`);
    sync();
  }
  function leave() {
    if (history.state?.libro) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); sync(); }
  }

  $('#bookcase').addEventListener('click', e => { const b = e.target.closest('.spine'); if (b) select(b.dataset.work); });
  $('.library-start').addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a) { e.preventDefault(); select(a.hash.slice(1)); }
  });
  window.addEventListener('popstate', sync);
  cover.addEventListener('click', () => enqueue(openBook));
  $('#bookClose').addEventListener('click', leave);
  stage.addEventListener('click', e => { if (e.target.id === 'bookScene') leave(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !stage.hidden) { e.stopImmediatePropagation(); leave(); }
  }, true);

  if (location.hash) window.addEventListener('load', sync);
})();
