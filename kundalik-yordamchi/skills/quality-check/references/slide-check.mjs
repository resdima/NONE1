#!/usr/bin/env node
// slide-check.mjs - render every slide of a deck and measure what a critic would otherwise guess.
// No Playwright or Python needed: it drives an installed Chrome / Edge / Chromium in headless mode.
//
//   node slide-check.mjs <deck-root> [--assets map.json] [--out dir] [--only id1,id2] [--no-shots]
//
// <deck-root> holds project/deck.json, project/deck.css and project/slides/<id>.html (Slides artifact
// layout). A single-file HTML deck works too: pass the .html file; every <section> is one slide.
// --assets maps uploaded image urls to local files, e.g. {"/_blob/4bd9...": "img/registan.jpg"},
// so pictures show in the render (paths relative to the map file).
// Writes <out>/<id>.png and <out>/report.json, prints a summary. Exit code 1 when any "fail" remains.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
if (!args[0] || args[0].startsWith("--")) {
  console.error("usage: node slide-check.mjs <deck-root|deck.html> [--assets map.json] [--out dir] [--only a,b] [--no-shots]");
  process.exit(2);
}
const opt = (name) => { const i = args.indexOf(name); return i > 0 ? args[i + 1] : undefined; };
const root = path.resolve(args[0]);
const out = path.resolve(opt("--out") || path.join(os.tmpdir(), "slide-check"));
const only = opt("--only") ? opt("--only").split(",") : null;
const shots = !args.includes("--no-shots");
fs.mkdirSync(out, { recursive: true });

// ---------- find a browser ----------
function findBrowser() {
  const c = [process.env.CHROME,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge"];
  for (const p of c) if (p && fs.existsSync(p)) return p;
  console.error("No Chrome/Edge/Chromium found. Set CHROME=<path to browser>.");
  process.exit(2);
}
const browser = findBrowser();
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "slide-check-profile-"));

// ---------- collect slides ----------
let slides = [], css = "", fontLinks = "";
if (fs.statSync(root).isDirectory()) {
  const deck = JSON.parse(fs.readFileSync(path.join(root, "project/deck.json"), "utf8"));
  const cssFile = path.join(root, "project/deck.css");
  css = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, "utf8") : "";
  fontLinks = Object.values(deck.faces || {}).filter(f => f.href).map(f => `<link rel="stylesheet" href="${f.href}">`).join("");
  const order = deck.order && deck.order.length ? deck.order
    : fs.readdirSync(path.join(root, "project/slides")).filter(f => f.endsWith(".html")).map(f => f.slice(0, -5));
  slides = order.map(id => ({ id, html: fs.readFileSync(path.join(root, "project/slides", id + ".html"), "utf8") }));
} else {
  const doc = fs.readFileSync(root, "utf8");
  css = [...doc.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join("\n");
  fontLinks = [...doc.matchAll(/<link[^>]+fonts\.googleapis[^>]*>/g)].map(m => m[0]).join("");
  slides = [...doc.matchAll(/<section[\s\S]*?<\/section>/g)].map((m, i) => ({ id: (m[0].match(/id="([^"]+)"/) || [, "s" + (i + 1)])[1], html: m[0] }));
}
if (only) slides = slides.filter(s => only.includes(s.id));

let assets = {};
if (opt("--assets")) {
  const mapFile = path.resolve(opt("--assets"));
  const raw = JSON.parse(fs.readFileSync(mapFile, "utf8"));
  for (const [k, v] of Object.entries(raw)) assets[k] = pathToFileURL(path.resolve(path.dirname(mapFile), v)).href;
}

// ---------- the in-page checker ----------
// Runs after fonts load, with animations switched off so every element shows its finished state.
const checker = `
(async () => {
  await document.fonts.ready; await new Promise(r => setTimeout(r, 300));
  const S = document.querySelector('.stage > section');
  const W = 1920, H = 1080, out = [];
  const add = (level, type, detail) => out.push({ level, type, detail });
  const sr = S.getBoundingClientRect();
  const rel = r => ({ x: Math.round(r.left - sr.left), y: Math.round(r.top - sr.top), w: Math.round(r.width), h: Math.round(r.height) });
  const vis = e => { const cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05; };
  const label = e => e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\\s+/).join('.') : '') + ' "' + (e.textContent || e.alt || '').trim().slice(0, 40) + '"';
  const all = [...S.querySelectorAll('*')].filter(e => !e.closest('aside') && vis(e));
  const textEls = all.filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const pinned = e => { for (let p = e; p && p !== S; p = p.parentElement) if (getComputedStyle(p).position === 'absolute') return true; return false; };
  const isSource = e => !!e.closest('.source, .foot-note, footer');
  const fullBleed = e => { const r = e.getBoundingClientRect(); return r.width >= W * 0.95 && r.height >= H * 0.9; };

  // 1. overflow past the canvas
  for (const e of all) {
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    if (r.right - sr.left > W + 1 || r.bottom - sr.top > H + 1 || r.left < sr.left - 1 || r.top < sr.top - 1)
      if (!(e.tagName === 'IMG' && fullBleed(e)) && !e.closest('svg')) add('fail', 'overflow', label(e) + ' at ' + JSON.stringify(rel(r)));
  }
  // 2. text touching text (not parent/child)
  // horizontal extent from the text itself, vertical extent from the line boxes (so tall glyphs in tight line-height do not count)
  const boxes = textEls.map(e => { const rg = document.createRange(); rg.selectNodeContents(e); const t = rg.getBoundingClientRect(), b = e.getBoundingClientRect(); return { e, r: { left: t.left, right: t.right, top: b.top, bottom: b.bottom, width: t.width, height: b.height } }; }).filter(b => b.r.width && b.r.height);
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j]; if (a.e.contains(b.e) || b.e.contains(a.e)) continue;
    const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (ox > 4 && oy > 4) add('fail', 'collision', label(a.e) + ' overlaps ' + label(b.e));
  }
  // 3. text under 24 px (room minimum)
  for (const e of textEls) { const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 24) add('fail', 'small-text', fs + 'px ' + label(e)); }
  // 4. contrast on solid grounds
  const rgb = s => (s.match(/[\\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  for (const e of textEls) {
    let bg = null, img = false;
    for (let p = e; p; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.backgroundImage !== 'none') { img = true; break; } const c = rgb(cs.backgroundColor); if (c.length >= 3 && (c[3] === undefined || c[3] > .9)) { bg = c; break; } }
    if (img || !bg) continue;
    if ([...S.querySelectorAll('img')].some(im => { const a = im.getBoundingClientRect(), b = e.getBoundingClientRect(); return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top && im.compareDocumentPosition(e) & 4; })) continue;
    const fg = rgb(getComputedStyle(e).color), L1 = lum(fg), L2 = lum(bg), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
    const fs = parseFloat(getComputedStyle(e).fontSize), need = fs >= 44 ? 3 : 4.5;
    if (ratio < need) add('fail', 'contrast', ratio.toFixed(2) + ':1 (needs ' + need + ') ' + label(e));
  }
  // 5. orphans: a heading or lead line ending with one word on its own line
  for (const e of S.querySelectorAll('h1,h2,h3,.lead,.statement,.callout')) {
    if (!vis(e) || e.closest('aside')) continue;
    const words = []; const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) { const n = walk.currentNode; const re = /\\S+/g; let m; while ((m = re.exec(n.textContent))) { const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); words.push(Math.round(rg.getBoundingClientRect().top)); } }
    const lines = [...new Set(words.map(t => Math.round(t / 8)))];
    if (lines.length > 1 && words.filter(t => Math.round(t / 8) === lines[lines.length - 1]).length === 1) add('warn', 'orphan', label(e));
  }
  // 6. empty space: where the content ends against the room it had
  const content = all.filter(e => !isSource(e) && !fullBleed(e) && !(pinned(e) && e.tagName === 'IMG') && e.tagName !== 'ASIDE');
  const leaves = content.filter(e => textEls.includes(e) || ['IMG', 'SVG', 'TABLE', 'X-SHAPE'].includes(e.tagName) || (e.children.length === 0 && e.getBoundingClientRect().height > 8 && getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)'));
  let bottom = 0, right = 0;
  for (const e of leaves) { const r = e.getBoundingClientRect(); bottom = Math.max(bottom, r.bottom - sr.top); right = Math.max(right, r.right - sr.left); }
  const src = [...S.querySelectorAll('.source')].map(e => e.getBoundingClientRect().top - sr.top);
  const floor = src.length ? Math.min(...src) - 32 : H - 128;
  const roomTop = 128, gap = floor - bottom, room = floor - roomTop;
  const bigImage = [...S.querySelectorAll('img')].some(im => { const r = im.getBoundingClientRect(); return r.width * r.height > W * H * 0.15; });
  const statement = !!S.querySelector('.statement, h1');
  if (!statement && room > 0 && gap / room > 0.25) add('warn', 'empty-bottom', Math.round(gap) + 'px (' + Math.round(100 * gap / room) + '% of the content area) empty under the content; grow the visual or the key number, or spread the content');
  if (!bigImage && right < W * 0.6) add('warn', 'empty-right', 'content ends at x=' + Math.round(right) + '; the right ' + Math.round(100 - 100 * right / W) + '% is empty');
  // 7. Uzbek typing: suffix after %, wrong o'/g' marks, wrong tutuq belgisi
  const txt = [...S.querySelectorAll('h1,h2,h3,p,li,td,th,span,b')].filter(e => !e.closest('aside')).map(e => e.textContent).join(' \\n ');
  for (const m of txt.matchAll(/\\d%\\s?(i|ni|ga|da|dan|lik)\\b/g)) add('fail', 'uz-suffix', '"' + m[0] + '": write "foizi / foizini / foizga" or rephrase');
  for (const m of txt.matchAll(/[oOgG]['\\u2019\\u2018\\u0060]/g)) add('fail', 'uz-okina', '"' + m[0] + '": use \\u02BB (U+02BB) for oʻ gʻ');
  for (const m of txt.matchAll(/[a-zA-Z]['\\u2019\\u0060][a-z]/g)) if (!/[oOgG]/.test(m[0][0])) add('warn', 'uz-tutuq', '"' + m[0] + '": the tutuq belgisi is \\u02BC (U+02BC), as in eʼtibor');
  // facts for the deck-level checks
  const h = S.querySelector('h1,h2'); const hr = h ? h.getBoundingClientRect() : null;
  const facts = { title: h ? h.textContent.trim() : '', titleTop: hr ? Math.round(hr.top - sr.top) : null, images: S.querySelectorAll('img').length, svgs: S.querySelectorAll('svg').length, tables: S.querySelectorAll('table').length, contentBottom: Math.round(bottom), marks: all.filter(e => e.children.length === 0 && !textEls.includes(e) && getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)' && e.getBoundingClientRect().width > 8).length, words: (S.innerText || '').split(/\\s+/).filter(Boolean).length, classes: S.className };
  const pre = document.createElement('pre'); pre.id = 'qc-report'; pre.textContent = JSON.stringify({ issues: out, facts }); document.body.appendChild(pre);
})();`;

// ---------- render ----------
const stageCss = `html,body{margin:0;padding:0;background:#777}.stage{width:1920px;height:1080px;position:relative;overflow:hidden}
.stage>section{width:1920px;height:1080px;box-sizing:border-box;position:relative;overflow:hidden}aside{display:none!important}
.qc-final *,.qc-final *::before,.qc-final *::after{animation:none!important;transition:none!important}`;
const report = { deck: root, browser, slides: [] };
for (const s of slides) {
  let html = s.html;
  for (const [k, v] of Object.entries(assets)) html = html.split(k).join(v);
  const page = (final) => `<!DOCTYPE html><html><head><meta charset="utf-8">${fontLinks}<style>${css}\n${stageCss}</style></head><body class="${final ? "qc-final" : ""}"><div class="stage">${html}</div>${final ? "<script>" + checker + "</script>" : ""}</body></html>`;
  const fileFinal = path.join(out, s.id + ".check.html"), fileShot = path.join(out, s.id + ".shot.html");
  fs.writeFileSync(fileFinal, page(true)); fs.writeFileSync(fileShot, page(false));
  const base = ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--user-data-dir=" + profile, "--window-size=1920,1080", "--virtual-time-budget=8000"];
  let res = { issues: [{ level: "fail", type: "render", detail: "checker did not run" }], facts: {} };
  try {
    const dom = execFileSync(browser, [...base, "--dump-dom", pathToFileURL(fileFinal).href], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 60000 });
    const m = dom.match(/<pre id="qc-report">([\s\S]*?)<\/pre>/);
    if (m) res = JSON.parse(m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"));
  } catch (e) { res.issues[0].detail = "browser error: " + String(e.message).slice(0, 200); }
  if (shots) { try { execFileSync(browser, [...base, "--screenshot=" + path.join(out, s.id + ".png"), pathToFileURL(fileShot).href], { stdio: "ignore", timeout: 60000 }); } catch {} }
  report.slides.push({ id: s.id, ...res, shot: shots ? path.join(out, s.id + ".png") : null });
}

// ---------- deck-level checks ----------
const deckIssues = [];
const tops = report.slides.map(s => s.facts.titleTop).filter(t => t != null);
if (tops.length > 2) {
  const mode = tops.sort((a, b) => tops.filter(v => v === a).length - tops.filter(v => v === b).length).pop();
  for (const s of report.slides) if (s.facts.titleTop != null && Math.abs(s.facts.titleTop - mode) > 8 && !/cover|statement|accent/.test(s.facts.classes || "") && s.id !== report.slides[0].id)
    deckIssues.push({ level: "warn", type: "title-jump", detail: `${s.id}: title at y=${s.facts.titleTop}, the deck's usual is y=${mode}` });
}
const withImg = report.slides.filter(s => s.facts.images > 0).length;
if (report.slides.length >= 5 && withImg === 0) deckIssues.push({ level: "warn", type: "no-imagery", detail: "no photo or picture on any slide: Imagery is capped at 6 (critique.md). Plan a cover picture and 1-2 picture slides." });
const motif = report.slides.filter(s => s.facts.images > 0 || s.facts.svgs > 0).length;
if (report.slides.length >= 6 && motif <= 2) deckIssues.push({ level: "warn", type: "identity-only-bookends", detail: `the direction's visual element appears on ${motif} of ${report.slides.length} slides; carry a quiet signature (strip, corner motif, rule) through the content slides` });
const tablesOnly = report.slides.filter(s => s.facts.tables > 0 && s.facts.svgs === 0 && s.facts.images === 0 && !(s.facts.marks > 2));
if (tablesOnly.length) deckIssues.push({ level: "warn", type: "table-as-evidence", detail: tablesOnly.map(s => s.id).join(", ") + ": a plain table carries the point; add a visual (inline bars, highlight) unless exact values are the point" });
report.deck_issues = deckIssues;

// ---------- contact sheet: every slide in one image, so a reviewer reads one picture, not ten ----------
if (shots && report.slides.length) {
  const cols = report.slides.length > 6 ? 3 : 2, w = Math.floor(1920 / cols) - 16, h = Math.round(w * 9 / 16);
  const rows = Math.ceil(report.slides.length / cols), sheetH = rows * (h + 44) + 16;
  const cells = report.slides.map((s, i) => {
    const n = s.issues.filter(x => x.level === "fail").length;
    return `<figure><img src="${pathToFileURL(s.shot).href}"><figcaption>${i + 1}. ${s.id}${n ? ` <b>${n} fail</b>` : ""}</figcaption></figure>`;
  }).join("");
  const sheet = path.join(out, "sheet.html");
  fs.writeFileSync(sheet, `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;padding:8px;background:#222;font:20px sans-serif;color:#ddd;display:grid;grid-template-columns:repeat(${cols},${w}px);gap:0 16px}figure{margin:0 0 12px}img{width:${w}px;height:${h}px;display:block}figcaption{padding:4px 0}b{color:#ff7a6b}</style></head><body>${cells}</body></html>`);
  try { execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--user-data-dir=" + profile, `--window-size=1920,${sheetH}`, "--virtual-time-budget=3000", "--screenshot=" + path.join(out, "sheet.png"), pathToFileURL(sheet).href], { stdio: "ignore", timeout: 60000 }); report.sheet = path.join(out, "sheet.png"); } catch {}
}

fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2));
let fails = 0, warns = 0;
for (const s of report.slides) {
  const f = s.issues.filter(i => i.level === "fail").length, w = s.issues.length - f; fails += f; warns += w;
  console.log(`${f ? "FAIL" : w ? "warn" : " ok "}  ${s.id}` + (s.issues.length ? "\n" + s.issues.map(i => `      ${i.level} ${i.type}: ${i.detail}`).join("\n") : ""));
}
for (const i of deckIssues) { warns++; console.log(`deck  ${i.type}: ${i.detail}`); }
console.log(`\n${report.slides.length} slides, ${fails} fail, ${warns} warn. Shots and report.json in ${out}`);
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
process.exit(fails ? 1 : 0);
