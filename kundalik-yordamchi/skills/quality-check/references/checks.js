// Automatic layout checks, evaluated inside the page at one scroll position.
// Returns a list of issues: {type, text, detail, rect}. Run by audit.py after every screenshot.
() => {
  const W = innerWidth, H = innerHeight, issues = [];
  const add = (type, el, detail) => {
    const r = el.getBoundingClientRect();
    issues.push({
      type,
      text: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 60),
      detail,
      rect: [r.left, r.top, r.width, r.height].map(Math.round),
    });
  };
  const shown = el => {
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W;
  };
  const inChrome = el => !!el.closest('nav,header,[data-qc-ignore],[aria-hidden="true"]');
  const scrollsX = el => {
    for (let e = el.parentElement; e; e = e.parentElement) {
      const o = getComputedStyle(e).overflowX;
      if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') return true;
    }
    return false;
  };

  // 1. Page wider than the screen
  const sw = document.documentElement.scrollWidth;
  if (sw > W + 1) issues.push({ type: 'horizontal-scroll', text: 'page', detail: `page is ${sw}px wide on a ${W}px screen`, rect: [0, 0, sw, 0] });

  // Text leaves: elements that own non-empty text nodes
  const leaves = [];
  document.querySelectorAll('body *:not(script):not(style):not(noscript)').forEach(el => {
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 0);
    if (own && shown(el) && !el.closest('details:not([open]) > :not(summary)')) leaves.push(el); // closed <details> content is not painted
  });
  const textRect = el => {
    const rg = document.createRange();
    let L = 1e9, T = 1e9, R = -1e9, B = -1e9; const lines = [];
    el.childNodes.forEach(n => {
      if (n.nodeType !== 3 || !n.textContent.trim()) return;
      rg.selectNodeContents(n);
      for (const q of rg.getClientRects()) { if (q.width < 1) continue; lines.push(q); L = Math.min(L, q.left); T = Math.min(T, q.top); R = Math.max(R, q.right); B = Math.max(B, q.bottom); }
    });
    return L < R ? { left: L, top: T, right: R, bottom: B, lines } : null;
  };

  // 2. Small text, 3. text cut at the screen edge, 4. contrast
  // Any CSS colour (rgb, oklch, lab, color-mix results...) -> [r, g, b, a] through a 1x1 canvas
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const toRGBA = col => {
    if (!col || col === 'transparent') return [0, 0, 0, 0];
    const m = /^rgba?\(/.test(col) && col.match(/[\d.]+/g);
    if (m) return [+m[0], +m[1], +m[2], m.length > 3 ? +m[3] : 1];
    cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = col; cv.fillRect(0, 0, 1, 1);
    const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
  };
  const lum = c => {
    const m = toRGBA(c);
    const a = m[3]; if (a < 0.98) return null;
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(+m[0]) + 0.7152 * f(+m[1]) + 0.0722 * f(+m[2]);
  };
  const bgOf = el => {
    // a photo, video or canvas painted behind the text (a sibling layer, not an ancestor) makes the background unknown
    const rr = el.getBoundingClientRect(), l = Math.max(0, rr.left), r = Math.min(innerWidth, rr.right), t = Math.max(0, rr.top), b = Math.min(innerHeight, rr.bottom);
    const cx = (l + r) / 2, cy = (t + b) / 2; // centre of the part on screen
    if (r > l && b > t) {
      for (const e of document.elementsFromPoint(cx, cy)) {
        if (e === el || el.contains(e)) continue;
        const cs = getComputedStyle(e);
        if (e.contains(el)) { if (toRGBA(cs.backgroundColor)[3] > 0.98) break; continue; } // an opaque ancestor card hides what is below it
        if (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/.test(e.tagName)) return null;
        if (cs.backgroundImage !== 'none' || toRGBA(cs.backgroundColor)[3] > 0.98) break;
      }
    }
    let floating = false; // text inside an absolute/fixed box sits over whatever is painted below it, not over its ancestors
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if ((e === document.body || e === document.documentElement) && floating) return null;
      if (s.position === 'absolute' || s.position === 'fixed') floating = true;
      if (s.backgroundImage && s.backgroundImage !== 'none') return null; // gradient or image: unknown
      if (s.backdropFilter && s.backdropFilter !== 'none') return null;
      const m = toRGBA(s.backgroundColor);
      if (m[3] > 0.98) return s.backgroundColor;
      if (m[3] > 0.05) return null; // translucent: unknown
    }
    return null; // canvas or page background behind: unknown
  };
  const tr = new Map();
  leaves.forEach(el => {
    const s = getComputedStyle(el), fs = parseFloat(s.fontSize), r = textRect(el);
    if (!r) return;
    tr.set(el, r);
    if (fs < 12.5 && !inChrome(el)) add('small-text', el, `${fs}px`);
    if (!scrollsX(el) && (r.left < -1 || r.right > W + 1)) add('cut-off', el, `text runs from ${Math.round(r.left)} to ${Math.round(r.right)}px`);
    else if (!scrollsX(el) && !el.closest('[aria-hidden="true"]') && (r.left < 8 || r.right > W - 8)) add('edge-hug', el, `text ${Math.round(r.left)}-${Math.round(r.right)}px touches the screen edge (needs side padding, at least 16px on phones)`);
    const fg = lum(s.color), bgc = bgOf(el), bg = bgc && lum(bgc);
    if (fg != null && bg != null) {
      const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
      const big = fs >= 24 || (fs >= 18.5 && +s.fontWeight >= 700);
      if (ratio < (big ? 3 : 4.5) && s.webkitTextStrokeWidth === '0px') add('low-contrast', el, `ratio ${ratio.toFixed(2)}`);
    }
  });

  // 5. Overlapping text (ignores the fixed nav and decorative aria-hidden text)
  const fixedUp = el => { for (let e = el; e; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') return true; return false; };
  const inNav = el => !!el.closest('nav,header');
  const L = leaves.filter(el => tr.has(el) && !el.closest('[data-qc-ignore],[aria-hidden="true"]'));
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j];
    if (a.contains(b) || b.contains(a)) continue;
    const na = inNav(a), nb = inNav(b);
    if (na && nb) continue;
    if ((na && !(fixedUp(b) && !inNav(b))) || (nb && !(fixedUp(a) && !inNav(a)))) continue; // page text scrolling under the nav is normal; a fixed overlay on it is not
    const pa = tr.get(a), qa = tr.get(b);
    // compare line boxes, not the union box: a link that wraps onto two lines has a union box that covers its neighbours
    let p = null, q = null, best = 0;
    for (const r1 of pa.lines) for (const r2 of qa.lines) { const w = Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left), h = Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top); if (w > 0 && h > 0 && w * h > best) { best = w * h; p = r1; q = r2; } }
    if (!p) continue;
    const ox = Math.min(p.right, q.right) - Math.max(p.left, q.left), oy = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
    const mh = Math.min(p.bottom - p.top, q.bottom - q.top), mw = Math.min(p.right - p.left, q.right - q.left);
    // tight display line-heights make glyph boxes touch the next block by a few px: require a real overlap
    if (!(ox > Math.max(3, 0.15 * mw) && oy > Math.max(3, 0.3 * mh))) continue;
    // both texts must really be painted there: text hidden under an opaque panel (a sticky 3D stage) is not an overlap
    const cx = (Math.max(p.left, q.left) + Math.min(p.right, q.right)) / 2, cy = (Math.max(p.top, q.top) + Math.min(p.bottom, q.bottom)) / 2;
    const top = document.elementFromPoint(Math.min(W - 1, Math.max(0, cx)), Math.min(H - 1, Math.max(0, cy)));
    const onTop = el => top && (el.contains(top) || top.contains(el));
    if (top && !(onTop(a) && onTop(b)) && (onTop(a) || onTop(b))) {
      const hidden = onTop(a) ? b : a, cover = onTop(a) ? a : b;
      // the covered one is under an opaque layer only if some ancestor of the top element has a solid background
      let solid = false;
      for (let e = top; e && !e.contains(hidden); e = e.parentElement) { const bg = toRGBA(getComputedStyle(e).backgroundColor); if (bg[3] > 0.95 || getComputedStyle(e).backgroundImage !== 'none') { solid = true; break; } }
      if (solid && cover) continue;
    }
    add('overlap', a, `overlaps “${(b.innerText || '').trim().slice(0, 40)}”`);
  }

  // 6. Small tap targets (links inside running text are fine)
  document.querySelectorAll('button, [role=button], input:not([type=hidden]), select, a[href]').forEach(el => {
    if (!shown(el) || inChrome(el) || el.closest('p, li span, td')) return;
    const r = el.getBoundingClientRect();
    if (r.height < 40 || r.width < 40) add('small-target', el, `${Math.round(r.width)}x${Math.round(r.height)}px`);
  });

  // 7. Broken images
  document.querySelectorAll('img').forEach(img => { if (img.complete && img.naturalWidth === 0 && shown(img)) add('broken-image', img, img.src.slice(0, 80)); });

  return issues;
}
