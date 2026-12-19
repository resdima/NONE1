# Scroll-scrub, sharpness and smoothness (lessons from a finished site)

## Scroll-scrubbed video
- Do not seek a `<video>` on scroll: it stutters and is blurry between keyframes. Extract a **frame sequence** and draw it on a `<canvas>` inside a sticky full-screen block.
- Frames: 60 per film is enough (lerp hides the gaps). Desktop 2560x1440 WebP q66-74; phone 1080x1350 (4:5 crop from the 4K source, not a scaled-up 9:16). `ffmpeg -i in.mp4 -vf "fps=7.5,scale=2560:1440:flags=lanczos" -frames:v 60 -c:v libwebp -quality 74 d/%03d.webp`.
- Section height ~230-240vh with a sticky 100svh child; progress = -top / (height - innerHeight).
- Ease the frame index with a frame-rate independent factor: `cur += (target-cur)*(1-Math.exp(-dt/70))`.
- Draw only when the frame index changes. Never add a continuous zoom: it forces a redraw every frame and upscales (blur + stutter).

## Loading and decoding
- Fetch frames as blobs in a progressive order (every 12th, then 6th, 3rd, 1st) so a coarse version works at once.
- Queue sequences: the first scene loads at once, the next starts when the previous finishes, any scene starts early when it comes within ~3 screens.
- Decode with `createImageBitmap(blob,{resizeWidth,resizeHeight,resizeQuality:"high"})` to exactly the cover size of the canvas, so drawing is a 1:1 copy. Keep only a window of ±5-7 decoded bitmaps around the current frame, `close()` the rest, and drop all when the scene leaves the screen.
- Resize the canvas only when its size really changes (phone address bar), and redraw at once; re-decode if the size changed a lot.

## Text that sharpens with scroll
- Blur only a few light elements (heading words on desktop, the whole heading on phone). Never blur a block that contains looping animations (it re-rasterises the blur every frame); move such blocks with transform and opacity instead.
- Remove the filter (`filter:none`) once sharp.

## 3D (Three.js)
- Render only while the section is on screen; hide the canvas otherwise.
- Instanced meshes for repeated parts (lattice bars, city blocks). Bloom only on desktop, at half resolution.
- Adaptive quality from a smoothed frame time: after ~90 frames, if the average is over ~21 ms, lower pixel ratio by 0.25 down to 1, then drop bloom.
- Camera easing also frame-rate independent.

## Reveals and counters
- Trigger reveals and counters with IntersectionObserver, not with scroll positions computed at load (they drift when sections change height, for example with `content-visibility:auto`).

## Phone
- Separate short texts (`.lg` long / `.sh` short spans) instead of hiding meaning; animation in the upper ~58% in a 4:5 frame, copy below.
- Fade out map cards before they reach the middle of the screen so they never cover the map.

## Hosting limits (claude.ai artifacts)
- About 20 MB per file and at most 512 files per artifact; at most 256 paths and 64 MB per publish call. Plan frame counts and video bitrates for this.
- Always test locally over http (file:// blocks WebGL textures) and measure; software WebGL in a sandbox is slow, so compare versions rather than trust absolute numbers.
