# Cinematic motion

## Libraries (pinned, CSP-safe, checked December 2026)
```html
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.27/dist/lenis.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.15.1/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.15.1/ScrollTrigger.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.15.1/SplitText.min.js"></script>   <!-- only if used -->
```
```js
gsap.registerPlugin(ScrollTrigger, SplitText);   // all GSAP plugins are free since 3.13
const lenis = new Lenis({ lerp: 0.1 });            // smooth, inertial scrolling
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
```
Pin versions at least two weeks old; when updating, check the CDN URL returns 200. Skip Lenis when `prefers-reduced-motion` is set, and make every timeline jump to its end state.

## Principles
- **Meaning first.** Each section has one movement that expresses its idea. If a motion says nothing, cut it.
- **Scroll is the timeline.** Scrub (`scrub: 1`) story scenes to the scroll position so the visitor controls the pace; use time-based animation only for small reveals.
- **Easing is the look.** Use `power3.out` / `expo.out` for entrances, `power2.inOut` for camera moves; never linear except for continuous flow.
- **Stagger and overlap.** Elements arrive 60-120 ms apart and overlap; nothing waits for the previous element to finish.
- **Budget.** At most one big move per screen; quiet sections between loud ones.
- **Duration.** Small UI 200-400 ms, text reveals 600-900 ms, scene changes are tied to 100-200 vh of scroll.

## Patterns
**Pinned scrubbed scene**
```js
const tl = gsap.timeline({ scrollTrigger: { trigger: '#scene', start: 'top top', end: '+=200%', pin: true, scrub: 1 } });
tl.to(state, { lineProgress: 1, ease: 'none' })          // drive Three.js uniforms or values
  .to('#caption1', { autoAlpha: 0, y: -30 }, '<50%')
  .from('#caption2', { autoAlpha: 0, y: 30 }, '<');
```
**Split-line headline reveal** with SplitText (handles real line breaks, re-splits on resize):
```js
document.fonts.ready.then(() => document.querySelectorAll('h2.reveal').forEach(h =>
  SplitText.create(h, { type: 'lines', mask: 'lines', autoSplit: true,
    onSplit: s => gsap.from(s.lines, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: h, start: 'top 80%' } }) })));   // returning the tween lets SplitText redo it on resize
```
Without SplitText, wrap each line in `<span class="ln"><span>` by hand and animate `.ln > span` the same way.
**Counting number**: tween an object value and write `textContent` with `toLocaleString`, keep the final number in the HTML for no-JS readers.
**Camera on a path**: sample `CatmullRomCurve3.getPointAt(progress)` for position and a second curve for the target, progress from the timeline.
**Line drawing**: SVG `stroke-dasharray` / `stroke-dashoffset` scrubbed; for Three.js tubes use `geometry.setDrawRange`.
**Colour or mood change**: tween CSS variables on `:root` across a band, so text, backgrounds and the 3D fog change together.

## Avoid
Bouncy or elastic easing in serious subjects, everything fading up the same way, parallax on every element, animations that hide text until the visitor scrolls far, and scroll-jacking that fights the user's input.

## Check
At 60 fps on a phone width (no long tasks), with reduced motion on (everything readable, end states shown), and that every story beat is understandable from screenshots alone.
