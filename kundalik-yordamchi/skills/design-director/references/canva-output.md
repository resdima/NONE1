# Working in Canva

When the Canva connector is available (search tools for Canva: `create-design`, `resize-design`, `list-brand-kits`, `export-design` ...), it is often the best route for things the user will keep editing themselves: social posts and series, flyers, posters, presentations, simple docs and short videos. Many users know Canva better than Figma. Check the connection first; if Canva tools exist but need sign-in, tell the user to authorise it and use another route meanwhile.

## When Canva, when something else
| Need | Best route |
|---|---|
| Social posts, stories, carousels, flyers, posters the user edits later | **Canva** |
| Presentation the user will present and tweak in Canva | **Canva** (or the Slides artifact type / pptx if they prefer files) |
| Many sizes of one design (post → story → banner) | **Canva resize-design** |
| On-brand work for a team that already has a Canva Brand Kit | **Canva** with `brand_kit_id` |
| Bulk designs from a table (price cards, certificates) | Canva brand templates + dataset tools (plan-dependent) |
| App UI, design systems, developer hand-off | Figma (figma-output.md) |
| Master logo | SVG in code or Figma (never only a Canva/AI raster) |
| Animated website | HTML (website-animation) |

## Order of work
1. **Brand first:** `list-brand-kits`. If a kit exists and fits, pass its `brand_kit_id` to every design. If not, the design system from DESIGN.md goes into the brief (hex colours, fonts checked with fonts-uzbek.md, logo asset).
2. **Brief like an art director, not a prompt:** the chosen direction's idea, layout ("headline top-left 40% width, photo bleeding right, price bottom-left"), palette in hex, fonts by name, exact copy (copy.md), format with orientation ("Instagram Post (Portrait)", "Presentation (16:9)"). For decks pass an approved `outline` (slide titles as assertions, one point each: formats/slides.md).
3. **Use the user's material:** upload their photos or logo (`upload-asset-from-url` or the upload flow) and pass them as `references`; never let a stock look replace real assets they gave.
4. **Look at the result** (`read-design` / thumbnails / export a PNG) and critique it with critique.md. Canva's first draft is a draft: fix hierarchy, spacing, text over images, wrong glyphs (oʻ gʻ Қ Ғ Ҳ: Canva fonts vary, check them), and off-brand colours with `edit-design`.
5. **Sizes:** make one master, perfect it, then `resize-design` to each format (custom width/height for 1080x1920 stories, 1280x720 thumbnails). Check every resized copy: auto-resize moves text into unsafe zones.
6. **Images:** `generate-image` only after the user's yes (same consent rule as ai-media); `remove-background` for product shots; `separate-image-layers` turns a flat PNG poster into an editable design (works for graphics, poorly for photos).
   **Getting a generated image at full size** (needed to place it in a deck, page or Figma file): `get-generate-image-job` and `get-assets` only return a ~200 px thumbnail, and the thumbnail url is signed, so changing its size returns 403. The working route:
   1. `generate-image` (pick `aspectRatio`: LANDSCAPE_16_9 for a cover, PORTRAIT_9_16 for a side strip) → poll `get-generate-image-job` until SUCCESS; note the MEDIA id.
   2. `create-design` with a format of the same shape ("Presentation (16:9)", "Instagram Story (portrait 1080x1920)"), `references: [<media id>]` and the brief "A single page that contains only the referenced image, filling the whole page edge to edge. No text, no shapes, no logo." → poll `get-create-design-async-job` (wait the seconds it says).
   3. `export-design` as `jpg`, `quality` 85, `width` 1920 (or 1080 for portrait), `pages: [1]` → download the url at once (it expires in hours) into the project's image folder.
   4. Look at the full image before using it (wrong architecture, extra minarets, text, warped people) and regenerate if it misrepresents a real place. Label it in factual work: "AI yordamida yaratilgan tasvir".
7. **Video:** Canva can produce short videos (`get-video-production-guide` then `create-video`). Follow the tool's own consent and AI-limit rules exactly; write the storyboard with the motion rules here (one idea, hook in the first second, captions for sound-off).
8. **Export:** `get-export-formats`, then `export-design` (PNG for social, PDF print with the right paper size, PPTX, MP4). For print, still apply formats/social-print.md or packaging.md specs and say that a printer proof is needed.
9. Give the user the Canva link and say what each page or size is.

## Limits to state honestly
Some Canva features depend on the user's plan (brand templates, autofill, resize limits). If a call is refused for plan reasons, say so plainly and offer the HTML/SVG or Figma route for that piece.
