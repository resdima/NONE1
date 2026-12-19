#!/usr/bin/env node
// Measured site audit: numbers, not impressions.
//
// Usage:
//   (first run installs the pinned packages from package.json into ~/.kundalik-yordamchi/audit-deps, or $KY_AUDIT_DEPS)
//   node audit.mjs <page.html | site-folder | http(s)://url> [options]
//
// Options:
//   --page work/a.html    with a folder: audit this page of the site instead of index.html
//   --widths 390,1440     screenshot widths (default 390,1440)
//   --out <dir>           output folder (default ./audit-out next to the page)
//   --route hosted|offline  hosted = launch files are required (default: hosted for a folder or URL, offline for a single file)
//   --budget-mb 3         first-load weight budget in MB
//   --positions 8         screenshots per width (even scroll positions)
//   --no-lighthouse       skip Lighthouse (faster layout-only run)
//   --chrome <path>       browser to use (default: installed Chrome, then Edge, then Playwright's Chromium)
//
// It serves the folder over http (WebGL textures and modules need http), then measures:
//   Lighthouse mobile: Performance, Accessibility, Best Practices, SEO (target >= 90 each), LCP, CLS, TBT, page weight,
//     image format / responsive / offscreen / unsized audits;
//   INP measured in the real page from scripted taps and key presses under 4x CPU slowdown;
//   axe-core WCAG 2.0-2.2 A/AA rules; keyboard walk (focus visible and not covered, WCAG 2.4.7 / 2.4.11);
//   target size >= 24 px (WCAG 2.5.8); video posters; glTF compression (Draco, Meshopt, KTX2);
//   launch checklist items (title, description, canonical, og, icons, manifest, robots, sitemap, 404, JSON-LD, placeholders, links);
//   ../references/checks.js (layout) at every position and ../references/slop.js ("AI look") once per width.
// Writes report.json, report.md, <width>_<nn>.png and sheet-<width>.png. Exit code 1 while any fail remains.

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium, AxeBuilder, loadLighthouse, findBrowser } from './deps.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REF = path.join(HERE, '..', 'references');
const CHECKS = '(' + fs.readFileSync(path.join(REF, 'checks.js'), 'utf8') + '\n)()';
const SLOP = '(' + fs.readFileSync(path.join(REF, 'slop.js'), 'utf8') + '\n)()';

// ---------- arguments ----------
const argv = process.argv.slice(2);
if (!argv.length || argv[0].startsWith('--')) { console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 25).join('\n')); process.exit(2); }
const opt = (name, def) => { const i = argv.indexOf('--' + name); return i < 0 ? def : (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true); };
const target = argv[0];
const isUrl = /^https?:\/\//.test(target);
const widths = String(opt('widths', '390,1440')).split(',').map(Number);
const budgetMB = Number(opt('budget-mb', 3));
const positions = Number(opt('positions', 8));
const useLH = !argv.includes('--no-lighthouse');

let rootDir = null, pagePath = '/';
if (!isUrl) {
  const abs = path.resolve(target);
  if (!fs.existsSync(abs)) { console.error('Not found: ' + abs); process.exit(2); }
  if (fs.statSync(abs).isDirectory()) { rootDir = abs; pagePath = '/' + String(opt('page', '')).replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/'); }
  else { rootDir = path.dirname(abs); pagePath = '/' + encodeURIComponent(path.basename(abs)); }
}
const route = opt('route', isUrl || fs.statSync(path.resolve(target)).isDirectory() ? 'hosted' : 'offline');
const outDir = path.resolve(String(opt('out', isUrl ? 'audit-out' : path.join(rootDir, 'audit-out'))));
fs.mkdirSync(outDir, { recursive: true });

const TH = { score: 90, lcp: 2500, cls: 0.1, tbt: 200, inp: 200 };
const results = []; // {area, id, status: pass|warn|fail|info, value, target, detail}
const add = (area, id, status, value, targetTxt = '', detail = '') => results.push({ area, id, status, value, target: targetTxt, detail });

// ---------- static server ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.webm': 'video/webm', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream', '.ktx2': 'image/ktx2', '.wasm': 'application/wasm', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.txt': 'text/plain', '.xml': 'application/xml', '.pdf': 'application/pdf' };
let base = target;
let server;
if (!isUrl) {
  server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = path.join(rootDir, p);
    if (!f.startsWith(rootDir)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) {
      const nf = path.join(rootDir, '404.html');
      res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : 'Not found');
    }
    res.writeHead(200, { 'content-type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-cache' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}${pagePath}`;
}
const origin = new URL(base).origin;

// ---------- browser ----------
const executablePath = findBrowser(opt('chrome', null));
const port = 9300 + Math.floor(Math.random() * 500);
const browser = await chromium.launch({
  executablePath, headless: true,
  args: [`--remote-debugging-port=${port}`, '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
console.log(`Browser: ${executablePath || 'Playwright Chromium'}\nPage: ${base}\nRoute: ${route}\n`);

// ---------- 1. Lighthouse (mobile, simulated 4G + 4x CPU, the PageSpeed default) ----------
if (useLH) {
  const lighthouse = await loadLighthouse();
  // One lab run is noisy (TBT moved 0 → 475 ms between identical runs in our tests). When performance is near
  // the line, run again (up to 3) and keep the median run by performance score, as Lighthouse's own docs advise.
  const once = async () => (await lighthouse(base, { port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] })).lhr;
  const runs = [await once()];
  const near = r => !r.runtimeError && ((r.categories.performance?.score ?? 1) * 100 < 95 || (r.audits['total-blocking-time']?.numericValue ?? 0) > 150 || (r.audits['largest-contentful-paint']?.numericValue ?? 0) > 2300);
  while (runs.length < 3 && near(runs[runs.length - 1])) runs.push(await once());
  runs.sort((x, y) => (x.categories.performance?.score ?? 0) - (y.categories.performance?.score ?? 0));
  const lhr = runs[Math.floor((runs.length - 1) / 2) + (runs.length === 2 ? 1 : 0)];
  if (runs.length > 1) add('lighthouse', 'runs', 'info', runs.map(r => Math.round((r.categories.performance?.score ?? 0) * 100)).join(' / '), '', `${runs.length} runs (score near the line); the median run is reported`);
  fs.writeFileSync(path.join(outDir, 'lighthouse.json'), JSON.stringify(lhr));
  if (lhr.runtimeError) add('lighthouse', 'runtime-error', 'fail', lhr.runtimeError.code, '', lhr.runtimeError.message);
  for (const [k, c] of Object.entries(lhr.categories)) {
    const s = c.score == null ? null : Math.round(c.score * 100);
    add('lighthouse', k, s == null ? 'fail' : s >= TH.score ? 'pass' : 'fail', s, `>= ${TH.score}`);
  }
  const A = lhr.audits, nv = id => A[id]?.numericValue;
  const lcp = nv('largest-contentful-paint'), cls = nv('cumulative-layout-shift'), tbt = nv('total-blocking-time'), fcp = nv('first-contentful-paint');
  if (lcp != null) add('web-vitals', 'LCP (lab)', lcp < TH.lcp ? 'pass' : 'fail', `${(lcp / 1000).toFixed(2)} s`, '< 2.5 s');
  if (cls != null) add('web-vitals', 'CLS (lab)', cls < TH.cls ? 'pass' : 'fail', cls.toFixed(3), '< 0.1');
  if (tbt != null) add('web-vitals', 'TBT (lab stand-in for INP)', tbt < TH.tbt ? 'pass' : 'fail', `${Math.round(tbt)} ms`, '< 200 ms');
  if (fcp != null) add('web-vitals', 'FCP (lab)', fcp < 1800 ? 'pass' : 'warn', `${(fcp / 1000).toFixed(2)} s`, '< 1.8 s');
  const bytes = nv('total-byte-weight');
  if (bytes != null) add('weight', 'first load', bytes <= budgetMB * 1048576 ? 'pass' : 'fail', `${(bytes / 1048576).toFixed(2)} MB`, `<= ${budgetMB} MB`);
  for (const id of ['modern-image-formats', 'uses-responsive-images', 'offscreen-images', 'unsized-images', 'uses-optimized-images', 'efficient-animated-content', 'render-blocking-resources', 'unused-javascript', 'font-display', 'lcp-lazy-loaded', 'prioritize-lcp-image']) {
    const a = A[id]; if (!a || a.scoreDisplayMode === 'notApplicable' || a.score == null) continue;
    if (a.score < 0.9) add('lighthouse-audit', id, 'warn', a.displayValue || Math.round(a.score * 100), 'pass', a.title);
  }
  // failed accessibility / SEO / best-practice audits, named
  for (const cat of ['accessibility', 'seo', 'best-practices']) {
    for (const ref of lhr.categories[cat]?.auditRefs || []) {
      const a = A[ref.id]; if (!a || a.score === null || a.score >= 1 || ref.weight === 0 || a.scoreDisplayMode === 'informative') continue;
      add(`lighthouse-${cat}`, ref.id, 'warn', '', 'pass', a.title);
    }
  }
}

// ---------- 2. In-page checks per width ----------
const ctxMobile = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const sizeFor = w => (w <= 430 ? { ...ctxMobile, viewport: { width: w, height: 844 } } : { viewport: { width: w, height: w >= 1400 ? 900 : 800 } });
const layout = new Map();
const pageErrors = new Set();
const responses = [];

for (const w of widths) {
  const ctx = await browser.newContext(sizeFor(w));
  const page = await ctx.newPage();
  page.on('pageerror', e => pageErrors.add(String(e).slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error') pageErrors.add(m.text().slice(0, 200)); });
  if (w === widths[0]) page.on('response', r => responses.push(r));
  await page.goto(base, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.addStyleTag({ content: 'html,body{scroll-behavior:auto!important}' });

  for (const it of await page.evaluate(SLOP)) {
    const k = `${w}|slop:${it.type}|${it.text}`;
    if (!layout.has(k)) layout.set(k, { width: w, type: 'slop:' + it.type, text: it.text, detail: it.detail, shots: ['page'] });
  }
  const files = [];
  const H = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let i = 0; i < positions; i++) {
    await page.evaluate(y => scrollTo(0, y), Math.round(H * (positions === 1 ? 0 : i / (positions - 1))));
    await page.waitForTimeout(900);
    const fn = path.join(outDir, `${w}_${String(i).padStart(2, '0')}.png`);
    await page.screenshot({ path: fn });
    files.push(fn);
    for (const it of await page.evaluate(CHECKS)) {
      const k = `${w}|${it.type}|${it.text}|${it.type === 'overlap' ? it.detail : it.detail.split(' (')[0]}`;
      const e = layout.get(k) || { width: w, ...it, shots: [] };
      e.shots.push(`${w}_${String(i).padStart(2, '0')}`);
      layout.set(k, e);
    }
  }
  // contact sheet: a grid of the shots, rendered by the browser itself (no image library needed)
  const cols = w <= 430 ? 4 : 2, tw = w <= 430 ? 300 : 700;
  const imgs = files.map(f => `<img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}" style="width:${tw}px;display:block">`).join('');
  const sp = await ctx.newPage();
  await sp.setViewportSize({ width: cols * tw + (cols + 1) * 8, height: 400 });
  await sp.setContent(`<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:8px;padding:8px">${imgs}</body>`);
  await sp.screenshot({ path: path.join(outDir, `sheet-${w}.png`), fullPage: true });
  await sp.close();

  // keyboard walk, target size, launch checks: once, on the phone width and the widest width
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(400);
  const kb = { stops: 0, noFocusStyle: [], obscured: [], trapped: false };
  let last = null, repeat = 0;
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(60);
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      // no manual scrolling: the browser scrolls the focused element into view itself (with scroll-padding), as for a real visitor
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      const visibleStyle = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || (s.boxShadow && s.boxShadow !== 'none');
      const pts = [[0.5, 0.5], [0.3, 0.3], [0.7, 0.7]].map(([fx, fy]) => [r.left + r.width * fx, r.top + r.height * fy]); // inside the shape, not the rounded corners
      const covered = pts.filter(([x, y]) => { const t = document.elementFromPoint(x, y); return t && t !== el && !el.contains(t) && !t.contains(el); }).length;
      const label = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('title') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 50);
      const sel = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '');
      return { label, sel, visibleStyle, covered, w: r.width, h: r.height };
    });
    if (!info) continue;
    const key = info.sel + '|' + info.label;
    if (key === last) { if (++repeat > 3) { kb.trapped = true; break; } } else repeat = 0;
    if (seen(kb, key)) break;
    last = key; kb.stops++;
    if (!info.visibleStyle) kb.noFocusStyle.push(info.label || info.sel);
    if (info.covered >= 2) kb.obscured.push(info.label || info.sel);
  }
  add('keyboard', `Tab stops (${w}px)`, kb.stops ? 'pass' : 'fail', kb.stops, '> 0', kb.stops ? '' : 'no element takes keyboard focus');
  if (kb.trapped) add('keyboard', `focus trap (${w}px)`, 'fail', 'yes', 'none', 'Tab stays on one element');
  if (kb.noFocusStyle.length) add('keyboard', `no visible focus style (${w}px)`, 'warn', kb.noFocusStyle.length, '0', `outline/box-shadow missing on focus (may still use another style; look): ${kb.noFocusStyle.slice(0, 6).join(' · ')}`);
  if (kb.obscured.length) add('keyboard', `focus covered (${w}px)`, 'fail', kb.obscured.length, '0', `WCAG 2.4.11: ${kb.obscured.slice(0, 6).join(' · ')}`);

  const small = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('a[href],button,[role=button],input:not([type=hidden]),select,textarea,summary').forEach(el => {
      const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
      if (r.width < 1 || s.visibility === 'hidden' || s.display === 'none') return;
      if (el.tagName === 'A' && el.closest('p,li,td,figcaption,small') && s.display === 'inline') return; // inline text links: WCAG exception
      if (r.width < 24 || r.height < 24) out.push(`${(el.innerText || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 30)} ${Math.round(r.width)}x${Math.round(r.height)}`);
    });
    return out;
  });
  add('accessibility', `targets < 24 px (${w}px)`, small.length ? 'fail' : 'pass', small.length, '0', small.slice(0, 8).join(' · '));

  if (w === widths[0]) {
    // INP: scripted interactions under 4x CPU slowdown; the longest event duration is the page's worst interaction
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.evaluate(() => {
      window.__inp = 0; window.__inpWho = '';
      new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.interactionId && e.duration > window.__inp) { window.__inp = e.duration; window.__inpWho = e.name + ' ' + (e.target?.innerText || e.target?.tagName || '').trim().slice(0, 30); } })
        .observe({ type: 'event', durationThreshold: 16, buffered: true });
    });
    const handles = await page.$$('button:not([disabled]), [role=button], summary, input[type=checkbox], input[type=radio], select');
    let tapped = 0;
    for (const h of handles.slice(0, 12)) {
      try { if (await h.isVisible()) { await h.scrollIntoViewIfNeeded({ timeout: 1000 }); await h.click({ timeout: 1500, noWaitAfter: true }); tapped++; await page.waitForTimeout(250); } } catch {}
      if (new URL(page.url()).pathname !== new URL(base).pathname) { await page.goBack().catch(() => {}); }
    }
    // one keyboard interaction too, but never Enter on a link: that would leave the page and lose the measurement
    await page.keyboard.press('Tab');
    if (await page.evaluate(() => { const e = document.activeElement; return !!e && e !== document.body && !e.closest('a[href]'); }).catch(() => false)) await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(600);
    let inp = await page.evaluate(() => [window.__inp, window.__inpWho]).catch(() => [NaN, '']);
    if (!Number.isFinite(inp[0])) inp = [NaN, 'not measured: the page navigated or reloaded during the taps'];
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    // Headless browsers without a GPU paint and run WebGL in software (SwiftShader), which inflates input delay.
    const gpu = await page.evaluate(() => { try { const g = document.createElement('canvas').getContext('webgl'); const e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER); } catch { return 'unknown'; } });
    const soft = /swiftshader|software|llvmpipe/i.test(gpu);
    const inpStatus = tapped === 0 || !Number.isFinite(inp[0]) ? 'info' : inp[0] < TH.inp ? 'pass' : soft && inp[0] < 500 ? 'warn' : 'fail';
    add('web-vitals', 'INP (measured, 4x CPU)', inpStatus, tapped ? `${Math.round(inp[0])} ms` : 'no controls', '< 200 ms', tapped ? `${tapped} controls tapped; slowest: ${inp[1]}${soft ? ' · software rendering (' + gpu.slice(0, 40) + '): 200-500 ms is a warning, confirm on a real phone' : ''}` : '');
    // taps may have switched language or theme: forget them before the next checks
    await ctx.clearCookies();
    await page.evaluate(() => { try { localStorage.clear(); sessionStorage.clear(); } catch {} });
    await page.goto(base, { waitUntil: 'load' });
    await page.waitForTimeout(800);

    // axe-core, WCAG 2.0-2.2 A and AA
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    fs.writeFileSync(path.join(outDir, 'axe.json'), JSON.stringify(axe.violations, null, 1));
    const bad = axe.violations.filter(v => v.impact === 'serious' || v.impact === 'critical');
    add('axe', 'serious + critical', bad.length ? 'fail' : 'pass', bad.reduce((n, v) => n + v.nodes.length, 0), '0',
      bad.map(v => `${v.id} (${v.nodes.length}): ${v.help}`).join(' · '));
    const minor = axe.violations.filter(v => !bad.includes(v));
    if (minor.length) add('axe', 'moderate + minor', 'warn', minor.reduce((n, v) => n + v.nodes.length, 0), '0', minor.map(v => `${v.id} (${v.nodes.length})`).join(' · '));

    // launch checklist (auto items)
    const L = await page.evaluate(() => {
      const q = s => document.querySelector(s), meta = n => q(`meta[name="${n}"]`)?.content || q(`meta[property="${n}"]`)?.content || '';
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { const j = JSON.parse(s.textContent); return [].concat(j['@graph'] || j).map(x => x['@type']).join(','); } catch { return 'INVALID'; } });
      const ids = new Set([...document.querySelectorAll('[id]')].map(e => e.id));
      const hashes = [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(h => h && !ids.has(decodeURIComponent(h)));
      const links = [...document.querySelectorAll('a[href]')].map(a => a.href).filter(h => h.startsWith(location.origin) && !h.includes('#'));
      const text = document.body.innerText + ' ' + document.head.innerHTML;
      const ph = (text.match(/REPLACE_[A-Z0-9_-]*|lorem ipsum|\bTODO\b|\bTBD\b|example\.com/gi) || []);
      const videos = [...document.querySelectorAll('video')].map(v => ({ poster: !!v.poster, muted: v.muted, inline: v.playsInline, src: (v.currentSrc || v.querySelector('source')?.src || '').split('/').pop() }));
      const imgs = [...document.querySelectorAll('img')].filter(i => i.getAttribute('src')).map(i => ({ src: (i.currentSrc || i.src).split('?')[0].split('/').pop().slice(0, 40), fmt: ((i.currentSrc || i.src).match(/\.(\w+)(\?|$)/) || [])[1] || (i.src.startsWith('data:') ? i.src.slice(5, 15) : ''), srcset: !!i.srcset || !!i.closest('picture'), sized: i.hasAttribute('width') && i.hasAttribute('height'), lazy: i.loading === 'lazy', alt: i.hasAttribute('alt'), big: i.naturalWidth > 1.6 * i.getBoundingClientRect().width * devicePixelRatio && i.naturalWidth > 600 }));
      return {
        // Uzbek oʻ/gʻ must use ʻ (U+02BB); an apostrophe or backtick is a typing slip that fonts render as a quote mark
        // text in another language than <html lang> (for example Uzbek starter strings left in an English page)
        uzWords: (document.body.innerText.match(/\b(va|uchun|bilan|emas|yoki|qiling|sahifa|bosh|yozing|soʻrov\w*|koʻr\w*|boʻl\w*)\b/gi) || []).length,
        words: (document.body.innerText.match(/\S+/g) || []).length,
        uzApos: /^uz/i.test(document.documentElement.lang) ? [...new Set(document.body.innerText.match(/[A-Za-z]*[oOgG]['’`](?=[a-z])[a-z]*/g) || [])].slice(0, 8) : [],
        lang: document.documentElement.lang, title: document.title, desc: meta('description'), canonical: q('link[rel=canonical]')?.href || '',
        og: { title: meta('og:title'), desc: meta('og:description'), image: meta('og:image'), url: meta('og:url'), type: meta('og:type'), alt: meta('og:image:alt') }, twitter: meta('twitter:card'),
        icons: { ico: !!q('link[rel~=icon][href$=".ico"]'), svg: !!q('link[rel~=icon][type="image/svg+xml"]'), any: !!q('link[rel~=icon]'), apple: !!q('link[rel=apple-touch-icon]'), manifest: q('link[rel=manifest]')?.href || '' },
        theme: !!q('meta[name=theme-color]'), h1: document.querySelectorAll('h1').length, visibleH1: [...document.querySelectorAll('h1')].filter(h => h.getClientRects().length).length,
        ld, hashes, links: [...new Set(links)].slice(0, 80), ph: [...new Set(ph)].slice(0, 8), videos, imgs, skip: !!q('a[href^="#"]:first-of-type') && /skip|o.?tish|main/i.test(q('a[href^="#"]')?.textContent + q('a[href^="#"]')?.getAttribute('href')),
        noindex: /noindex/i.test(meta('robots')), forms: [...document.querySelectorAll('form')].filter(f => f.getAttribute('action') || f.hasAttribute('data-netlify') || /post/i.test(f.getAttribute('method') || '') || f.querySelector('[type=submit],button:not([type=button])')).map(f => ({ action: f.getAttribute('action') || '', netlify: f.hasAttribute('data-netlify'), unlabeled: [...f.querySelectorAll('input:not([type=hidden]):not([type=submit]),textarea,select')].filter(i => !i.labels?.length && !i.getAttribute('aria-label')).length, honeypot: !!f.querySelector('[name=_gotcha],[netlify-honeypot],[data-netlify-honeypot]') || f.hasAttribute('netlify-honeypot') })),
      };
    });
    const hosted = route === 'hosted';
    const need = (id, ok, value, tgt, detail, onlyHosted = false) => add('launch', id, ok ? 'pass' : (onlyHosted && !hosted ? 'info' : 'fail'), value, tgt, detail);
    need('html lang', !!L.lang, L.lang || 'missing', 'uz / ru / en ...');
    const len = (x, lo, hi) => !x ? 'fail' : x >= lo && x <= hi ? 'pass' : 'warn';
    add('launch', 'title 30-60 chars', len(L.title.length, 30, 60), L.title ? `${L.title.length}: ${L.title.slice(0, 60)}` : 'missing', '30-60');
    add('launch', 'meta description 70-160', len(L.desc.length, 70, 160), L.desc ? `${L.desc.length} chars` : 'missing', '70-160');
    add('launch', 'one visible h1', L.visibleH1 === 1 ? 'pass' : 'fail', `${L.visibleH1} visible / ${L.h1} total`, '1');
    need('canonical', !!L.canonical, L.canonical || 'missing', 'absolute URL', '', true);
    const ogMissing = ['title', 'desc', 'image', 'url', 'type'].filter(k => !L.og[k]);
    need('Open Graph', !ogMissing.length && /^https:\/\//.test(L.og.image), ogMissing.length ? 'missing: ' + ogMissing.join(', ') : L.og.image, 'all + absolute https og:image', '', true);
    need('twitter:card', L.twitter === 'summary_large_image', L.twitter || 'missing', 'summary_large_image', '', true);
    need('favicon', hosted ? L.icons.ico && L.icons.svg : L.icons.any, Object.entries(L.icons).filter(([, v]) => v).map(([k]) => k).join(', ') || 'none', hosted ? 'ico + svg + apple + manifest' : 'any icon (data URI is fine)');
    need('apple-touch-icon + manifest', L.icons.apple && !!L.icons.manifest, `${L.icons.apple ? 'apple ' : ''}${L.icons.manifest ? 'manifest' : ''}` || 'missing', 'both', '', true);
    need('theme-color', L.theme, L.theme ? 'yes' : 'missing', 'meta theme-color', '', true);
    need('JSON-LD', L.ld.length && !L.ld.includes('INVALID'), L.ld.join(' | ') || 'none', 'schema type for the site', '', true);
    need('no placeholders', !L.ph.length, L.ph.join(', ') || 'none', 'none');
    const uzShare = L.words ? L.uzWords / L.words : 0;
    need('text matches <html lang>', /^uz/i.test(L.lang) || uzShare < 0.02, /^uz/i.test(L.lang) ? 'uz' : `${L.lang || 'no lang'}: ${(uzShare * 100).toFixed(1)}% Uzbek words`, 'no strings left in another language', '', true);
    need('Uzbek oʻ/gʻ marks (U+02BB)', !L.uzApos.length, L.uzApos.join(', ') || 'ok', 'oʻ gʻ with ʻ, not an apostrophe', '', true);
    // a hash without a matching id may still be a route of a one-file app: count it as resolved if going there changes the screen
    const dead = [];
    for (const h of [...new Set(L.hashes)].slice(0, 12)) {
      const before = await page.evaluate(() => document.body.innerText.length + ':' + scrollY);
      await page.evaluate(x => { location.hash = x; }, h);
      await page.waitForTimeout(350);
      const after = await page.evaluate(() => document.body.innerText.length + ':' + scrollY);
      const named = await page.evaluate(x => !!document.querySelector(`[data-p="${x}"],[data-page="${x}"],[data-route="${x}"],[name="${x}"]`), h);
      if (before === after && !named) dead.push(h);
    }
    await page.evaluate(() => history.replaceState(null, '', location.pathname));
    need('in-page anchors resolve', !dead.length, dead.length ? dead.slice(0, 8).map(h => '#' + h).join(' ') : `all ok${L.hashes.length ? ` (${new Set(L.hashes).size} are app routes)` : ''}`, 'all');
    if (L.noindex) add('launch', 'noindex', 'warn', 'page asks not to be indexed', '', 'fine for a private demo; remove for a public site');
    for (const f of L.forms) {
      need(`form → ${f.action || (f.netlify ? 'Netlify' : 'no action')}`, (!!f.action || f.netlify) && !f.unlabeled, `${f.unlabeled} unlabeled fields`, 'action + labels', f.honeypot ? 'honeypot ok' : 'no honeypot (spam)');
    }
    for (const v of L.videos) need(`video ${v.src}`, v.poster && v.muted && v.inline, `poster:${v.poster} muted:${v.muted} playsinline:${v.inline}`, 'all true');
    const oldImgs = L.imgs.filter(i => /^(png|jpe?g|gif)$/i.test(i.fmt));
    if (oldImgs.length) add('media', 'images not AVIF/WebP', 'warn', oldImgs.length, '0', oldImgs.slice(0, 6).map(i => i.src).join(' · '));
    const noSet = L.imgs.filter(i => !i.srcset && !/svg/.test(i.fmt));
    if (noSet.length) add('media', 'images without srcset', 'warn', noSet.length, '0', noSet.slice(0, 6).map(i => i.src).join(' · '));
    const unsized = L.imgs.filter(i => !i.sized);
    if (unsized.length) add('media', 'images without width/height', 'warn', unsized.length, '0', 'causes layout shift (CLS)');
    const big = L.imgs.filter(i => i.big);
    if (big.length) add('media', 'images much larger than shown', 'warn', big.length, '0', big.slice(0, 6).map(i => i.src).join(' · '));

    // files at the root and internal links (hosted sites)
    if (hosted) {
      const get = async u => { try { const r = await fetch(u, { redirect: 'follow' }); return { status: r.status, text: (r.headers.get('content-type') || '').includes('text') || u.endsWith('.xml') || u.endsWith('.webmanifest') ? await r.text() : '' }; } catch (e) { return { status: 0, text: String(e) }; } };
      const siteRoot = isUrl ? new URL('./', base).href : origin + '/'; // a local folder is the site root
      const robots = await get(siteRoot + 'robots.txt');
      need('robots.txt', robots.status === 200, robots.status, '200', /sitemap:/i.test(robots.text) ? 'names the sitemap' : 'no Sitemap: line');
      const sm = await get(siteRoot + 'sitemap.xml');
      need('sitemap.xml', sm.status === 200 && /<urlset/.test(sm.text), sm.status, '200 + urlset', sm.status === 200 ? `${(sm.text.match(/<loc>/g) || []).length} URLs` : '');
      const nf = await get(siteRoot + 'no-such-page-' + Date.now());
      need('404 page', nf.status === 404 && nf.text.length > 300, nf.status, '404 with a designed page', nf.text.length > 300 ? '' : 'default or empty 404');
      if (L.icons.manifest) {
        const mf = await get(L.icons.manifest);
        let ok = false, d = '';
        try { const j = JSON.parse(mf.text); const s = (j.icons || []).map(i => i.sizes).join(' '); ok = !!(j.name && /192/.test(s) && /512/.test(s)); d = `icons: ${s}`; } catch { d = 'not valid JSON'; }
        need('manifest content', ok, mf.status, 'name + 192 + 512 icons', d);
      }
      const broken = [];
      for (const u of L.links) { const r = await get(u); if (r.status >= 400 || r.status === 0) broken.push(`${new URL(u).pathname} (${r.status})`); }
      need('internal links', !broken.length, broken.length ? broken.slice(0, 8).join(' · ') : `${L.links.length} ok`, 'no 4xx');
    }
  }
  await ctx.close();
}

// ---------- 3. Network: glTF compression and external domains (phone width load) ----------
const ext = new Set();
for (const r of responses) {
  const u = r.url();
  if (!u.startsWith(origin) && /^https?:/.test(u)) ext.add(new URL(u).hostname);
  if (/\.(glb|gltf)(\?|$)/i.test(u)) {
    try {
      const buf = await r.body();
      let json;
      if (/\.glb/i.test(u)) { const len = buf.readUInt32LE(12); json = JSON.parse(buf.subarray(20, 20 + len).toString('utf8')); } else json = JSON.parse(buf.toString('utf8'));
      const used = json.extensionsUsed || [];
      const geo = used.some(e => /draco|meshopt/i.test(e)), tex = used.includes('KHR_texture_basisu') || !(json.images || []).length;
      add('media', `glTF ${u.split('/').pop()}`, geo && tex ? 'pass' : 'warn', `${(buf.length / 1048576).toFixed(2)} MB`, 'Draco/Meshopt + KTX2', used.join(', ') || 'no compression extensions');
    } catch (e) { add('media', `glTF ${u.split('/').pop()}`, 'warn', 'unreadable', '', String(e).slice(0, 80)); }
  }
}
add('network', 'external domains', 'info', ext.size, '', [...ext].join(', '));
add('page', 'console / page errors', pageErrors.size ? 'fail' : 'pass', pageErrors.size, '0', [...pageErrors].slice(0, 5).join(' · '));

// ---------- 4. Layout and AI-look findings ----------
for (const e of layout.values()) add(e.type.startsWith('slop:') ? 'ai-look' : 'layout', `${e.type} (${e.width}px)`, e.type.startsWith('slop:') ? 'warn' : 'fail', e.text, '', `${e.detail || ''} · shots: ${e.shots.slice(0, 6).join(',')}`);

await browser.close();
server?.close();

// ---------- report ----------
const order = { fail: 0, warn: 1, info: 2, pass: 3 };
results.sort((a, b) => order[a.status] - order[b.status]);
const n = s => results.filter(r => r.status === s).length;
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify({ page: target, route, date: new Date().toISOString(), summary: { fail: n('fail'), warn: n('warn'), pass: n('pass') }, results }, null, 1));
const icon = { fail: '✘', warn: '!', info: '·', pass: '✔' };
const md = [`# Audit: ${target}`, '', `Route: ${route} · ${new Date().toISOString().slice(0, 16)} · fail ${n('fail')} · warn ${n('warn')} · pass ${n('pass')}`, '',
  '| | Area | Check | Value | Target | Detail |', '|---|---|---|---|---|---|',
  ...results.map(r => `| ${icon[r.status]} | ${r.area} | ${r.id} | ${String(r.value).replace(/\|/g, '/')} | ${r.target} | ${String(r.detail).replace(/\|/g, '/').slice(0, 220)} |`),
  '', `Shots: ${widths.map(w => `sheet-${w}.png`).join(', ')} · raw: lighthouse.json, axe.json`].join('\n');
fs.writeFileSync(path.join(outDir, 'report.md'), md);
for (const r of results) console.log(`${icon[r.status]} [${r.area}] ${r.id}: ${r.value}${r.target ? ` (target ${r.target})` : ''}${r.detail ? ' — ' + String(r.detail).slice(0, 160) : ''}`);
console.log(`\nfail ${n('fail')} · warn ${n('warn')} · pass ${n('pass')}\nReport: ${path.join(outDir, 'report.md')}`);
process.exit(n('fail') ? 1 : 0);

function seen(kb, key) { kb._s ||= new Set(); if (kb._s.has(key)) return true; kb._s.add(key); return false; }
