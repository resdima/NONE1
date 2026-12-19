# Putting generated media into a page

Artifact pages load nothing from other hosts: no remote images or videos. Ship media as the page's own files (publish from files with a relative path) or inline as data URIs.

## Images

- Resize to the largest size shown (usually 1600-2000 px wide) and convert:
  `python3 -c "from PIL import Image;im=Image.open('in.png');im.thumbnail((1800,1800));im.save('out.webp',quality=82)"`
- Under ~300 KB: a data URI is fine. Larger, or more than a few: publish them as files next to index.html (`img/name.webp`) and reference them relatively.
- Always set width and height (or aspect-ratio) to avoid layout jumps, and `alt` text describing the picture.
- Text over a picture needs a backing: a gradient scrim or a solid panel. Never place text over a busy area.
- Objects for a 3D or scroll scene: generate on pure white, then cut out if needed (`rembg` or a white-to-alpha threshold) and use as a plane texture or an absolutely positioned layer.

## Video

- Compress for the web (no audio for backgrounds):
  `ffmpeg -i in.mp4 -vf "scale=1280:-2" -an -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -movflags +faststart out.mp4`
- For scroll-scrubbing (scroll position drives `video.currentTime`), encode with a keyframe every frame so seeking is smooth:
  add `-g 1` (larger file; keep it short, 4-8 s, 720p).
- Make a poster frame: `ffmpeg -ss 0 -i out.mp4 -frames:v 1 -q:v 3 poster.jpg`.
- Markup: `<video muted playsinline preload="auto" poster="poster.jpg" src="out.mp4"></video>`; autoplay loops need `muted autoplay loop`.
- Scrub code: on scroll, `v.currentTime = p * v.duration` inside requestAnimationFrame, only when `v.readyState >= 2`.
- Respect `prefers-reduced-motion`: show the poster instead of playing.
- Phone: use a 9:16 version or crop with `object-fit:cover` and check the subject stays in frame.

## Credit line

In the footer or caption: "Some images are AI-generated illustrations." Keep it short and visible.

## Then

Run the quality-check skill: the pictures must load (no broken-image issues), text over them must pass contrast where measurable, and phone framing must keep the subject visible.
