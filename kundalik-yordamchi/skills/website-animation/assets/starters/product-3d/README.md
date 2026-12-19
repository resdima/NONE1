# Starter: product-3d

**Use when** one physical object is the hero (a knife, a teapot, a lamp, a shoe, a device) and the visitor should want it. The camera visits the object stop by stop while the copy scrolls.

**Measured** (audit.mjs, Lighthouse mobile): Performance 100, Accessibility 100, Best Practices 100, SEO 100; LCP 0.9 s, CLS 0, TBT < 20 ms. INP in headless software WebGL is 150-280 ms (warn); on GPU phones it is lower.

## What the engine does (keep)
- Three.js 0.187 ES modules from a pinned CDN import map; PBR light from `RoomEnvironment`, ACES tone mapping, soft contact shadow.
- 3D starts only at the first scroll, touch or key, or 4 s after load; a poster is the first screen. This is what keeps Performance at 100: never start WebGL in the load path.
- Each `.stop` with `data-cam="azimuth,elevation,distance,targetY"` is one camera position; the stop nearest the screen middle wins; easing is frame-rate independent; reduced motion snaps.
- Render loop only while the stage is visible; it yields two frames after every tap or key (INP) and lowers the pixel ratio on slow GPUs.
- Drag to turn, ⤢ full screen with Esc and focus return, no-WebGL fallback (the poster stays), skip link, 44 px targets, light and dark.
- Optional glTF: set `MODEL_URL`; Draco, Meshopt and KTX2 decoders are wired.

- **First frame:** replace the silhouette in `.poster` with a still rendered from this same scene (WebP, `srcset`, overlays hidden while capturing); a silhouette reads as a static screen. Live 3D takes over after the first interaction.
- **Long objects** (a knife, a pen, a bridge): fit the overview stops by the horizontal field of view, or the ends are cut on a phone (see `design-director/references/realism-3d.md`, procedural metal).

## What to replace (all of it)
- **Language:** the copy, `alt`, `aria-label`, form and status messages and the strings inside the scripts are in Uzbek. For another language translate all of them, set `<html lang>` and `og:locale` (the audit flags Uzbek words left in a non-Uzbek page).
- Every `REPLACE_` value: copy, head tags, JSON-LD (only real facts; no price unless real), footer credit.
- The look: tokens in `:root`, fonts (`fonts-uzbek.md`), layout rhythm, the poster (a real still in AVIF/WebP, not the silhouette).
- The model: the user's CAD/scan or a licensed model (Poly Haven CC0, Sketchfab with its licence written in the footer), compressed per `quality-check/references/measurement.md`. The lathe vessel is only a lighting test.
- Camera stops: one per claim in the copy; each must show what its text says.
- Icons: `node ../../../scripts/make-icons.mjs favicon.svg --bg "#hex"` after replacing `favicon.svg`.

## Do not
- Start Three.js on load or add a loader screen in front of the text.
- Add continuous auto-rotation (it costs every frame and reads as a screensaver); the breathing sway is enough.
- Ship the placeholder vessel or the grey silhouette.
