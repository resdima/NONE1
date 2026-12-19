#!/usr/bin/env node
// Makes the whole icon set from one SVG mark, with the browser the audit already uses (no image library).
// Usage: node make-icons.mjs <favicon.svg> [--out <site-root>] [--bg "#f5efe6"]
// Writes: favicon.ico (16+32+48, PNG inside), apple-touch-icon.png 180 (solid background),
//         icon-192.png, icon-512.png, icon-maskable-512.png (mark inside the central 80%).
// The 1200x630 share image is designed separately (launch-checklist.md §1), not generated here.
import fs from 'node:fs';
import path from 'node:path';
import { chromium, findBrowser } from '../../quality-check/scripts/deps.mjs';

const argv = process.argv.slice(2);
if (!argv[0]) { console.log('Usage: node make-icons.mjs <favicon.svg> [--out dir] [--bg "#hex"]'); process.exit(2); }
const opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const svgPath = path.resolve(argv[0]);
const out = path.resolve(opt('out', path.dirname(svgPath)));
const bg = opt('bg', '#ffffff');
const svg = fs.readFileSync(svgPath, 'utf8');
const dataUri = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');

const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
const page = await browser.newPage();
async function render(size, { pad = 0, background = 'transparent' } = {}) {
  await page.setViewportSize({ width: size, height: size });
  const inner = Math.round(size * (1 - 2 * pad));
  await page.setContent(`<html><body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:${background}">
    <img src="${dataUri}" width="${inner}" height="${inner}" style="display:block"></body></html>`);
  await page.waitForFunction(() => document.images[0].complete);
  return page.screenshot({ omitBackground: background === 'transparent', type: 'png' });
}
const write = (name, buf) => { fs.writeFileSync(path.join(out, name), buf); console.log('✔ ' + name + ' ' + buf.length + ' B'); };

write('apple-touch-icon.png', await render(180, { pad: 0.08, background: bg }));
write('icon-192.png', await render(192));
write('icon-512.png', await render(512));
write('icon-maskable-512.png', await render(512, { pad: 0.1, background: bg }));

// ICO container holding PNG images (supported by every current browser)
const pngs = [16, 32, 48];
const imgs = [];
for (const s of pngs) imgs.push(await render(s));
const header = Buffer.alloc(6 + 16 * imgs.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(imgs.length, 4);
let offset = header.length;
imgs.forEach((b, i) => {
  const e = 6 + 16 * i, s = pngs[i];
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6); header.writeUInt32LE(b.length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += b.length;
});
write('favicon.ico', Buffer.concat([header, ...imgs]));
await browser.close();
