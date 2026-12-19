# The animated-site standard

When the user asks for an animated site (or sends an animated reference), every screen must be alive. The user should never have to point out that something is static. Check each item yourself; the motion audit (`audit.py --motion`) enforces the last line.

## Imagery: nothing important stands still
Choose per key visual, best first:
1. **Video** (user footage, Weave/Figma video, or a Higgsfield brief): loop or scroll-scrub in a video slot.
2. **Living image**: `assets/living-image.js` turns any still into a cinemagraph with WebGL, no libraries. Water ripples and reflections shimmer, lights twinkle with glow, stars twinkle, fog drifts, clouds breathe, film grain, and a camera you drive from scroll (zoom and pan). Set regions as fractions of the image:
   ```js
   var li = LivingImage(container, {src: "img/hero.webp",
     water: [x0, y0, x1, y1],   // water rectangle, ripples grow below the waterline
     fog: [y, height, strength], sky: 0.5,   // fog band, sky ends at this y
     light: 0.5, warm: true,   // brightness threshold for lights; warm=true ignores white snow
     stars: true, glow: 1});
   addEventListener("scroll", () => li.camera(1.14 - 0.14 * p, panX, panY));   // p = scroll progress
   ```
   The container keeps the `<img>` underneath as poster and fallback. Pages must be served over http for the texture to load when testing (`python3 -m http.server`).
3. **Code scene** (Three.js or canvas): light, particles, data, lines, maps.
A plain `<img>` is allowed only for small thumbnails, logos and portraits of real places the user supplied.

## Every section has one meaningful move
- Hero: an entrance on load (split-line headline, image settles) and life afterwards (living image or video).
- Pinned story scenes: the scroll drives the change; when the visitor stops, the scene keeps breathing (twinkle, slow camera drift, flowing pulses).
- Text and data sections: headlines reveal by line, numbers count up when they enter, status lamps breathe, an ambient layer that belongs to the subject moves slowly behind the text (distant lights for energy, drifting dust for deserts, rain streaks for water).
- Interactive parts respond: hover lifts, active states pulse.

## Rhythm and restraint
One loud move per screen; ambient layers stay below 0.4 opacity; nothing flashes; the motion always means something in the subject's world.

## Accessibility
`prefers-reduced-motion`: no Lenis, no loops; still images and end states shown; all text readable without any animation.

## Proof
Run `audit.py PAGE 390,1280 <sections> --motion` over http. Any `static-screen` result is a bug to fix before delivering.
