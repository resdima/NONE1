# Measurement: numbers before delivery

"Looks fast" and "seems accessible" are not results. Every site that gets a public link is measured with `scripts/audit.mjs` and the numbers go into the delivery message.

## Run it
```bash
node <plugin>/skills/quality-check/scripts/audit.mjs <site-folder | page.html | https://url> --widths 390,1440 --out <project>/audit
```
The first run installs the pinned tools (playwright 1.66.1, lighthouse 13.9.1, @axe-core/playwright 4.14.1; free, ~110 MB) into `~/.kundalik-yordamchi/audit-deps` (or `$KY_AUDIT_DEPS`), never into the plugin folder.
- A **folder** is served over http as a hosted site (route `hosted`: robots, sitemap, 404, icons, manifest are required). A **single file** is audited as an offline page (route `offline`: those items are reported as info). Force with `--route hosted|offline`.
- Uses the installed Chrome or Edge (Windows, macOS, Linux paths), else Playwright's Chromium (`npx playwright install chromium`). WebGL runs in software (SwiftShader), so 3D pages score lower here than on a real phone: compare versions of the same page, and say that the lab number is conservative. When the report names a software renderer, INP 200-500 ms is reported as a warning, not a failure: confirm it on a real phone (Chrome DevTools Performance panel, or PageSpeed Insights field data once the site has visits).
- Lighthouse is run again (up to 3 times) when performance is under 95 or TBT over 150 ms, and the median run is reported: one lab run is noisy (TBT 0 → 475 ms between identical runs in our tests). Before changing code for a bad performance number, re-run once; fix only what repeats.
- `--page work/a.html` audits another page of a folder site; run it once per page type (home, list, detail, contact).
- About 30-60 s per page. `--no-lighthouse` gives a 15 s layout-only run while fixing.
- Output: `report.md` (one table, fails first), `report.json`, `sheet-390.png` and `sheet-1440.png` (read these, and give them to the critic), single shots `<width>_<nn>.png`, raw `lighthouse.json` and `axe.json`. Exit code 1 while any fail remains.
- Multi-page sites: run once per important page (home, one inner page, the form page); the link check covers the rest.

## Targets (phone, Lighthouse mobile = PageSpeed default: simulated 4G + 4x CPU)
| Measure | Target | Notes |
|---|---|---|
| Lighthouse Performance, Accessibility, Best Practices, SEO | each ≥ 90 | the four numbers go to the user |
| LCP (lab) | < 2.5 s | Core Web Vitals "good" limit; field data is judged at the 75th percentile of real visits |
| CLS (lab) | < 0.1 | |
| INP | < 200 ms | Lighthouse cannot measure INP; the script taps the page's controls under 4x CPU slowdown and records the slowest interaction; TBT < 200 ms is the lab stand-in |
| axe-core WCAG 2.0-2.2 A/AA | 0 serious or critical | moderate/minor: fix or justify |
| Keyboard | every control reachable, focus visible, never fully covered (WCAG 2.4.7, 2.4.11), no trap | |
| Target size | ≥ 24 × 24 px (WCAG 2.5.8); main actions 44 px | inline text links are exempt |
| First load weight | ≤ 3 MB (or the budget agreed with the user) | 3D and video load after the text |
| Console / page errors | 0 | a 404 for a missing favicon counts |

## Reading and fixing the usual fails
**Performance under 90 / TBT or INP high**
- Long main-thread work at load: start 3D after first paint (`requestIdleCallback` or on first scroll), split heavy setup across frames, move simulations to a Worker.
- Render loops that run while off screen: stop `requestAnimationFrame` when the canvas is hidden (IntersectionObserver); render on demand for still scenes.
- Interaction handlers that rebuild large DOM or re-create WebGL objects: update in place; show feedback first, do the work in the next frame (`await new Promise(requestAnimationFrame)`).
- Pixel ratio: cap `renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))` on phones.
- Three.js: import it on the first scroll, tap or key, or 4 s after `load` (product-3d starter and the scroll template): parsing Three and compiling shaders at load cost 500-3800 ms of TBT in our tests, and nothing is lost because all text is in the HTML.
- Large decorative SVG images (`<img src="*.svg">` filling the hero or cards) are rasterised on the main thread: 3-5 of them cost 200-850 ms of TBT, shown as "Other / Unattributable" in `mainthread-work-breakdown`. Use AVIF/WebP for photo-like and gradient pictures; keep SVG for icons, logos and line art.
- Full-screen layers that move or sit fixed behind the page (a drifting hero picture, a fixed full-viewport gradient sky) cost 250-500 ms of lab TBT, because the test browser composites in software. Start motion after the first interaction or 4 s after `load` (`animation-play-state: paused` until a class is added); prefer a solid or section-sized background to a fixed full-screen gradient. Real GPUs handle this better, but keep the lab number clean.

**Layout fails from the checks**
- `edge-hug`: text touches the screen edge on phones. Usual cause: a shorthand `padding: X 0` on an element that also has the container class (`<section class="band wrap">`) wipes out the container's side padding. Use `padding-block` for vertical rhythm and leave the sides to the container.

**LCP slow**: the LCP element is usually the hero heading or image. Inline critical CSS, `font-display: swap` with a metric-matched fallback, preload the one hero font file and hero image (`<link rel="preload">`, `fetchpriority="high"`), never lazy-load the hero.

**CLS**: `width`/`height` (or `aspect-ratio`) on every image, video and canvas; reserve space for late UI (cookie bar, embeds); avoid inserting content above what is on screen.

**Contrast / small text**: use the colour roles in DESIGN.md; muted text on tinted grounds is the usual fail; 12.5 px is the floor for any label (checks.js), 16 px for body.

## Media budget and formats
- **Images**: AVIF first, WebP fallback, through `<picture>` or `srcset` + `sizes`; export 1x and 2x of the displayed width, never a 4000 px photo in a 400 px slot. Node: `npx sharp-cli -i hero.jpg -o hero-1600.avif -f avif -q 55 resize 1600` (repeat for 800/1200 and WebP `-f webp -q 72`). Photos ≤ 200 KB at 1600 px is a good aim.
- **Video**: always `poster`, `muted`, `playsinline`, `preload="metadata"`; H.264 MP4 for reach plus optional AV1/WebM; no audio track in background loops. `ffmpeg -i in.mov -vf "scale=1280:-2" -c:v libx264 -crf 26 -preset slow -an -movflags +faststart out.mp4`. A 10 s hero loop ≤ 2-3 MB.
- **3D (glTF)**: compress geometry with Meshopt or Draco and textures with KTX2, then load with the matching decoders in Three.js (`DRACOLoader`, `MeshoptDecoder`, `KTX2Loader`). `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress ktx2` (or `webp` when KTX2 tools are missing). The audit reads each loaded .glb and reports which compression extensions it uses. Hero model aim ≤ 1.5 MB.
- **Fonts**: woff2 only, at most two families, subset to the needed scripts (Latin + Uzbek oʻ/gʻ, Cyrillic if used).

## What to tell the user
One block in their language: the four Lighthouse scores, LCP / CLS / INP, axe result, page weight, what was fixed, and the honest limits (software WebGL in the test, field data only after real visits: PageSpeed Insights shows it once the site has traffic).
