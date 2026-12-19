# Video slots: build now, upgrade later

Every place where video would be stronger than a still gets a slot that works today with the still image and switches to video the moment a file exists. The page never waits for media.

## Markup
```html
<figure class="vslot" data-mode="loop">               <!-- loop | scrub -->
  <img src="img/hero.webp" alt="..." width="1536" height="864">  <!-- poster, always present -->
  <video muted playsinline preload="metadata" poster="img/hero.webp" data-src="vid/hero.mp4"></video>
</figure>
```
```css
.vslot{position:relative;overflow:hidden}
.vslot img,.vslot video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vslot video{opacity:0;transition:opacity .8s}
.vslot.ready video{opacity:1}
```

## Script
```js
document.querySelectorAll('.vslot').forEach(slot => {
  const v = slot.querySelector('video'), src = v.dataset.src;
  if (!src || matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // still stays
  v.src = src;
  v.addEventListener('loadeddata', () => slot.classList.add('ready'), { once: true });
  v.addEventListener('error', () => v.remove(), { once: true });               // missing file: keep the still
  if (slot.dataset.mode === 'loop') {
    v.loop = true;
    new IntersectionObserver(e => e[0].isIntersecting ? v.play().catch(() => {}) : v.pause()).observe(slot);
  } else {                                                                      // scrub with scroll
    const tick = () => {
      const r = slot.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      if (v.readyState >= 2 && v.duration) v.currentTime = p * v.duration;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
});
```
With a slot but no video file yet, leave `data-src` empty: the still shows and nothing breaks.

## Encoding (when the file arrives)
- A camera move that does not loop (push-in, crane up): make a seamless **ping-pong** loop, forward then reversed:
  `ffmpeg -i in.mp4 -filter_complex "[0:v]scale=1280:-2,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]" -map "[v]" -an -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -movflags +faststart vid/hero.mp4`
- Phone: crop a 9:16 window around the subject from the 16:9 source (`crop=608:1080:X:0,scale=540:960`), check one frame, and pick the file by width when setting `src`. Keep sky or calm space where the headline sits.
- Stacking: give the media container `z-index:0` so scrims and gradients (`::after`) stay above the video and text stays readable.
- Fallback: on `error` or reduced motion, remove the video and start a living image (`assets/living-image.js`) on the same still.
- Credit the film in the footer (model and tool), as with AI images.
- Loop: `ffmpeg -i in.mp4 -vf "scale=1280:-2" -an -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -movflags +faststart vid/hero.mp4`
- Scrub: add `-g 1` (a keyframe on every frame, smooth seeking); keep 4-8 s and 720p.
- Phone: if the subject leaves the frame at 9:16, make a second vertical file and choose it with `matchMedia('(max-width:640px)')`.
- Publish the MP4 as a page file (`vid/...`) next to index.html; remote video URLs do not load in artifact pages.

## Choosing loop or scrub
- **Loop** for atmosphere (mist over a river, light flowing on cables, snowfall): seamless, 6-10 s, no cuts.
- **Scrub** for the signature move the visitor controls (orbit around an object, day turning to night, a line switching on): one continuous camera move, no cuts.
