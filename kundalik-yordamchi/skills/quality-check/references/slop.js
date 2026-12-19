// "AI look" detector: page-wide design anti-patterns that make generated work look generic.
// Evaluated once per width by audit.py (or paste `(<this file>)()` into a browser console).
// Returns [{type, text, detail}]. A finding is a prompt to look, not an automatic verdict:
// fix it, or keep it on purpose and say why (mark elements with data-qc-ignore to skip them).
() => {
  const issues = [], seen = new Set();
  const add = (type, text, detail) => { const k = type + '|' + text; if (seen.has(k)) return; seen.add(k); issues.push({ type, text: String(text).slice(0, 60), detail }); };
  const shown = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 1 && r.height > 1 && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05; };
  const skip = el => !!el.closest('[data-qc-ignore],[aria-hidden="true"],code,pre,svg');
  const label = el => (el.innerText || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 50) || el.tagName;
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = c => { // any CSS colour (rgb, oklch, lab...) -> [r, g, b, a]
    if (!c || c === 'none') return null;
    if (/^rgba?\(/.test(c)) { const m = c.match(/[\d.]+/g); return m ? m.slice(0, 4).map(Number) : null; }
    cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1);
    const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
  };
  const hsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, s, l]; };
  const colorsIn = str => (str.match(/(?:rgba?|oklch|oklab|lab|lch|hsla?|color)\([^)]+\)/g) || []).map(rgb).filter(Boolean);
  const all = [...document.querySelectorAll('body *:not(script):not(style):not(noscript)')].filter(el => !skip(el) && shown(el));
  const textEls = all.filter(el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1));
  const fam = el => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim();

  // 1. Default / overused display typefaces
  const DEFAULTS = ['inter', 'roboto', 'open sans', 'arial', 'helvetica', 'helvetica neue', 'system-ui', '-apple-system', 'segoe ui', 'lato', 'space grotesk', 'manrope', 'montserrat', 'poppins'];
  const heads = all.filter(el => /^H[1-3]$/.test(el.tagName));
  heads.forEach(h => { const f = fam(h); if (DEFAULTS.includes(f.toLowerCase())) add('default-display-font', label(h), `heading set in ${f}, one of the AI-default faces; choose a typeface from the subject`); });

  // 2. Too many families
  const fams = new Set(textEls.filter(el => !/mono/i.test(getComputedStyle(el).fontFamily)).map(fam));
  if (fams.size > 2) add('too-many-fonts', [...fams].join(', '), `${fams.size} typefaces in use; keep to two`);

  // 3. Purple / violet gradients, 4. gradient text, 5. neon glows, 6. side-stripe accent borders
  let glows = 0;
  all.forEach(el => {
    const s = getComputedStyle(el);
    if (s.backgroundImage.includes('gradient')) {
      const purples = colorsIn(s.backgroundImage).filter(c => { const [h, sa, l] = hsl(c); return h >= 250 && h <= 310 && sa > 0.35 && l > 0.25 && l < 0.85; });
      if (purples.length) add('purple-gradient', label(el), 'violet/purple gradient: the most recognisable generated look');
    }
    if ((s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text') && s.backgroundImage.includes('gradient')) add('gradient-text', label(el), 'gradient-filled text');
    const sh = s.boxShadow;
    if (sh && sh !== 'none') {
      const blur = (sh.match(/(\d+(?:\.\d+)?)px/g) || []).map(parseFloat);
      const col = colorsIn(sh)[0];
      if (col && blur.some(b => b >= 24) && hsl(col)[1] > 0.5 && (col[3] == null || col[3] > 0.25)) glows++;
    }
    const bl = parseFloat(s.borderLeftWidth), others = [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth].map(parseFloat);
    if (bl >= 3 && others.every(w => w === 0) && parseFloat(s.borderTopLeftRadius) > 0 && el.getBoundingClientRect().height > 40) add('side-stripe-card', label(el), 'rounded card with a coloured left stripe');
  });
  if (glows > 2) add('neon-glow', `${glows} elements`, 'several coloured glow shadows; light should come from the subject, not from box-shadow');

  // 7. Bounce / elastic easing in CSS
  for (const sheet of document.styleSheets) {
    let rules; try { rules = sheet.cssRules; } catch (e) { continue; }
    for (const r of rules || []) {
      const t = r.cssText || '';
      const bez = t.match(/cubic-bezier\(([^)]+)\)/g) || [];
      if (bez.some(b => { const v = b.match(/-?[\d.]+/g).map(Number); return v[1] < -0.05 || v[1] > 1.05 || v[3] < -0.05 || v[3] > 1.05; })) add('bounce-easing', r.selectorText || 'css', 'overshooting cubic-bezier easing; use expo/power out for serious subjects');
    }
  }

  // 8. Cards nested in cards
  const isCard = el => { if (el.matches('button,a,input,select,textarea,summary,label,[role=button]')) return false; const s = getComputedStyle(el); return parseFloat(s.borderTopLeftRadius) >= 8 && (s.boxShadow !== 'none' || parseFloat(s.borderTopWidth) >= 1) && el.getBoundingClientRect().width > 120; };
  const cards = all.filter(isCard);
  cards.forEach(c => { const p = c.parentElement && c.parentElement.closest('*'); for (let e = c.parentElement; e && e !== document.body; e = e.parentElement) if (cards.includes(e)) { add('card-in-card', label(c), 'a bordered/shadowed card inside another card'); break; } });

  // 9. Row of 3-4 identical cards (icon + heading + text): the default feature grid
  all.forEach(p => {
    const k = [...p.children].filter(shown);
    if (k.length < 3 || k.length > 4) return;
    const ws = k.map(c => Math.round(c.getBoundingClientRect().width)), tops = k.map(c => Math.round(c.getBoundingClientRect().top));
    if (Math.max(...ws) - Math.min(...ws) > 4 || ws[0] < 160 || Math.max(...tops) - Math.min(...tops) > 4) return;
    if (k.every(c => c.querySelector('h2,h3,h4') && c.querySelector('p') && (c.querySelector('svg,img,i,[class*=icon]') || isCard(c)))) add('equal-feature-cards', label(p), `${k.length} identical cards in a row; vary scale or use a stronger pattern (composition.md)`);
  });

  // 10. Untinted pure black / pure white grounds and grey text on coloured grounds
  const bodyBg = rgb(getComputedStyle(document.body).backgroundColor), htmlBg = rgb(getComputedStyle(document.documentElement).backgroundColor);
  const ground = bodyBg && bodyBg[3] !== 0 ? bodyBg : htmlBg;
  if (ground && (ground[3] == null || ground[3] > 0.9)) { const [r, g, b] = ground; if (r === g && g === b && (r <= 17 || r >= 250)) add('untinted-ground', `rgb(${r},${g},${b})`, 'pure neutral page ground; tint neutrals with the brand hue (color.md)'); }
  textEls.forEach(el => {
    const c = rgb(getComputedStyle(el).color); if (!c) return;
    const [, cs, cl] = hsl(c); if (cs > 0.08 || cl < 0.35 || cl > 0.75) return;
    for (let e = el; e; e = e.parentElement) { const b = rgb(getComputedStyle(e).backgroundColor); if (b && (b[3] == null || b[3] > 0.9)) { if (hsl(b)[1] > 0.35) add('grey-on-colour', label(el), 'grey text on a saturated background; use a tint of the background hue'); break; } }
  });

  // 11. Emoji used as icons
  const EMOJI = /^[\s]*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2705}]/u;
  textEls.filter(el => el.closest('h1,h2,h3,h4,button,li,a,[class*=icon],[class*=feature]')).forEach(el => { if (EMOJI.test(el.textContent)) add('emoji-icon', label(el), 'emoji used as an icon; use one drawn icon set'); });

  // 12. Long lines, 13. everything centred, 14. timid type scale
  textEls.filter(el => el.tagName === 'P').forEach(p => { const fs = parseFloat(getComputedStyle(p).fontSize), w = p.getBoundingClientRect().width; if (p.textContent.length > 160 && w / (fs * 0.5) > 85) add('long-lines', label(p), `about ${Math.round(w / (fs * 0.5))} characters per line; keep under ~70`); });
  const blocks = textEls.filter(el => /^(H[1-3]|P)$/.test(el.tagName));
  if (blocks.length >= 6) { const c = blocks.filter(el => getComputedStyle(el).textAlign === 'center').length; if (c / blocks.length > 0.7) add('all-centred', `${c}/${blocks.length} blocks`, 'almost everything is centred; use a strong left edge and asymmetry'); }
  const ps = textEls.filter(el => el.tagName === 'P' && el.textContent.trim().length > 40), cnt = {};
  ps.forEach(p => { const f = parseFloat(getComputedStyle(p).fontSize); cnt[f] = (cnt[f] || 0) + p.textContent.length; });
  const body = ps.length ? +Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0] : 16;   // the size most body text uses
  const top = heads.length ? Math.max(...heads.map(h => parseFloat(getComputedStyle(h).fontSize))) : 0;
  if (top && innerWidth >= 1000 && top / body < 2.6) add('timid-scale', `${top}px / ${body}px`, 'largest heading is less than ~2.6x the body; display type should be bold and big');

  // order follows the accessibility tree: visually hidden headings (.sr) count, display:none and aria-hidden do not
  const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h => h.getClientRects().length && !h.closest('[aria-hidden="true"]') && getComputedStyle(h).visibility !== 'hidden').map(h => +h.tagName[1]);
  if (hs.filter(n => n === 1).length > 1) add('heading-order', 'h1', 'more than one h1');
  hs.forEach((n, i) => { if (i && n > hs[i - 1] + 1) add('heading-order', `h${hs[i - 1]} → h${n}`, 'heading level skipped'); });
  const eyebrows = textEls.filter(el => { const s = getComputedStyle(el); return s.textTransform === 'uppercase' && parseFloat(s.letterSpacing) / parseFloat(s.fontSize) > 0.08 && parseFloat(s.fontSize) < 15; });
  if (eyebrows.length > 2) add('tracked-eyebrows', `${eyebrows.length} labels`, 'small tracked-capital labels above headings everywhere: a generated-page signature');
  const txt = document.body.innerText;
  const ph = txt.match(/lorem ipsum|dolor sit amet|your company|company name|\[[a-z ]{3,30}\]|placeholder|TODO|TBD/i);
  if (ph) add('placeholder-copy', ph[0], 'placeholder text left in the page');
  const hype = txt.match(/\b(revolutionary|cutting-edge|seamless(ly)?|unlock (the|your)|elevate your|game[- ]changer|innovatsion|inqilobiy)\b/i);
  if (hype) add('hype-copy', hype[0], 'empty hype words; say the concrete benefit (copy.md)');

  return issues;
}
