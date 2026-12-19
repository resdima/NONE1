# Delivery routes, hosting, QR codes and demo videos

## Client work
For a paying client: proposal, revision log and hand-off package templates in `assets/client-kit/` (rules in `design-director/references/client-process.md`). Open the domain and hosting in the client's name before launch.

## Choose the route with the user (one line each in the proposal)
| Route | When | Notes |
|---|---|---|
| **Artifact** (claude.ai page) | quick review, private sharing | link is on claude.ai; a public artifact is hard to update later (interactive-tools.md §Publishing) |
| **Standalone HTML file** | offline use, USB stick, defence rooms without internet | inline images and video as base64 or blobs; no external requests except fonts (add a system-font fallback) |
| **GitHub Pages** | a permanent link the user owns, QR codes | public repo; `index.html` at root; files under 100 MB; updates go live in 1-2 minutes |
| **Netlify / Vercel / Cloudflare Pages** | drag-and-drop deploy, custom domain | free tiers are enough for a portfolio or event |
| **Claude Code project** | big sites, real libraries, many iterations | Vite + Three.js/R3F + GSAP; Claude Code commits and pushes to GitHub Pages; use the claude-code-project skill |

"Not made by Claude" requests: the file must contain no claude.ai links, no Claude names in comments, titles or metadata (`grep -i "claude\|anthropic"`), and QR codes must point to hosting the user controls.

## GitHub Pages in five steps (guide the user one step at a time)
1. github.com → **+** → New repository, public.
2. "uploading an existing file" → drag `index.html` (and folders) → Commit.
3. Settings → Pages → Branch `main`, folder `/root` → Save.
4. Wait 1-2 minutes; the address appears (`https://<user>.github.io/<repo>/`).
5. Hash links open a section directly (`.../#uzbekistan`).
Adding a second page without breaking the first: put it in a subfolder (`/paper/index.html`) or upload a single file (`/Research_Paper.pdf`). Never upload a second `index.html` to the root.
For a single PDF, Google Drive with "Anyone with the link" also works; tell the user to test it in a signed-out browser.

## QR codes
- Generate with reportlab's qrencoder (pure Python, works offline): choose a version large enough for the URL (`QRCode(5, M)` for ~80 characters); a too-small version raises an index error.
- Render as SVG paths (white quiet zone of 3+ modules) at 230 px or more on a 1920 px slide.
- **Always verify** by rendering the final slide/page and decoding with OpenCV (`cv2.QRCodeDetector`, scan tiles of the image); the decoded text must equal the target URL exactly.
- Remind the user: the target must be public and opened once from a phone before the event.

## Recording a site as video (for slides and social)
- Do not screen-record in real time. Load the page with an init script that replaces `performance.now` and `requestAnimationFrame` with a virtual clock, then step it by 1000/25 ms and take a screenshot per frame (fixed fps, perfectly smooth, deterministic).
- Drive the story from a per-frame script (camera yaw/pitch, highlighted item, season, progress values) through debug hooks on the page.
- Switch off label collision during recording (interactive-tools.md §Labels); add captions, stamps, timelines and counters in a post pass with Pillow on top of the frames, so they never flicker.
- Encode H.264 `-preset veryfast -crf 21 -pix_fmt yuv420p -movflags +faststart`, even dimensions; feather edges with an alpha vignette when the video sits on a dark slide; pick the still from the "full story" frame.
- Each video must say one thing (a date that flips, a calendar that shows the season, a scanner that finds the gap, a 4/4 finale). Motion that only turns the camera is decoration; propose a storytelling device from `design-director/references/idea-bank.md`.
- Slides: upload clip + still, `<img data-video>`; PowerPoint: embed with pptxgenjs `addMedia` and add `<p:timing>` for autoplay and loop; tell the user to test autoplay once in Slide Show.
