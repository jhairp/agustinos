// Verificador estático del sitio. Uso: node tools/check.mjs  (exit 1 si hay errores)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ls = (dir, ext) => readdirSync(join(root, dir)).filter(f => f.endsWith(ext)).map(f => join(root, dir, f));
const html = [join(root, 'index.html'), ...ls('pages', '.html')];
const js = ls('js', '.js');
const css = ls('css', '.css');
const errors = [];
const rel = f => relative(root, f).replaceAll('\\', '/');
const read = f => readFileSync(f, 'utf8');
const ids = new Map(html.map(f => [f, new Set([...read(f).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))]));
// ids generados por JS (secciones de Presencia): se declaran con data-ids="a b c" en el HTML destino
for (const f of html) for (const m of read(f).matchAll(/data-ids="([^"]+)"/g)) m[1].split(/\s+/).forEach(i => ids.get(f).add(i));

function checkHref(from, base, href) {
  if (/^(https?:|mailto:|tel:|javascript:)/.test(href) || href.includes('${') && !href.startsWith('${basePath}')) return;
  href = href.replace('${basePath}', '');
  if (href.startsWith('${')) return; // ruta construida en tiempo de ejecución; se valida como literal abajo
  let [path, hash] = href.split('#');
  if (hash?.includes('${')) hash = '';
  const target = path ? resolve(base, path) : from;
  if (path && !existsSync(target)) return errors.push(`${rel(from)}: enlace a archivo inexistente ${href}`);
  if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) errors.push(`${rel(from)}: ancla inexistente ${href}`);
}

for (const f of [...html, ...js]) {
  const src = read(f);
  const base = f.endsWith('.js') ? root : dirname(f);
  for (const m of src.matchAll(/href="([^"]*)"/g)) if (m[1] && m[1] !== '#') checkHref(f, base, m[1]);
  // rutas literales entre comillas en JS ('pages/x.html#y', 'index.html')
  if (f.endsWith('.js')) for (const m of src.matchAll(/'((?:pages\/)?[\w-]+\.html(?:#[\w-]+)?)'/g)) checkHref(f, root, m[1]);
  if (/style="/.test(src)) errors.push(`${rel(f)}: contiene style="…" (${src.match(/style="/g).length})`);
  if (/onclick=/i.test(src)) errors.push(`${rel(f)}: contiene onclick`);
  for (const ch of ['📅', '⏱', '✔', '✕', '✓', '→']) if (src.includes(ch)) errors.push(`${rel(f)}: contiene símbolo ${ch}`);
}
for (const f of [...html, ...js, ...css]) {
  const src = read(f);
  for (const bad of ['gradient(', 'backdrop-filter', 'Cormorant', 'Jakarta', '#18243c', '#c59b27'])
    if (src.toLowerCase().includes(bad.toLowerCase())) errors.push(`${rel(f)}: contiene ${bad}`);
}
for (const f of html) {
  const src = read(f);
  const h1 = (src.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${rel(f)}: ${h1} h1`);
  for (const m of src.matchAll(/<img\b[^>]*>/g))
    for (const a of ['alt=', 'width=', 'height=']) if (!m[0].includes(a)) errors.push(`${rel(f)}: <img> sin ${a.slice(0, -1)}`);
}

if (errors.length) { console.error(errors.join('\n') + `\n\n${errors.length} errores`); process.exit(1); }
console.log('check: 0 errores');
