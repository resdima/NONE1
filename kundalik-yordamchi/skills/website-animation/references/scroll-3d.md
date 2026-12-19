# Scroll + 3D patterns

## Layering

```
#sky   fixed, z 0   colour layers (one per scene mood), cross-fade with opacity
canvas fixed, z 1   Three.js renderer with alpha:true, pointer-events:none
#labels fixed, z 2  HTML labels projected from 3D points
main   relative, z 3  scene sections are transparent; bands and content sections have solid backgrounds
footer relative, z 3  (without z-index the fixed canvas paints over the footer)
```

## Scroll engine

- Scene section: `<section data-scene="name" style="height:300svh">` containing `.stick{position:sticky;top:0;height:100svh}` with the copy.
- On scroll: the active scene is the one with the largest visible area; progress `p = clamp(-rect.top / (rect.height - innerHeight), 0, 1)`.
- Also record the active copy panel's bounding box and how much of the viewport is covered by solid sections (`cover`). Skip rendering when `cover > 0.995`.
- Smooth: `cur = lerp(cur, target, 1 - 0.001^dt)` per frame; snap instantly when the camera jumps more than ~300 units or when reduced motion is on.
- Put each scene's diorama ~1000 units apart, camera far plane ~800, so scenes never see each other. Solid bands between scenes hide the snap.

## Camera framing

- Each scene has a key function `key(scene, p) -> {target, offset}`.
- Desktop: copy on the left, so shift the image right with `cam.setViewOffset(w, h, -w*0.18, 0, w, h)`.
- Phone (<=760 px): copy panel at the bottom, so shift the image up with `setViewOffset(w, h, 0, h*0.24, w, h)`; for a hero with copy at the top, shift down (`-h*0.2`).
- Pull the camera back on narrow screens: aspect < 0.6 -> distance x1.55 to 1.75; aspect < 1 -> x1.3.
- Recompute the view offset only when scene or size changes.

## Visibility rules (learned the hard way)

- WebGL lines are always 1 px: draw cables and wires as thin `TubeGeometry` (radius ~0.2), not `THREE.Line`.
- Thin lattice parts need radius >= 2% of object height and a dark colour on white studios.
- White object on white ground disappears: tint the ground per area (each country or zone its own light tint) and add a shadow-casting directional light.
- Lines on night maps: tube radius ~0.85 plus an additive halo tube (radius ~2, opacity 0.22), endpoints as spheres.
- Long boxes used as borders become stray diagonal sticks in perspective: use short dashed segments within the scene.
- Avoid sRGB output encoding with hand-picked hex colours; it washes them out.
- Keep mountains and tall props behind the subject and away from the camera's start position.

## Labels

- One DOM element per label: text, scene name(s), 3D point.
- Each frame: project, convert to pixels, then
  - clamp inside the screen with 8 px margins and below the nav (top >= 58 px);
  - hide if it would overlap the copy panel box;
  - place important labels (warnings, big names) first; push a colliding label up once or twice, else hide it;
  - cache width and height, re-measure only when the text changes.
- Labels must not show when a solid section covers the screen.

## Phone layout

- Copy panel: full width, `max-height:50svh`, `overflow:auto`, white 96% (or night 93%) with a border; h2 ~26 px, body 15 px.
- Hide secondary chips or repeated details inside scene panels if they are shown again in a later section.
- Hide nav links under 760 px; keep the logo.

## Typical scene ideas

- Construction: objects rise one by one with `scale.y = ease(progress - i)`; a crane follows the next item.
- Seasons or states: interpolate water level, colours, snow scale and the number of moving pulses.
- Problem on one part: a red marker on a pole, pulsing ring, and copy that explains only that card changes.
- Flow: small spheres moving along a `CatmullRomCurve3` built from the wire points.
