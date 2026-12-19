---
name: quality-check
description: Checks finished work before it reaches the user - websites and visual pages on phone, tablet and laptop with a measured audit (Lighthouse, Core Web Vitals, accessibility), documents and slides by opening them, numbers by recomputing them - and fixes what is wrong. Use before delivering any website, page, design, deck or document, before a site goes live, and when the user says "check it", "make it perfect", "is it fast", "ready to launch", "tekshir", "xato qolmasin", "telefonga moslashtir", or complains that something looks broken.
---

# Quality check

Never hand over visual or factual work unchecked. Look at it the way the user will, fix, look once more, then deliver.

## Websites and HTML pages

1. **Syntax first.** Extract the main inline script and run `node --check`. Fix errors before anything else.
2. **Local copy for the browser.** CDN scripts may not load in the workspace: install the same pinned version with npm and point a test copy of the page at the local file. Never change the delivered file's CDN link.
3. **Measure (main route, any OS).** Run `scripts/audit.mjs` (Node: Playwright + Lighthouse + axe-core, versions pinned in `scripts/package.json`; the first run installs them outside the plugin). It serves the page or folder over http and reports, with numbers: Lighthouse mobile scores (target ≥ 90 each), LCP, CLS, TBT and a measured INP, axe-core WCAG 2.2 AA, a keyboard walk, 24 px targets, page weight, image/video/glTF formats, the launch-checklist items, plus `checks.js` at every screenshot and `slop.js` per width, with contact sheets at 390 and 1440 px:
   ```bash
   node scripts/audit.mjs <site-folder | page.html | url> --widths 390,1440 --out <project>/audit
   ```
   Targets, how to read the report and the usual fixes: `references/measurement.md`. Put the four scores and the Web Vitals in the delivery message.
   **Section-by-section shots (Linux sandbox).** Run `references/audit.py` (Playwright + `/usr/bin/google-chrome` with SwiftShader WebGL). It visits every section id at several scroll positions, at 390x844 (phone), 720x900 (tablet) and 1280x800 (laptop), records page errors, writes one contact sheet per width, and runs `references/checks.js` at every position. The checks report overlapping text (including fixed labels over the nav), text cut at the screen edge, text under 12.5 px, contrast below WCAG AA where the background is measurable, tap targets under 40 px, horizontal page scroll and broken images, each once with the shots where it appeared (also saved to `/tmp/audit/report.json`).
   ```bash
   python3 references/audit.py /tmp/test.html 390,720,1280 hero:0,.9 map:.1,.9 band1:0 card:0,1 footer:0
   ```
   Give each section an id if it lacks one. For animated sites add `--motion` and serve the page over http (`python3 -m http.server`): every position gets a second frame and screens where almost nothing moves are reported as `static-screen`.
   The same run also executes `references/slop.js` once per width and reports **"AI look" patterns** as `slop:*`: default display fonts (Inter, Roboto, Poppins, Montserrat...), more than two typefaces, purple gradients, gradient text, neon glows, side-stripe cards, bounce easing, cards inside cards, rows of identical feature cards, untinted pure white/black grounds, grey text on colour, emoji icons, long lines, everything centred, timid type scale, heading order, tracked-caps eyebrows, placeholder and hype copy. Each is a prompt to look: fix it, or keep it deliberately and say why. Without Playwright, paste the file into the page: `(<slop.js contents>)()` in the browser console or a browser tool.
4. **Fix every automatic issue**, then **read every contact sheet** for what code cannot measure (text over busy 3D or images, empty areas, stray shapes, models hidden behind panels, poor framing) using the checklist below. Treat a reported issue as real unless the screenshot clearly shows otherwise; mark deliberate exceptions with `data-qc-ignore`.
5. **Fix all of them in one pass**, re-run the audit once, read the sheets again. Do not loop more than twice; if something remains, tell the user exactly what.
6. **Before launch** (any site that gets a public link, QR code or domain): run `references/launch-checklist.md`: search and share tags, icons and manifest, 404, robots and sitemap, a form tested once for real, privacy page and consent for analytics, measured speed and accessibility, honest content, working links on every page. Ready files: `website-animation/assets/launch-kit/`. A site is not delivered as public while a checklist item fails or a `REPLACE_` value remains.

### Checklist

- Text overlapping text, labels, models or the nav bar.
- Labels or headings cut at screen edges; words breaking mid-word.
- Text over busy graphics without a backing panel.
- Thin lines, pale objects or low contrast that make the picture hard to read (WebGL lines are 1 px: use tubes).
- Phone: copy panel taller than ~50% of the screen, content cut inside a scroll box, model hidden behind the panel, nav links crowding.
- Empty halves of the screen, columns ending at different depths, huge gaps.
- Fixed canvas or overlays painting over the footer or solid sections.
- Stray shapes (long thin boxes, floating markers without a base).
- Fonts under 13 px, buttons under 44 px tall.
- Console or page errors; anything blank.
- Every number on the page matches its source; nothing invented.

## Slide decks

Run `references/slide-check.mjs` (Node only; it drives an installed Chrome, Edge or Chromium headless, so no Playwright or Python is needed):
```bash
node references/slide-check.mjs <deck-root> --assets assets.json --out /tmp/slide-check
```
`<deck-root>` holds `project/deck.json`, `project/deck.css` and `project/slides/*.html` (Slides artifact layout); a single-file HTML deck works too (each `<section>` is a slide). `--assets` maps uploaded picture urls (`/_blob/<id>`) to local files so photos appear in the render. It writes one PNG per slide, `sheet.png` (all slides in one image: read this one, and give it to the critic, instead of every PNG) plus `report.json` and reports, per slide: `overflow`, `collision` (text touching text, labels crossing titles), `small-text` (<24 px), `contrast`, `orphan`, `empty-bottom`, `empty-right`, `uz-suffix` ("81,5% i"), `uz-okina`, `uz-tutuq`; per deck: `title-jump`, `no-imagery`, `identity-only-bookends`, `table-as-evidence`. Exit code 1 while any fail remains. Fix every fail, fix or justify every warn, re-run only the changed slides with `--only id1,id2`, then read every PNG yourself and hand the report to the critic (design-director critique.md).

When the in-app browser cannot open local files and Python is missing, slide-check is also the way to screenshot any local HTML: it only needs Node and a browser.

## Documents

- Open or render them (PDF pages to images) and look at every page.
- Check: headings state their point, numbers match sources, no placeholder text, no overflowing text boxes, consistent fonts.

## Numbers and data

- Recompute totals, percentages and differences in code; never trust mental arithmetic.
- Check units, years and that rounded numbers still agree with each other.

## Reporting

Tell the user, in their language and briefly, what was checked (widths, sections), what was fixed in plain words, and anything that could not be verified (for example real-device smoothness).
