// Capturas de página completa con Edge vía DevTools Protocol (emula el ancho real, incluso 375 px).
// Uso: node tools/shot.mjs <ruta.html[#hash]> <ancho>[,<ancho>…] [--click=selector]
// Salida: .superpowers/shots/<nombre>-<ancho>.png y una línea con scrollWidth (detecta desborde horizontal).
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { resolve, dirname, basename, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [target, widthsArg = '1440', ...rest] = process.argv.slice(2);
const opt = k => rest.find(a => a.startsWith(`--${k}=`))?.split('=').slice(1).join('=');
const click = opt('click'), y0 = Number(opt('y') || 0), hMax = Number(opt('h') || 16000);
const [file, hash] = target.split('#');
const url = pathToFileURL(join(root, file)).href + (hash ? `#${hash}` : '');
const outDir = join(root, '.superpowers', 'shots');
mkdirSync(outDir, { recursive: true });

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const port = 9300 + Math.floor(Math.random() * 500);
const browser = spawn(EDGE, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'edge-shot-'))}`, 'about:blank'], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 50 && !ws; i++) {
  try {
    const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const page = tabs.find(t => t.type === 'page');
    if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
  } catch { await sleep(200); }
}
await new Promise(r => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;

for (const w of widthsArg.split(',').map(Number)) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 700 });
  await send('Page.navigate', { url });
  await sleep(2500);
  await evaluate(`document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-visible'))`);
  await sleep(800);
  if (click) { await evaluate(`document.querySelector(${JSON.stringify(click)})?.click()`); await sleep(500); }
  const info = await evaluate(`JSON.stringify({ sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight,
    over: [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed').slice(0, 5).map(e => e.tagName + '.' + e.className).join(' | ') })`);
  const { sw, h, over } = JSON.parse(info);
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !click, clip: { x: 0, y: y0, width: w, height: click ? 900 : Math.min(h - y0, hMax), scale: 1 } });
  const name = `${basename(file, '.html')}${hash ? '-' + hash : ''}${click ? '-click' : ''}${y0 ? '-y' + y0 : ''}-${w}.png`;
  writeFileSync(join(outDir, name), Buffer.from(shot.result.data, 'base64'));
  console.log(`${name}  ancho=${w} scrollWidth=${sw} alto=${h}${sw > w ? '  DESBORDE: ' + over : ''}`);
}
ws.close();
browser.kill();
process.exit(0);
